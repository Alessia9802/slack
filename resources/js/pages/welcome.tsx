import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Hash, LayoutGrid, LockKeyhole, Zap } from 'lucide-react';

const features = [
    {
        icon: LayoutGrid,
        title: 'Workspace per ogni team',
        text: 'Crea uno spazio per il tuo team, invita i colleghi e passa da un workspace all’altro in un clic.',
    },
    {
        icon: Hash,
        title: 'Canali per argomento',
        text: 'Organizza le conversazioni in canali: #general, #marketing, #progetti… ognuno al suo posto.',
    },
    {
        icon: Zap,
        title: 'Messaggi in tempo reale',
        text: 'I messaggi arrivano subito a tutti, senza ricaricare la pagina.',
    },
    {
        icon: LockKeyhole,
        title: 'Solo per i membri',
        text: 'Solo chi fa parte del workspace può leggere i canali e scrivere.',
    },
];

const preview = [
    { name: 'Giulia', color: 'bg-rose-500', time: '09:12', text: 'Buongiorno! La demo di oggi è confermata alle 15 👋' },
    { name: 'Marco', color: 'bg-sky-500', time: '09:14', text: 'Perfetto, preparo le slide entro pranzo.' },
    { name: 'Sara', color: 'bg-emerald-500', time: '09:15', text: 'Io porto i numeri della settimana 📈' },
];

export default function Welcome() {
    const { auth, name } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Chat per il tuo team" />
            <div className="bg-background text-foreground flex min-h-screen flex-col">
                <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
                    <Link href={route('home')} className="flex items-center gap-2 font-semibold">
                        <AppLogoIcon className="size-8 fill-current text-indigo-600 dark:text-indigo-400" />
                        <span className="text-lg">{name}</span>
                    </Link>
                    <nav className="flex items-center gap-2">
                        {auth.user ? (
                            <Button asChild>
                                <Link href={route('dashboard')}>Apri {name}</Link>
                            </Button>
                        ) : (
                            <>
                                <Button variant="ghost" asChild>
                                    <Link href={route('login')}>Accedi</Link>
                                </Button>
                                <Button asChild>
                                    <Link href={route('register')}>Registrati</Link>
                                </Button>
                            </>
                        )}
                    </nav>
                </header>

                <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-20">
                    <section>
                        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                            Il posto dove il tuo team <span className="text-indigo-600 dark:text-indigo-400">parla, decide e lavora</span>.
                        </h1>
                        <p className="text-muted-foreground mt-5 max-w-xl text-lg">
                            Workspace, canali e messaggi in tempo reale: tutte le conversazioni del team in un unico posto, ordinate per argomento.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            {auth.user ? (
                                <Button size="lg" asChild>
                                    <Link href={route('dashboard')}>Vai ai tuoi canali</Link>
                                </Button>
                            ) : (
                                <>
                                    <Button size="lg" asChild>
                                        <Link href={route('register')}>Inizia gratis</Link>
                                    </Button>
                                    <Button size="lg" variant="outline" asChild>
                                        <Link href={route('login')}>Ho già un account</Link>
                                    </Button>
                                </>
                            )}
                        </div>
                    </section>

                    {/* Static preview of the chat screen */}
                    <section aria-hidden className="bg-card overflow-hidden rounded-xl border shadow-xl">
                        <div className="flex">
                            <div className="hidden w-40 shrink-0 bg-indigo-950 p-3 text-sm text-indigo-100 sm:block">
                                <p className="mb-3 font-semibold text-white">Acme Team</p>
                                <p className="mb-1 text-xs tracking-wide text-indigo-300 uppercase">Canali</p>
                                {['general', 'progetti', 'random'].map((c, i) => (
                                    <p key={c} className={`flex items-center gap-1 rounded px-2 py-1 ${i === 0 ? 'bg-indigo-600 text-white' : ''}`}>
                                        <Hash className="size-3.5" /> {c}
                                    </p>
                                ))}
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col">
                                <div className="flex items-center gap-1 border-b px-4 py-3 text-sm font-bold">
                                    <Hash className="size-4" /> general
                                </div>
                                <div className="space-y-4 p-4">
                                    {preview.map((m) => (
                                        <div key={m.name} className="flex gap-3">
                                            <div
                                                className={`flex size-9 shrink-0 items-center justify-center rounded-md text-sm font-bold text-white ${m.color}`}
                                            >
                                                {m.name.charAt(0)}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm">
                                                    <span className="font-bold">{m.name}</span>{' '}
                                                    <span className="text-muted-foreground text-xs">{m.time}</span>
                                                </p>
                                                <p className="text-sm">{m.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="text-muted-foreground m-4 mt-0 rounded-lg border px-3 py-2 text-sm">Scrivi a #general</div>
                            </div>
                        </div>
                    </section>
                </main>

                <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 pb-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
                    {features.map(({ icon: Icon, title, text }) => (
                        <div key={title} className="rounded-xl border p-5">
                            <Icon className="mb-3 size-5 text-indigo-600 dark:text-indigo-400" />
                            <h2 className="font-semibold">{title}</h2>
                            <p className="text-muted-foreground mt-1 text-sm">{text}</p>
                        </div>
                    ))}
                </section>

                <footer className="text-muted-foreground border-t py-6 text-center text-sm">{name} · fatto con Laravel e React</footer>
            </div>
        </>
    );
}
