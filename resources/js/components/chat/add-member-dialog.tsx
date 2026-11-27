import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type WorkspaceSummary } from '@/types/chat';
import { useForm } from '@inertiajs/react';
import { FormEventHandler, ReactNode, useState } from 'react';

export function AddMemberDialog({ workspace, children }: { workspace: WorkspaceSummary; children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({ email: '' });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('workspaces.members.store', { workspace: workspace.slug }), {
            preserveScroll: true,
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
                        <DialogTitle>Aggiungi a {workspace.name}</DialogTitle>
                        <DialogDescription>La persona deve essersi già registrata.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-2">
                        <Label htmlFor="member-email">Email</Label>
                        <Input id="member-email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} autoFocus />
                        <InputError message={errors.email} />
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={processing}>
                            Aggiungi
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
