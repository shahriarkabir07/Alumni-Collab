import React, { useState } from 'react';
import { 
  Heart, 
  MessageSquare, 
  Share2, 
  Trash2, 
  Sparkles, 
  Send,
  MoreVertical,
  Briefcase,
  GraduationCap
} from 'lucide-react';
import { DiscussionPostItem, DiscussionComment } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { UserAvatar } from '../common/UserAvatar';

interface DiscussionCardProps {
  post: DiscussionPostItem;
  onPostUpdated: (post: DiscussionPostItem) => void;
  onPostDeleted?: (postId: string) => void;
}

export const DiscussionCard: React.FC<DiscussionCardProps> = ({
  post,
  onPostUpdated,
  onPostDeleted,
}) => {
  const { user } = useAuth();
  const { success, error } = useToast();
  const [showComments, setShowComments] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [isLiking, setIsLiking] = useState(false);
  const [isCommenting, setIsCommenting] = useState(false);

  const isAuthor = user?.id === post.authorId || user?.role === 'admin';
  const hasLiked = user ? post.likedUserIds?.includes(user.id) : false;

  const handleLike = async () => {
    if (!user) {
      error('Please sign in to like forum posts.');
      return;
    }
    if (isLiking) return;
    setIsLiking(true);

    // Optimistic update
    const nextLiked = !hasLiked;
    const nextLikesCount = nextLiked ? post.likesCount + 1 : Math.max(0, post.likesCount - 1);
    const nextUserIds = nextLiked
      ? [...(post.likedUserIds || []), user.id]
      : (post.likedUserIds || []).filter(id => id !== user.id);

    onPostUpdated({
      ...post,
      likesCount: nextLikesCount,
      likedUserIds: nextUserIds,
    });

    try {
      const res = await api.posts.toggleLike(post.id);
      onPostUpdated(res.post);
    } catch (err: any) {
      // Revert if error
      onPostUpdated(post);
      error(err.message || 'Failed to toggle like');
    } finally {
      setIsLiking(false);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      error('Please sign in to reply to discussions.');
      return;
    }
    if (!commentInput.trim()) return;

    setIsCommenting(true);
    try {
      const res = await api.posts.addComment(post.id, commentInput.trim());
      onPostUpdated(res.post);
      setCommentInput('');
      success('Comment posted!', 'Reply Added');
    } catch (err: any) {
      error(err.message || 'Failed to add comment');
    } finally {
      setIsCommenting(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      const res = await api.posts.deleteComment(post.id, commentId);
      onPostUpdated(res.post);
      success('Comment removed');
    } catch (err: any) {
      error(err.message || 'Failed to delete comment');
    }
  };

  const handleDeletePost = async () => {
    if (!confirm('Are you sure you want to delete this discussion?')) return;
    try {
      await api.posts.delete(post.id);
      success('Discussion post deleted');
      onPostDeleted?.(post.id);
    } catch (err: any) {
      error(err.message || 'Failed to delete post');
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    success('Discussion link copied to clipboard!');
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow space-y-4">
      {/* Header: Author info, Category badge & Delete */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <UserAvatar
            src={post.authorAvatar}
            name={post.authorName}
            role={post.authorRole}
            size="md"
            shape="circle"
          />
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {post.authorName}
              </h4>
              <span className="text-[10px] uppercase font-bold px-1.5 py-0.2 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                {post.authorRole}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {post.authorDepartment && `${post.authorDepartment} • `}
              {new Date(post.createdAt).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {post.category}
          </span>
          {isAuthor && (
            <button
              onClick={handleDeletePost}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
              title="Delete discussion"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Title & Body */}
      <div className="space-y-2">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
          {post.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
          {post.content}
        </p>
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {post.tags.map(tag => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-indigo-50/60 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Stats and Action Bar */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-4">
          {/* Like button */}
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
              hasLiked
                ? 'text-rose-600 bg-rose-50 dark:bg-rose-950/50 font-bold'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Heart className={`w-4 h-4 ${hasLiked ? 'fill-current text-rose-500' : ''}`} />
            <span>{post.likesCount}</span>
          </button>

          {/* Comment toggle button */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{post.commentsCount} comments</span>
          </button>
        </div>

        <button
          onClick={handleShare}
          className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          title="Share post"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Comments Section Drawer */}
      {showComments && (
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4 animate-in fade-in">
          {/* Comment input */}
          <form onSubmit={handleAddComment} className="flex gap-2">
            <input
              type="text"
              value={commentInput}
              onChange={e => setCommentInput(e.target.value)}
              placeholder="Write a helpful reply..."
              className="flex-1 px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={isCommenting || !commentInput.trim()}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition shadow-xs flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
              Reply
            </button>
          </form>

          {/* Comment List */}
          <div className="space-y-2.5">
            {post.comments && post.comments.length > 0 ? (
              post.comments.map(c => {
                const isCommentAuthor = user?.id === c.authorId || user?.role === 'admin';
                return (
                  <div
                    key={c.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="flex items-start gap-2.5">
                      <UserAvatar
                        src={c.authorAvatar}
                        name={c.authorName}
                        role={c.authorRole}
                        size="xs"
                        shape="circle"
                        className="mt-0.5"
                      />
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-900 dark:text-white">
                            {c.authorName}
                          </span>
                          <span className="text-[10px] text-slate-400 capitalize">
                            ({c.authorRole})
                          </span>
                          <span className="text-[10px] text-slate-400">• {new Date(c.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 leading-snug">
                          {c.content}
                        </p>
                      </div>
                    </div>

                    {isCommentAuthor && (
                      <button
                        onClick={() => handleDeleteComment(c.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 flex-shrink-0"
                        title="Delete comment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="text-xs text-slate-400 text-center py-2">
                No replies yet. Be the first to start the conversation!
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
