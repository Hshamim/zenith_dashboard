import React from 'react';
import { cn } from '@/lib/utils';

interface AvatarProps {
  name?: string | null;
  src?: string | null;
  /** Tailwind size classes, e.g. "h-8 w-8". */
  className?: string;
}

const initials = (name?: string | null) =>
  (name || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]!.toUpperCase())
    .join('');

/** Shared avatar: the user's photo when there is one, otherwise their initials. */
export default function Avatar({ name, src, className }: AvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-teal-500/10 text-[11px] font-semibold text-teal-700 dark:text-teal-300',
        className
      )}
      title={name ?? undefined}
    >
      {src ? <img src={src} alt={name ?? ''} className="h-full w-full object-cover" /> : initials(name)}
    </span>
  );
}
