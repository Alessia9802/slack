import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AddMemberDialog } from '@/components/chat/add-member-dialog';
import { MessageComposer } from '@/components/chat/message-composer';
import { MessageList } from '@/components/chat/message-list';
import { NewChannelDialog } from '@/components/chat/new-channel-dialog';
import { UserAvatar } from '@/components/chat/user-avatar';
import { WorkspaceSidebar } from '@/components/chat/workspace-sidebar';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type ChannelSummary, type ChatMessage, type Member, type WorkspaceSummary } from '@/types/chat';
import { Head } from '@inertiajs/react';
import { useEcho } from '@laravel/echo-react';
import { Hash, Plus, UserPlus } from 'lucide-react';
import { useMemo, useState } from 'react';

/** Must match the limit in ChannelController@show. */
const PAGE_SIZE = 100;

interface Props {
    workspace: WorkspaceSummary;
    workspaces: WorkspaceSummary[];
    channels: ChannelSummary[];
    members: Member[];
    channel: ChannelSummary;
    messages: ChatMessage[];
}

export default function ChannelShow(props: Props) {
    const { workspace, channel, members } = props;

    return (
        <AppShell variant="sidebar">
            <Head title={`#${channel.name} · ${workspace.name}`} />
            <WorkspaceSidebar
                workspace={workspace}
                workspaces={props.workspaces}
                channels={props.channels}
                members={members}
                activeChannelId={channel.id}
            />
            <AppContent variant="sidebar" className="h-svh overflow-hidden md:h-[calc(100svh-1rem)]">
                <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Hash className="text-muted-foreground size-4 shrink-0" />
                    <h1 className="shrink-0 font-bold">{channel.name}</h1>
                    {channel.description && (
                        <span className="text-muted-foreground hidden truncate border-l pl-2 text-sm md:inline">{channel.description}</span>
                    )}

                    <AddMemberDialog workspace={workspace}>
                        <button
                            className="hover:bg-muted ml-auto flex shrink-0 items-center gap-2 rounded-md border px-2 py-1 text-sm"
                            title="Membri del workspace · aggiungi persone"
                        >
                            <span className="flex -space-x-1.5">
                                {members.slice(0, 3).map((m) => (
                                    <UserAvatar key={m.id} user={m} className="ring-background size-6 rounded text-[11px] ring-2" />
                                ))}
                            </span>
                            <span className="font-medium">{members.length}</span>
                        </button>
                    </AddMemberDialog>
                </header>
                {/* key resets the live message buffer when switching channel */}
                <ChannelFeed key={channel.id} {...props} />
            </AppContent>
        </AppShell>
    );
}

function ChannelFeed({ workspace, channel, messages }: Props) {
    const [live, setLive] = useState<ChatMessage[]>([]);

    useEcho<{ message: ChatMessage }>(`channel.${channel.id}`, '.message.sent', (e) => {
        setLive((prev) => [...prev, e.message]);
    });

    // Server props + messages pushed via websocket, without duplicates.
    const all = useMemo(() => {
        const byId = new Map<number, ChatMessage>();
        [...messages, ...live].forEach((m) => byId.set(m.id, m));
        return [...byId.values()].sort((a, b) => a.id - b.id);
    }, [messages, live]);

    return (
        <>
            <MessageList
                messages={all}
                channelName={channel.name}
                description={channel.description}
                atStart={messages.length < PAGE_SIZE}
                actions={
                    <>
                        <AddMemberDialog workspace={workspace}>
                            <Button variant="outline" size="sm">
                                <UserPlus /> Aggiungi persone
                            </Button>
                        </AddMemberDialog>
                        <NewChannelDialog workspace={workspace}>
                            <Button variant="outline" size="sm">
                                <Plus /> Crea un canale
                            </Button>
                        </NewChannelDialog>
                    </>
                }
            />
            <MessageComposer workspace={workspace} channel={channel} />
        </>
    );
}
