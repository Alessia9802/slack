import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function CreateWorkspace() {
    const { data, setData, post, processing, errors } = useForm({ name: '' });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('workspaces.store'));
    };

    return (
        <AuthLayout
            title="Crea il tuo workspace"
            description="Un workspace è lo spazio dove il tuo team comunica. Creeremo anche il canale #general."
        >
            <Head title="Nuovo workspace" />
            <form onSubmit={submit} className="flex flex-col gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="name">Nome del workspace</Label>
                    <Input
                        id="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="es. Acme S.r.l."
                        autoFocus
                        required
                    />
                    <InputError message={errors.name} />
                </div>
                <Button type="submit" className="w-full" disabled={processing}>
                    Crea workspace
                </Button>
            </form>
        </AuthLayout>
    );
}
