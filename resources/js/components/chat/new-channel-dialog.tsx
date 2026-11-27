import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type WorkspaceSummary } from '@/types/chat';
import { useForm } from '@inertiajs/react';
import { FormEventHandler, ReactNode, useState } from 'react';

export function NewChannelDialog({ workspace, children }: { workspace: WorkspaceSummary; children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({ name: '', description: '' });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('channels.store', { workspace: workspace.slug }), {
            onSuccess: () => {
                reset();
                setOpen(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent>
                <form onSubmit={submit} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>Crea un canale</DialogTitle>
                        <DialogDescription>I canali sono dove il team parla di un argomento.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-2">
                        <Label htmlFor="channel-name">Nome</Label>
                        <Input
                            id="channel-name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="es. marketing"
                            autoFocus
                        />
                        <InputError message={errors.name} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="channel-description">Descrizione (opzionale)</Label>
                        <Input id="channel-description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                        <InputError message={errors.description} />
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={processing}>
                            Crea
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
