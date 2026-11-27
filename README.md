# Teamchat

Una chat per team ispirata a Slack, costruita con **Laravel 12** e **React + TypeScript** (Inertia), con messaggi in tempo reale tramite **Laravel Reverb**.

![Schermata della chat di Teamchat](docs/chat.png)

<details>
<summary>Home page</summary>

![Home page di Teamchat](docs/home.png)

</details>

> Il nome dell'app si cambia con `APP_NAME` nel file `.env`.

## Funzionalità

- Registrazione, login e impostazioni del profilo
- **Workspace**: crea uno o più workspace e passa da uno all'altro; ogni workspace nasce con il canale `#general`
- **Canali**: crea canali dentro il workspace (nome unico, normalizzato es. `Marketing Team` → `marketing-team`)
- **Membri**: aggiungi al workspace utenti già registrati tramite email
- **Chat in tempo reale**: i messaggi arrivano live via WebSocket, senza ricaricare
  - `Invio` invia, `Shift+Invio` va a capo
  - messaggi consecutivi dello stesso utente raggruppati, separatori per giorno
- **Permessi**: solo i membri di un workspace possono vederne i canali, scrivere e ascoltare i messaggi

## Stack

| Parte | Tecnologia |
| --- | --- |
| Backend | Laravel 12, PHP 8.2+ |
| Frontend | React 19, TypeScript, Inertia.js, Tailwind CSS 4, componenti shadcn/ui |
| Tempo reale | Laravel Reverb + Laravel Echo (`@laravel/echo-react`) |
| Database | SQLite (di default) |
| Test | PHPUnit |

## Requisiti

- PHP 8.2 o superiore
- Composer
- Node.js 20+ e npm

## Installazione

```bash
git clone https://github.com/Alessia9802/slack.git
cd slack
composer install
npm install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate --seed
```

Il seed crea dei dati demo:

| Utente | Email | Password |
| --- | --- | --- |
| Test User | `test@example.com` | `password` |
| Mario Rossi | `mario@example.com` | `password` |

Entrambi fanno parte del workspace **Demo Team** con i canali `#general` e `#random`.

## Avvio in sviluppo

```bash
composer run dev
```

Questo comando avvia insieme:

- il server Laravel → http://localhost:8000
- Vite (hot reload del frontend)
- Reverb, il server WebSocket → porta 8080
- la coda dei job e i log (`pail`)

Per provare la chat in tempo reale, apri l'app in due browser diversi (o una finestra in incognito) ed entra con i due utenti demo.

## Test

```bash
php artisan test
```

Controlli sul frontend:

```bash
npx tsc --noEmit   # controllo dei tipi TypeScript
npm run lint       # ESLint
npm run build      # build di produzione
```

## Struttura principale

```
app/
├── Events/MessageSent.php          # evento trasmesso via Reverb sul canale privato channel.{id}
├── Http/Controllers/
│   ├── WorkspaceController.php     # creazione workspace, aggiunta membri
│   ├── ChannelController.php       # pagina chat e creazione canali
│   └── MessageController.php       # invio messaggi
└── Models/                         # User, Workspace, Channel, Message
routes/
├── web.php                         # rotte /w/{workspace}/c/{channel}
└── channels.php                    # autorizzazione dei canali WebSocket
resources/js/
├── pages/channels/show.tsx         # schermata chat
├── pages/workspaces/create.tsx     # creazione primo workspace
├── components/chat/                # sidebar, lista messaggi, composer, dialog
└── types/chat.ts                   # tipi TypeScript condivisi
tests/Feature/ChatTest.php          # test di workspace, canali, messaggi e permessi
```

## Prossimi passi

- Messaggi diretti (DM) tra utenti
- Canali privati
- Thread e reazioni ai messaggi
- Indicatore "sta scrivendo…" e utenti online (presence channel)
- Caricamento file e immagini
- Inviti via email per chi non è ancora registrato
