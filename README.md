# Nutria

A simple nutrition information and meal-planning web app built with Next.js and Supabase.

## 1. Requirements
- Node.js 20+
- npm
- Supabase account
- Vercel account for deployment

## 2. Install and run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## 3. Configure Supabase
1. Create a Supabase project.
2. Open **SQL Editor** and run all of `supabase-schema.sql`.
3. In **Authentication > Providers** (or Sign In / Providers), enable **Anonymous Sign-Ins**.
4. Open **Project Settings > API** (or Connect) and copy the Project URL and publishable/anon key.
5. Put them in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
```

6. Restart the dev server (`Ctrl+C`, then `npm run dev`).

The app uses Supabase anonymous authentication so each visitor's meal plan is isolated by their Supabase user ID. Food records are publicly readable. Feedback can be submitted without creating an account. Do not store sensitive health information in this prototype.

## 4. Deploy to Vercel
1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under Project Settings > Environment Variables.
4. Deploy. After changing environment variables, redeploy.

## 5. Notes and limitations
- Nutrition values are educational estimates and vary by food source, preparation, and portion.
- BMR/TDEE calculations are estimates, not medical advice.
- The article content is introductory educational copy and should be reviewed and supported by authoritative references before academic publication.
