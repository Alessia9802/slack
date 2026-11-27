import { type ChatMessage } from '@/types/chat';
import { Hash } from 'lucide-react';
import { ReactNode, useEffect, useRef } from 'react';
import { UserAvatar } from './user-avatar';

const GROUP_WINDOW_MS = 5 * 60 * 1000;

const timeFmt = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit' });
const dayFmt = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });

function dayLabel(date: Date) {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if (date.toDateString() === today.toDateString()) return 'Oggi';
    if (date.toDateString() === yesterday.toDateString()) return 'Ieri';
    return dayFmt.format(date);
}

interface Props {
    messages: ChatMessage[];
    channelName: string;
    description: string | null;
    actions?: ReactNode;
    /** false when older messages exist that were not loaded, so the intro would be misleading */
    atStart?: boolean;
}

export function MessageList({ messages, channelName, description, actions, atStart = true }: Props) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ block: 'end' });
    }, [messages.length]);

    return (
        // Like Slack, the conversation sits at the bottom, with the channel intro above it.
        <div className="flex flex-1 flex-col overflow-y-auto">
            <div className="mt-auto" />
            {atStart && (
                <div className="px-5 pt-10 pb-4">
                    <div className="mb-4 flex size-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                        <Hash className="size-7" />
                    </div>
                    <h2 className="text-2xl font-bold">Benvenuto in #{channelName}</h2>
                    <p className="text-muted-foreground mt-1 max-w-xl">
                        {description ? `${description}. ` : ''}Questo è l'inizio del canale #{channelName}.
                    </p>
                    {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
                </div>
            )}
            <div className="pb-4">
                {messages.map((m, i) => {
                    const prev = messages[i - 1];
                    const date = new Date(m.created_at);
                    const prevDate = prev ? new Date(prev.created_at) : null;
                    const newDay = !prevDate || prevDate.toDateString() !== date.toDateString();
                    const grouped = !newDay && prev?.user.id === m.user.id && date.getTime() - prevDate!.getTime() < GROUP_WINDOW_MS;

                    return (
                        <div key={m.id}>
                            {newDay && (
                                <div className="relative my-3 flex items-center justify-center">
                                    <div className="border-border absolute inset-x-0 top-1/2 border-t" />
                                    <span className="bg-background text-muted-foreground relative rounded-full border px-3 py-0.5 text-xs font-medium">
                                        {dayLabel(date)}
                                    </span>
                                </div>
                            )}
                            <div className={`hover:bg-muted/60 group flex gap-3 px-5 ${grouped ? 'py-0.5' : 'pt-2 pb-0.5'}`}>
                                <div className="w-9 shrink-0">
                                    {grouped ? (
                                        <span className="text-muted-foreground hidden pt-0.5 text-[10px] group-hover:block">
                                            {timeFmt.format(date)}
                                        </span>
                                    ) : (
                                        <UserAvatar user={m.user} />
                                    )}
                                </div>
                                <div className="min-w-0 flex-1">
                                    {!grouped && (
                                        <div className="flex items-baseline gap-2">
                                            <span className="font-bold">{m.user.name}</span>
                                            <span className="text-muted-foreground text-xs">{timeFmt.format(date)}</span>
                                        </div>
                                    )}
                                    <p className="text-sm leading-relaxed break-words whitespace-pre-wrap">{m.body}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div ref={bottomRef} />
        </div>
    );
}
