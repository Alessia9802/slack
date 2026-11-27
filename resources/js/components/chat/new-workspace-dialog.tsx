import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { useForm } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

export function NewWorkspaceDialog() {
    const [open, setOpen] = useState(false);
    const { data, setData, post, processing, errors } = useForm({ name: '' });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('workspaces.store'), { onSuccess: () => setOpen(false) });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <Plus /> Nuovo workspace
                </DropdownMenuItem>
            </DialogTrigger>
            <DialogContent>
                <form onSubmit={submit} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>Nuovo workspace</DialogTitle>
                    </DialogHeader>
                    <Input value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="Nome del team" autoFocus />
                    <InputError message={errors.name} />
                    <Button type="submit" disabled={processing}>
                        Crea workspace
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
