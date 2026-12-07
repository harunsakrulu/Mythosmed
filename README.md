# From the Dardanelles to the Gulf of Naples — eTwinning website

React + TypeScript + Vite + Tailwind CSS · i18next (EN / IT / TR / ES)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where to edit content
- `src/data/partners.ts` — school names and teachers (`null` = "To be added")
- `src/data/phases.ts` — phase dates; `src/data/project.ts` → `year` adds the year
- `src/locales/<lang>/translation.json` — all texts. Missing keys fall back to English.

## Admin panel (`/admin`)
- First visit creates the first **teacher** account. Teachers create student accounts (no email needed).
- **Students** add gallery works, phase news and library items → status *pending* until a teacher approves.
- **Teachers** publish directly, approve / send back with a note, manage users, edit schools, teachers and dates.
- Rules live in `src/services/permissions.ts`; all data access goes through `src/services/api.ts`.

**Demo mode:** data is stored in the browser (IndexedDB) on one computer only. To share it between schools,
replace `src/services/api.ts` with a real backend (e.g. Supabase) and enforce the same rules on the server.
