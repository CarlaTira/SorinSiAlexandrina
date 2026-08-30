# Sorin & Alexandrina — Invitație nuntă și botez

Invitație one-page pentru 3 octombrie 2026: nunta lui Sorin și Alexandrina și botezul fiului nostru Albert.

Stack: Vite + React + TypeScript + Tailwind CSS v4. Hosting recomandat: Cloudflare Pages (gratuit). RSVP-urile se salvează într-un Google Sheet.

## Rulare locală

```bash
npm install
copy .env.example .env
npm run dev
```

Deschide adresa afișată de Vite (de obicei `http://localhost:5173`).

## Conținut de editat

Toate datele evenimentului sunt în `src/data/event.ts`:

- numele mirilor și al copilului
- data, deadline RSVP
- nașii
- programul zilei și linkurile Google Maps
- textele din „Povestea noastră”

Pozele sunt placeholder-e SVG în `public/photos/`. Înlocuiește-le cu JPG/PNG și actualizează căile din `event.ts`.

## RSVP → Google Sheets (listă Excel în Drive)

1. Creează un Google Sheet: **Invitați Sorin Alexandrina**.
2. Pe primul rând pune header-ele:

   `Timestamp | Nume contact | Confirmare | Total persoane | Persoane | Meniu standard | Meniu vegetarian | Meniu de post | Mențiuni | Telefon | Cazare`

3. Extensions → Apps Script. Copiază conținutul din `scripts/google-apps-script.js`.
4. Deploy → New deployment → tip **Web app**. Pentru un Web App existent, folosește **Manage deployments → Edit → New version → Deploy**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copiază URL-ul Web App în `.env`:

   ```env
   VITE_RSVP_WEBAPP_URL=https://script.google.com/macros/s/.../exec
   ```

6. Repornește `npm run dev` și trimite un test din formular.

Coloana **Persoane** conține toate numele din confirmare, câte unul pe rând în aceeași celulă. Scriptul actualizează automat antetul și activează încadrarea textului pentru această coloană.

Pentru Excel: în Sheet, File → Download → Microsoft Excel (.xlsx).

Dacă formularul nu e conectat, site-ul tot pornește; la trimitere vei vedea un mesaj să adaugi URL-ul.

## Hosting gratuit — Cloudflare Pages

Cel mai simplu, fără GitHub:

1. Creează un cont gratuit pe [Cloudflare](https://dash.cloudflare.com/sign-up).
2. În folderul proiectului:

   ```bash
   npm install
   npx wrangler login
   npm run deploy
   ```

3. Site-ul va fi pe `https://sorin-alexandrina.pages.dev`.

Dacă RSVP-ul trebuie să meargă și online, pune `VITE_RSVP_WEBAPP_URL` în `.env` **înainte** de `npm run deploy`.

### Varianta cu GitHub (deploy automat la fiecare push)

1. Creează un repo și fă push.
2. În [Cloudflare Dashboard](https://dash.cloudflare.com) → Workers & Pages → Create → Pages → Connect to Git.
3. Setări build:
   - Framework preset: React (Vite)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Environment variables: `VITE_RSVP_WEBAPP_URL`.

## Scripturi

- `npm run dev` — server de dezvoltare
- `npm run build` — build de producție
- `npm run preview` — previzualizare build
- `npm run lint` — oxlint

## Note

- Orele din program (13:30 / 16:00) sunt placeholder până le confirmi.
- Petrecerea este la Tresor Le Palais Timișoara.
- Nu există login și lista de invitați nu e publică pe site.

Iconul „All Seeing Eye” este creat de Delapouite, preluat din Game Icons prin `react-icons`, sub licența CC BY 3.0.
