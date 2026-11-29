# John Maxwell Trading Hub

A responsive React + Vite starter portal with five interface languages and Supabase email/password authentication.

## 1. Requirements
- Node.js 18+
- A Supabase project
- A GitHub repository

## 2. Configure Supabase
1. In Supabase, open **SQL Editor**.
2. Run the contents of `supabase/schema.sql`.
3. In Supabase **Project Settings → API**, copy the Project URL and the **publishable key** (or legacy anon key).
4. In the project root, create `.env` using `.env.example` as a template:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
```

Never use the `service_role` or secret key in this frontend project. Never commit `.env`.

## 3. Run locally
```bash
npm install
npm run dev
```

## 4. Build
```bash
npm run build
```

## 5. Deploy
Import the GitHub repository into Vercel. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings → Environment Variables, then redeploy.

## 6. Create the first administrator
1. Register your own account through the website.
2. In Supabase, open **Authentication → Users** and copy that user's UUID.
3. In SQL Editor, run:
```sql
update public.profiles
set role = 'admin'
where id = 'PASTE_AUTH_USER_UUID_HERE';
```
Do not allow public sign-up to choose an admin role. The registration flow always creates a `client`.

## Notes
- The account dashboard is a secure UI starter; it does not show balances, execute trades, or promise returns.
- Add real trading/account data only after defining and securing the relevant database tables and policies.
- Configure Supabase Authentication → URL Configuration with your deployed website URL and appropriate redirect URLs.
