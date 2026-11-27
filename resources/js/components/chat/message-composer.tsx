import { cn } from '@/lib/utils';
import { type ChannelSummary, type WorkspaceSummary } from '@/types/chat';
import { useForm } from '@inertiajs/react';
import { SendHorizontal } from 'lucide-react';
import { FormEvent, KeyboardEvent } from 'react';

export function MessageComposer({ workspace, channel }: { workspace: WorkspaceSummary; channel: ChannelSummary }) {
    const { data, setData, post, processing, reset, errors } = useForm({ body: '' });
    const canSend = data.body.trim() !== '' && !processing;

    const send = (e?: FormEvent) => {
        e?.preventDefault();
        if (!canSend) return;
        post(route('messages.store', { workspace: workspace.slug, channel: channel.id }), {
            only: ['messages'],
            preserveScroll: true,
            onSuccess: () => reset('body'),
        });
    };

    // Enter sends, Shift+Enter adds a new line — like Slack.
    const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            send();
        }
    };

    return (
        <form onSubmit={send} className="px-5 pb-4">
            <div className="bg-background rounded-xl border shadow-sm transition-shadow focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10">
                <textarea
                    value={data.body}
                    onChange={(e) => setData('body', e.target.value)}
                    onKeyDown={onKeyDown}
                    rows={1}
                    placeholder={`Scrivi un messaggio in #${channel.name}`}
                    aria-label={`Messaggio per #${channel.name}`}
                    className="block field-sizing-content max-h-48 min-h-12 w-full resize-none bg-transparent px-4 pt-3 pb-1 text-sm outline-none"
                    autoFocus
                />
                <div className="flex items-center justify-between gap-2 px-3 pb-2">
                    <p className="text-muted-foreground hidden text-xs sm:block">
                        <kbd className="font-sans font-semibold">Invio</kbd> per inviare ·{' '}
                        <kbd className="font-sans font-semibold">Shift + Invio</kbd> per andare a capo
                    </p>
                    <button
                        type="submit"
                        disabled={!canSend}
                        title="Invia"
                        className={cn(
                            'ml-auto flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                            canSend ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-muted text-muted-foreground',
                        )}
                    >
                        <SendHorizontal className="size-4" />
                        Invia
                    </button>
                </div>
            </div>
            {errors.body && <p className="mt-1 text-xs text-red-600">{errors.body}</p>}
        </form>
    );
}
