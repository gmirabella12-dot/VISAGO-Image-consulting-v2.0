# Visago – AI image consultant

App web per la consulenza d'immagine (viso, taglio, barba, stile, Make me a star, Shopping, Insta Me, card da condividere) in 6 lingue. Funziona da browser su iPhone, Android e computer e si può aggiungere alla schermata Home come un'app.

## Contenuto della cartella

| File | A cosa serve |
|---|---|
| `index.html` | L'app completa |
| `api/claude.js` | Funzione server che collega l'app a Claude (API di Anthropic) |
| `vercel.json` | Concede alla funzione fino a 60 secondi per rispondere (le analisi con foto sono lunghe) |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Nome e icona quando la aggiungi alla schermata Home |

## Perché non basta GitHub Pages

GitHub Pages pubblica solo file statici: l'app si apre, ma l'analisi AI resta disattivata e compare l'invito ad aprire Visago in Claude.
Per avere l'AI serve la piccola funzione in `api/claude.js`, che custodisce la tua chiave API. Il modo più semplice è **GitHub + Vercel** (piano gratuito).

## Pubblicazione passo passo

### 1. Carica i file su GitHub
1. Crea un account su https://github.com (se non ce l'hai).
2. In alto a destra: **+ → New repository** → nome `visago` → **Create repository**.
3. Clicca **uploading an existing file** e trascina **tutto il contenuto** di questa cartella, compresa la cartella `api`.
4. Clicca **Commit changes**.

### 2. Crea la chiave API di Anthropic
1. Vai su https://console.anthropic.com e accedi.
2. **Billing**: aggiungi un credito (l'API si paga a consumo, separatamente dall'abbonamento Claude).
3. **Limits**: imposta un **limite di spesa mensile**, così non hai sorprese.
4. **API Keys → Create Key**: copia la chiave (inizia con `sk-ant-`). Non condividerla e non incollarla in `index.html`.

### 3. Pubblica con Vercel
1. Vai su https://vercel.com e accedi con **Continue with GitHub**.
2. **Add New… → Project** → scegli il repository `visago` → **Import**.
3. Apri **Environment Variables** e aggiungi:
   - `ANTHROPIC_API_KEY` = la chiave copiata al punto 2
4. Clicca **Deploy**. Dopo un minuto ottieni un link tipo `https://visago-xxxx.vercel.app`.

### 4. Aprila sul telefono
1. Apri il link sul telefono.
2. **iPhone**: Safari → Condividi → **Aggiungi alla schermata Home**.
   **Android**: Chrome → ⋮ → **Aggiungi a schermata Home** (o **Installa app**).
3. Concedi l'accesso alla fotocamera quando lo chiede.

Ogni volta che modifichi un file su GitHub, Vercel ripubblica l'app da solo.

## Impostazioni facoltative (Environment Variables su Vercel)

| Variabile | Effetto |
|---|---|
| `MODEL` | Modello per chat e testi (predefinito `claude-sonnet-5-5`) |
| `MODEL_COMPLEX` | Modello per le analisi con foto (predefinito come `MODEL`; es. `claude-opus-5-5` per più precisione, a costo maggiore) |
| `ALLOWED_ORIGIN` | Accetta richieste solo dal tuo sito, es. `https://visago-xxxx.vercel.app` |

Dopo aver cambiato una variabile: **Deployments → … → Redeploy**.

## Da sapere

- **Costi**: ogni consulenza completa fa 5 richieste, quasi tutte con 3–4 foto. Controlla i prezzi aggiornati su https://www.anthropic.com/pricing e tieni d'occhio il consumo nella console.
- **Chi ha il link usa il tuo credito.** Se lo rendi pubblico, imposta il limite di spesa e `ALLOWED_ORIGIN`; per un'app aperta a tutti servirà un login.
- **Dati**: nella versione GitHub il report resta salvato solo sul dispositivo (non c'è la sincronizzazione dell'account Claude). Le foto passano dalla funzione all'API solo per l'analisi e non vengono salvate.
- **Condivisione**: dal telefono, "Salva / condividi immagine" apre il menu di condivisione del sistema (WhatsApp, Instagram, Facebook…). Da computer scarica l'immagine.
- **App Store / Google Play**: la stessa app si può impacchettare con Capacitor (https://capacitorjs.com) e servono gli account sviluppatore Apple e Google.
