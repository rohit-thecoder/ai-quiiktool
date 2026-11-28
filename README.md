# AI QuiikTool

A Next.js 16 / React 19 / Clerk Core 3 interview preparation site with a white, blue and orange design. Public lessons and optional dark mode; Clerk sign-in for assessments and cloud progress. This is a launch foundation, not the complete 150+ subtopic curriculum.

## Included
- 20 modules, 44 populated subtopics, 480 interview questions and answers, 1092 candidate quiz items (132 individually authored MCQs plus 960 concept/application items). Ten practice MCQs per subtopic, including three individually authored questions and a 25-question scored assessment per main topic.
- Interactive SVG/data demonstrations and topic-level code samples; examples are illustrative, not an executable browser sandbox.
- Search, six role-based paths, flashcards and quick-reference sheets.
- Server-scored main-topic and mixed assessments, local draft recovery, private dashboard, notes/bookmarks/completion, account data export/reset.
- SEO metadata, canonical lesson and individual question URLs, sitemap, robots, legal templates, manual ad slots disabled by default.
- No AI API required. AI mock interviews, voice interviews, coding sandbox, spaced repetition scheduling, and further curriculum expansion are not included.

## v0.2 update
Clerk Core 3 (@clerk/nextjs 7) replaces Core 2. Pull main, reinstall dependencies, restart and clear old localhost cookies if needed. Existing database migrations remain valid. Subtopic practice is ungraded; formal assessments are 25 questions at the main topic level. Previous stored attempts are retained.

## Local setup

Install Node 20.9+ and Bun. From the repo:

    bun install
    cp .env.example .env.local
    bun run test
    bun run typecheck
    bun run dev

On Windows PowerShell use Copy-Item .env.example .env.local. Never add real credentials to Git. Configure Google/email sign-in in Clerk and use development keys locally. For public reading without Clerk keys, account pages show a setup message.

### Supabase
1. In Supabase, add Clerk as a third-party auth provider and follow https://supabase.com/docs/guides/auth/third-party/clerk and https://clerk.com/docs/guides/development/integrations/databases/supabase. Enable the Supabase integration in Clerk so session tokens carry the authenticated role.
2. Execute supabase/migrations/001_initial.sql and then 002_account_safety.sql in the SQL editor. Confirm RLS and grants. Test with two separate accounts to verify isolation.
3. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Set SUPABASE_SECRET_KEY to a server-only Supabase secret (or SUPABASE_SERVICE_ROLE_KEY for a legacy project). Server writes use verified Clerk user IDs; RLS protects direct reads; authenticated browser roles cannot write scores.
4. The public source contains the educational answer bank by design, so these are self-study assessments, not cheating-resistant certification exams. The server independently calculates saved scores.

### Deploy
Run bun run typecheck, bun run test (Node test runner via package script), bun run build. Import the repository in Vercel or another Next.js host, configure environment variables, set production Clerk domain/sign-in and social OAuth settings, and connect ai.quiiktool.com. Confirm all routes and API interactions on a staging deployment before production.

Configure a Clerk webhook for user.deleted at /api/webhooks/clerk and set CLERK_WEBHOOK_SIGNING_SECRET in the deployment environment. This enables automatic removal of saved learning records when an account is deleted. Set SUPPORT_EMAIL to a private support contact.

## Ads and analytics
Leave NEXT_PUBLIC_ADSENSE_ENABLED=false until approval, manual ad unit IDs and compliance requirements are fulfilled. Add the publisher record to root-domain ads.txt as directed by AdSense. Disable Auto ads if they would insert ads on assessment or auth pages. Configure a Google-certified CMP where required (EEA/UK/Switzerland), and verify consent/analytics behavior before switching ads on. The built-in optional consent banner is not a certified CMP and changing consent may require a reload to stop already-loaded third-party scripts. Vercel Hobby is non-commercial; use an eligible commercial plan or other host before monetization. Verify privacy and terms and provide a private support contact before public account launch.

## Production checks still required
- Dependency install, full build and browser tests with real environment variables.
- Clerk OAuth redirects, cross-device persistence, RLS isolation, database error and retry flows, deletion and retention handling.
- Verify the assessment write limit, transactional reset and configured Clerk deletion webhook; add broader API abuse monitoring and an independent content review.
- Broaden the curriculum to the original requested coverage. Most quiz distractors are selected deterministically from adjacent concepts, while 132 MCQs have individually written distractors; review difficulty, relevance and ambiguity before publishing. See src/content/research.md for research sources.
- Verify consent/CMP, accessibility, SEO and Core Web Vitals in deployment. No claim of AdSense approval or organic ranking.

Official docs: https://clerk.com/docs/nextjs/getting-started/quickstart ; https://supabase.com/docs/guides/auth/third-party/clerk ; https://vercel.com/docs/limits/fair-use-guidelines

## v0.3 study studio
Centered animated CSS/SVG hero, self-hosted DM Sans and Manrope, topic grid, active navigation, focused question cards, and persistent study sidebar. Opened-question counts are browser-local reading markers, not verified mastery or synced progress. Public library sends a compact search index rather than all educational answers; labs mount when opened; dense links opt out of eager prefetch; guests no longer request private progress. Real latency needs a production browser measurement. Test with `bun run build` followed by `bun run start` to distinguish development compilation from runtime speed.

## v0.4 save and dashboard repair
- Both database reads and writes now use a server-only Supabase client and the verified Clerk user ID as the ownership boundary. The dashboard no longer requires a second Clerk token exchange with Supabase; RLS and browser write restrictions remain in place. Every owner query must retain its explicit owner predicate. Existing Supabase Clerk integration may remain enabled.
- Practice sessions use the existing test_attempts table with a practice- prefix and are separate from formal assessments. Use Save practice after answering all ten questions. No schema change is necessary when migrations 001 and 002 are already installed. Existing data is preserved.
- Run `bun run db:check` (Node 22 recommended; Bun loads .env.local automatically, or use `bun --env-file=.env.local scripts/check-db.mjs`) for read-only connectivity and schema diagnostics. Run supabase/verify_setup.sql in SQL Editor if needed. For missing schema, run 001_initial.sql then 002_account_safety.sql in the same Supabase project. Do not drop existing tables. Wrong existing column types require a targeted migration rather than a destructive reset.
- Error identifiers DB_CONFIG_MISSING, DB_SECRET_REQUIRED, DB_URL_INVALID, DB_AUTH_FAILED, DB_PERMISSION_DENIED, DB_SCHEMA_MISSING, DB_SCHEMA_CONSTRAINT, DB_CONNECTION_TIMEOUT are safe to share. Do not share secrets or raw request logs. A database outage cannot be fixed by frontend code. Successful submissions are confirmed only after the database acknowledges the insert or an existing owned attempt. Retry is idempotent.
- Navigation prefetch on intent for dense public links, cached quiz generation, streamed dashboard and bounded requests. Measure with production build, not dev first compile. No live DB or browser latency measurement was performed by the repository CI.

## v0.4.1 practice and feedback
Practice locks the first selected answer and saves automatically when all 10 are answered. Failed saves retain a per-user browser draft when storage is available; dashboard lists these separately from confirmed cloud history, and reopening completed practice retries the same attempt ID. Retake is available after successful save. Both practice and formal review use green/red explanation cards. Dashboard combines practice and test answers for subtopic accuracy while formal test accuracy is separate. Previously unrecorded practice cannot be reconstructed if no draft or saved row exists. No new SQL migration is required. Run the read-only db:check and share only the error code if cloud saves still fail.

## Private admin panel (v0.5)
1. Clerk Dashboard > Users: open your own user and copy the immutable user ID (user_...).
2. Set ADMIN_USER_IDS=user_YOUR_ID in .env.local (comma separated for multiple trusted admins). Do not use NEXT_PUBLIC_. On Vercel set this server-only variable in the matching production environment and redeploy. Development and production Clerk IDs differ.
3. Restart and sign in with the allowlisted account. Visit /admin or use Open admin panel on your dashboard. Missing/incorrect allowlist denies access. Normal users receive a not-found response. Authorization runs server-side before every admin data query.
The panel is read-only; uses live Clerk directory and Supabase counts; daily registrations and active accounts are counted from the latest 500 ordered records each and marked + when truncated. Popular topics, daily saved activity and answer accuracy use the latest 500 attempts. Per-user details show latest 100 attempts/progress rows, not private note text. No new SQL migration, analytics event tracking, or new packages. Registered users are not the same as visits. Do not expose admin screenshots with user emails. Supabase Table Editor public.test_attempts / public.study_progress link via Clerk user_id.

## Mindmap revision atlas (v0.6)
Public /mindmaps includes 14 main-topic sheets in the requested order. Original deterministic SVG artwork in public/mindmaps, with zoom, open image, SVG save, landscape printing, and an equivalent readable text version. Edit src/content/mindmaps.json and run bun run mindmaps:generate to regenerate all assets. Sources linked on each page. Static content; no new packages, database changes, or keys. Remaining curriculum topics outside the requested 14 do not yet have sheets. No CMS changes.

## Expanded revision atlas (v0.6.1)
All 14 sheets now contain detailed algorithm/architecture panels with original SVG schematics, equations, caveats and decision criteria. Each page has multiple study references and a readable text counterpart. Regenerate via bun run mindmaps:generate. No database migration or new dependencies. Sheets are large zoomable references rather than one-screen summaries; diagrams are conceptual, not empirical charts.

## Last 30 min revision (v0.7)
Public /last-minute-revision has 10 curated high-yield Q&As, active recall, reviewed progress (page-local), reveal/hide all and an optional 30-minute timer. A bottom-right launcher is shown on browsing pages, hidden during formal assessments/practice, sign-in, admin and cookie consent. Questions are editorial selections, not measured interview-frequency rankings.
One-time setup: execute supabase/migrations/003_quick_revision.sql in the existing Supabase project's SQL Editor. Then run bun run db:check:revision. No new packages or keys; existing ADMIN_USER_IDS authorizes /admin/quick-revision. Edit topic/question/answer, remove/add, reorder, preview and publish the collection. Run 004 after 003 for variable-length collections. The first publish inserts the singleton row; subsequent publishes update atomically with optimistic concurrency. Unsaved edits are page-local. Public page reads the validated live set; starter questions appear if no set exists, with a notice on storage failure. Migration is additive; no learning history is changed. Admin-only server writes, RLS and revoked direct client privileges. No redeploy needed for future content changes. Plain text only; personal data should not be published.

## Growing quick revision collection (v0.7.1)
Execute supabase/migrations/004_expand_quick_revision.sql once after 003, even if 003 was already applied. This replaces the original exactly-10 check with a 1–200 question safety bound, preserving existing published rows. The default starter still has 10 questions, but administrators can append or remove entries and publish the entire collection. The public launcher has no fixed count, reviewed progress reflects the live number, and a coming-soon message follows the final question. Timer remains optional and 30 minutes; there is no fixed pace per question. No new environment variables or packages. The technical bound is 200 questions and 3.5 MB serialized request; larger collections would need paginated storage. The read-only db check cannot verify whether the new constraint has been applied.
