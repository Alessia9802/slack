export interface WorkspaceSummary {
    id: number;
    name: string;
    slug: string;
}

export interface ChannelSummary {
    id: number;
    name: string;
    description: string | null;
}

export interface Member {
    id: number;
    name: string;
    email: string;
}

export interface ChatMessage {
    id: number;
    channel_id: number;
    body: string;
    created_at: string;
    user: { id: number; name: string };
}
