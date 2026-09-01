import React, { useState } from 'react';
import { User as UserIcon } from 'lucide-react';
import { getInitials, getRoleAvatarStyles } from '../../utils/avatarUtils';

export interface UserAvatarProps {
  src?: string | null;
  name?: string;
  role?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  shape?: 'circle' | 'rounded';
  className?: string;
  alt?: string;
  isOnline?: boolean;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  name = '',
  role = 'student',
  size = 'md',
  shape = 'circle',
  className = '',
  alt,
  isOnline,
}) => {
  const [imgError, setImgError] = useState(false);

  // Size configurations
  const sizeStyles = {
    xs: { container: 'w-6 h-6', text: 'text-[10px]', icon: 'w-3.5 h-3.5', dot: 'w-1.5 h-1.5' },
    sm: { container: 'w-8 h-8', text: 'text-xs', icon: 'w-4 h-4', dot: 'w-2 h-2' },
    md: { container: 'w-10 h-10', text: 'text-sm', icon: 'w-5 h-5', dot: 'w-2.5 h-2.5' },
    lg: { container: 'w-12 h-12', text: 'text-base', icon: 'w-6 h-6', dot: 'w-3 h-3' },
    xl: { container: 'w-16 h-16', text: 'text-xl', icon: 'w-8 h-8', dot: 'w-3.5 h-3.5' },
    '2xl': { container: 'w-24 h-24', text: 'text-3xl', icon: 'w-12 h-12', dot: 'w-4 h-4' },
    '3xl': { container: 'w-32 h-32', text: 'text-4xl', icon: 'w-16 h-16', dot: 'w-5 h-5' },
  }[size];

  const roundedStyle = shape === 'circle' ? 'rounded-full' : 'rounded-2xl';
  const roleStyles = getRoleAvatarStyles(role);
  const initials = getInitials(name);
  const hasValidPhoto = Boolean(src && src.trim().length > 0 && !imgError);

  return (
    <div className={`relative inline-flex flex-shrink-0 select-none ${sizeStyles.container} ${className}`}>
      {hasValidPhoto ? (
        <img
          src={src!.trim()}
          alt={alt || name || 'User avatar'}
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover ${roundedStyle} border border-slate-200 dark:border-slate-700`}
        />
      ) : (
        <div
          className={`w-full h-full flex items-center justify-center font-bold tracking-tight ${roundedStyle} border ${roleStyles.bg} ${roleStyles.text} ${roleStyles.border} ${sizeStyles.text}`}
          title={name || role}
        >
          {name.trim() ? (
            <span>{initials}</span>
          ) : (
            <UserIcon className={sizeStyles.icon} />
          )}
        </div>
      )}

      {/* Optional Online Presence Dot */}
      {isOnline !== undefined && (
        <span
          className={`absolute bottom-0 right-0 ${sizeStyles.dot} rounded-full ring-2 ring-white dark:ring-slate-900 ${
            isOnline ? 'bg-emerald-500' : 'bg-slate-400'
          }`}
        />
      )}
    </div>
  );
};
