/**
 * Avatar Utilities
 * Strictly respects user intent: Only returns a photo URL if the user has uploaded one.
 * Never assigns random photos or fallback default stock images.
 */

/**
 * Returns the avatar URL if the user uploaded one, or an empty string.
 */
export function getPersonAvatar(avatar?: string | null): string {
  if (avatar && typeof avatar === 'string' && avatar.trim().length > 0) {
    return avatar.trim();
  }
  return '';
}

/**
 * Returns clean 1-2 letter uppercase initials from a full name (e.g. "Tanvir Hasan" => "TH", "Kabir" => "K")
 */
export function getInitials(name: string = ''): string {
  const clean = name.trim();
  if (!clean) return 'U';
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].substring(0, Math.min(2, parts[0].length)).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Returns role-appropriate styling colors for initials avatars
 */
export function getRoleAvatarStyles(role: string = 'student'): { bg: string; text: string; border: string } {
  const normRole = role?.toLowerCase();
  switch (normRole) {
    case 'alumni':
      return {
        bg: 'bg-orange-100 dark:bg-orange-950/80',
        text: 'text-[#EA580C] dark:text-[#FB923C]',
        border: 'border-orange-200 dark:border-orange-800/60'
      };
    case 'teacher':
    case 'faculty':
      return {
        bg: 'bg-blue-100 dark:bg-blue-950/80',
        text: 'text-[#1E3A8A] dark:text-[#60A5FA]',
        border: 'border-blue-200 dark:border-blue-800/60'
      };
    case 'admin':
      return {
        bg: 'bg-purple-100 dark:bg-purple-950/80',
        text: 'text-purple-700 dark:text-purple-300',
        border: 'border-purple-200 dark:border-purple-800/60'
      };
    case 'student':
    default:
      return {
        bg: 'bg-slate-100 dark:bg-slate-800',
        text: 'text-slate-700 dark:text-slate-200',
        border: 'border-slate-200 dark:border-slate-700'
      };
  }
}
