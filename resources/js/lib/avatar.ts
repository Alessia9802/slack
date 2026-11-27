const palette = ['bg-rose-500', 'bg-amber-500', 'bg-emerald-500', 'bg-sky-500', 'bg-violet-500', 'bg-fuchsia-500', 'bg-teal-500'];

/** Stable avatar background color for a user id, shared by sidebar, header and messages. */
export function avatarColor(userId: number): string {
    return palette[userId % palette.length];
}
