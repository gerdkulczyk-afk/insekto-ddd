# INSEKTO DDD – panel administratora (etap 1)
1. `npm install`
2. Skopiuj `.env.example` do `.env.local` i wpisz dane z Supabase (Project Settings → API).
3. Uruchom `insekto_ddd_schema.sql` w Supabase SQL Editor, utwórz użytkownika w Authentication i nadaj mu rolę `admin` (instrukcja na końcu pliku SQL).
4. `npm run dev` → http://localhost:3000
