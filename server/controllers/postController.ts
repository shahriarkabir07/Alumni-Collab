import { Response } from 'express';
import { store } from '../data/store.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { DiscussionPostItem, DiscussionComment } from '../types.js';
import { 
  emitNewPost, 
  emitPostLiked, 
  emitNewComment, 
  emitCommentDeleted, 
  emitNotification 
} from '../socket/index.js';

export function getAllPosts(req: AuthenticatedRequest, res: Response): void {
  try {
    const { category, search, tag } = req.query;
    const posts = store.getAllPosts({
      category: category as string,
      search: search as string,
      tag: tag as string
    });
    res.status(200).json({ posts });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ message: 'Failed to retrieve posts.' });
  }
}

export function getPostById(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const post = store.getPostById(id);
    if (!post) {
      res.status(404).json({ message: 'Post not found.' });
      return;
    }
    res.status(200).json({ post });
  } catch (error) {
    console.error('Error fetching post by ID:', error);
    res.status(500).json({ message: 'Failed to retrieve post.' });
  }
}

export function createPost(req: AuthenticatedRequest, res: Response): void {
  try {
    const user = req.user!;
    const { title, content, category, tags } = req.body;

    if (!title || !content) {
      res.status(400).json({ message: 'Post title and content are required.' });
      return;
    }

    const formattedTags = Array.isArray(tags) 
      ? tags.map((t: string) => t.replace(/^#/, '').trim()).filter(Boolean)
      : typeof tags === 'string'
      ? tags.split(',').map((t: string) => t.trim().replace(/^#/, '')).filter(Boolean)
      : ['General'];

    const newPost: DiscussionPostItem = {
      id: `post_${Date.now()}`,
      authorId: user.id,
      authorName: user.name,
      authorAvatar: user.profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop',
      authorRole: user.role,
      authorDepartment: user.profile?.headline || user.profile?.department,
      title: title.trim(),
      content: content.trim(),
      category: category || 'General',
      tags: formattedTags,
      likesCount: 0,
      likedUserIds: [],
      commentsCount: 0,
      comments: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const saved = store.createPost(newPost);

    // Broadcast in real time
    emitNewPost(saved);

    res.status(201).json({ message: 'Post published successfully!', post: saved });
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ message: 'Failed to create post.' });
  }
}

export function updatePost(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const existing = store.getPostById(id);

    if (!existing) {
      res.status(404).json({ message: 'Post not found.' });
      return;
    }

    if (existing.authorId !== user.id && user.role !== 'admin') {
      res.status(403).json({ message: 'Not authorized to edit this post.' });
      return;
    }

    const updated = store.updatePost(id, req.body);
    res.status(200).json({ message: 'Post updated successfully!', post: updated });
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({ message: 'Failed to update post.' });
  }
}

export function deletePost(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const existing = store.getPostById(id);

    if (!existing) {
      res.status(404).json({ message: 'Post not found.' });
      return;
    }

    if (existing.authorId !== user.id && user.role !== 'admin') {
      res.status(403).json({ message: 'Not authorized to delete this post.' });
      return;
    }

    store.deletePost(id);
    res.status(200).json({ message: 'Post deleted successfully!' });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ message: 'Failed to delete post.' });
  }
}

export function toggleLike(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;

    const result = store.togglePostLike(id, user.id);
    if (!result.post) {
      res.status(404).json({ message: 'Post not found.' });
      return;
    }

    // Broadcast like change in real time
    emitPostLiked({
      postId: id,
      likesCount: result.post.likesCount,
      userId: user.id,
      liked: result.liked
    });

    // Notify author if liked (and not self-like)
    if (result.liked && result.post.authorId !== user.id) {
      const notif = store.createNotification({
        id: `notif_${Date.now()}`,
        userId: result.post.authorId,
        senderId: user.id,
        senderName: user.name,
        senderAvatar: user.profile?.avatar,
        type: 'post_like',
        title: 'Liked Your Post',
        message: `${user.name} liked your post "${result.post.title.substring(0, 40)}...".`,
        link: '/discussions',
        isRead: false,
        createdAt: new Date().toISOString()
      });
      emitNotification(result.post.authorId, notif);
    }

    res.status(200).json({
      liked: result.liked,
      likesCount: result.post.likesCount,
      post: result.post
    });
  } catch (error) {
    console.error('Error toggling like:', error);
    res.status(500).json({ message: 'Failed to toggle like.' });
  }
}

export function addComment(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const { content } = req.body;

    if (!content || !content.trim()) {
      res.status(400).json({ message: 'Comment content cannot be empty.' });
      return;
    }

    const post = store.getPostById(id);
    if (!post) {
      res.status(404).json({ message: 'Post not found.' });
      return;
    }

    const newComment: DiscussionComment = {
      id: `comm_${Date.now()}`,
      postId: id,
      authorId: user.id,
      authorName: user.name,
      authorAvatar: user.profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop',
      authorRole: user.role,
      content: content.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedPost = store.addComment(id, newComment);

    // Broadcast new comment in real-time
    emitNewComment({
      postId: id,
      comment: newComment,
      commentsCount: updatedPost?.commentsCount || 0
    });

    // Notify post author if not self-comment
    if (post.authorId !== user.id) {
      const notif = store.createNotification({
        id: `notif_${Date.now()}`,
        userId: post.authorId,
        senderId: user.id,
        senderName: user.name,
        senderAvatar: user.profile?.avatar,
        type: 'post_comment',
        title: 'New Comment on Your Post',
        message: `${user.name} commented on "${post.title.substring(0, 40)}...".`,
        link: '/discussions',
        isRead: false,
        createdAt: new Date().toISOString()
      });
      emitNotification(post.authorId, notif);
    }

    res.status(201).json({
      message: 'Comment added successfully!',
      comment: newComment,
      post: updatedPost
    });
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ message: 'Failed to add comment.' });
  }
}

export function deleteComment(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id, commentId } = req.params;
    const user = req.user!;

    const post = store.getPostById(id);
    if (!post) {
      res.status(404).json({ message: 'Post not found.' });
      return;
    }

    const comment = post.comments?.find(c => c.id === commentId);
    if (!comment) {
      res.status(404).json({ message: 'Comment not found.' });
      return;
    }

    if (comment.authorId !== user.id && post.authorId !== user.id && user.role !== 'admin') {
      res.status(403).json({ message: 'Not authorized to delete this comment.' });
      return;
    }

    const updatedPost = store.deleteComment(id, commentId);

    emitCommentDeleted({
      postId: id,
      commentId,
      commentsCount: updatedPost?.commentsCount || 0
    });

    res.status(200).json({
      message: 'Comment deleted successfully!',
      post: updatedPost
    });
  } catch (error) {
    console.error('Error deleting comment:', error);
    res.status(500).json({ message: 'Failed to delete comment.' });
  }
}
