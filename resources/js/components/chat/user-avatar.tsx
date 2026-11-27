import { avatarColor } from '@/lib/avatar';
import { cn } from '@/lib/utils';

export function UserAvatar({ user, className }: { user: { id: number; name: string }; className?: string }) {
    return (
        <span
            className={cn(
                'inline-flex size-9 shrink-0 items-center justify-center rounded-md text-sm font-bold text-white select-none',
                avatarColor(user.id),
                className,
            )}
            title={user.name}
        >
            {user.name.charAt(0).toUpperCase()}
        </span>
    );
}
