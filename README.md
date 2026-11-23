# AIU Journey — MVP starter

A demo-first Next.js prototype for the AIU Journey diploma project.

## Included in this MVP
- Student dashboard with GPA, progress, semester and achievement cards.
- Three fictional demo student profiles (switchable from the profile selector).
- Interactive 3D journey scene with five milestones.
- Avatar placeholder that moves to the selected milestone.
- Milestone details panel with fictional academic/event information.
- Responsive layout and a dark university-product visual style.

## Not included yet
- Real student records or MyAlatoo integration.
- Supabase authentication, database or Row Level Security.
- Uploading/storing real face photographs.
- Production-ready photo-to-3D reconstruction.

The demo data is intentionally fictional. Do not add real student data or photographs without authorization and an approved privacy process.

## Run locally
Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build check
```bash
npm run build
```

## Suggested next implementation steps
1. Create a Supabase project and tables based on `docs/database-schema.sql`.
2. Enable RLS and test cross-student access before connecting real accounts.
3. Replace the demo profile selector with Supabase Auth.
4. Replace the primitive avatar with a licensed GLB model.
5. Add a consent-based avatar photo workflow only after supervisor approval.

## Architecture
- `src/app`: Next.js App Router pages and styles.
- `src/components`: dashboard UI and React Three Fiber scene.
- `src/data/demo.ts`: fictional demo profiles and milestone data.
- `docs/database-schema.sql`: draft relational schema and RLS policy examples.

## Important
This is an academic MVP scaffold, not a production student information system. Security policies must be reviewed and tested before any real personal data is used.


## Project timeline

See [CHANGELOG.md](./CHANGELOG.md) for the MVP phase plan and project milestones.
The dated milestones are a project timeline, not backdated Git commits.
