import { NavUser } from '@/components/nav-user';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { type SharedData } from '@/types';
import { type ChannelSummary, type Member, type WorkspaceSummary } from '@/types/chat';
import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, Hash, Plus, UserPlus } from 'lucide-react';
import { AddMemberDialog } from './add-member-dialog';
import { NewChannelDialog } from './new-channel-dialog';
import { NewWorkspaceDialog } from './new-workspace-dialog';
import { UserAvatar } from './user-avatar';

interface Props {
    workspace: WorkspaceSummary;
    workspaces: WorkspaceSummary[];
    channels: ChannelSummary[];
    members: Member[];
    activeChannelId: number;
}

export function WorkspaceSidebar({ workspace, workspaces, channels, members, activeChannelId }: Props) {
    const { auth } = usePage<SharedData>().props;

    return (
        <Sidebar collapsible="offcanvas" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton size="lg" className="font-semibold text-white">
                                    <span className="bg-sidebar-primary text-sidebar-primary-foreground flex size-8 items-center justify-center rounded-md text-sm">
                                        {workspace.name.charAt(0).toUpperCase()}
                                    </span>
                                    <span className="truncate">{workspace.name}</span>
                                    <ChevronDown className="ml-auto size-4" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="min-w-56" align="start">
                                <DropdownMenuLabel>I tuoi workspace</DropdownMenuLabel>
                                {workspaces.map((w) => (
                                    <DropdownMenuItem key={w.id} asChild>
                                        <Link href={route('workspaces.show', { workspace: w.slug })}>{w.name}</Link>
                                    </DropdownMenuItem>
                                ))}
                                <DropdownMenuSeparator />
                                <NewWorkspaceDialog />
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Canali</SidebarGroupLabel>
                    <NewChannelDialog workspace={workspace}>
                        <SidebarGroupAction title="Nuovo canale">
                            <Plus />
                        </SidebarGroupAction>
                    </NewChannelDialog>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {channels.map((c) => (
                                <SidebarMenuItem key={c.id}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={c.id === activeChannelId}
                                        className="data-[active=true]:bg-sidebar-primary data-[active=true]:hover:bg-sidebar-primary data-[active=true]:text-white"
                                    >
                                        <Link href={route('channels.show', { workspace: workspace.slug, channel: c.id })} prefetch>
                                            <Hash />
                                            <span>{c.name}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel>Membri · {members.length}</SidebarGroupLabel>
                    <AddMemberDialog workspace={workspace}>
                        <SidebarGroupAction title="Aggiungi membro">
                            <UserPlus />
                        </SidebarGroupAction>
                    </AddMemberDialog>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {members.map((m) => (
                                <SidebarMenuItem key={m.id}>
                                    <SidebarMenuButton title={m.email}>
                                        <UserAvatar user={m} className="size-5 rounded text-[10px]" />
                                        <span>
                                            {m.name}
                                            {m.id === auth.user.id && <span className="text-sidebar-foreground/60 ml-1 text-xs">(tu)</span>}
                                        </span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
