# Iconic The Family Saloon

Responsive React + Vite website for Iconic The Family Saloon in Yendada, Visakhapatnam.

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Supabase booking

1. Create a Supabase project.
2. Run `supabase.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env`.
4. Add the project URL and publishable/anon key.
5. Restart Vite.

The frontend never uses a service-role key. The appointments table is insert-only for anonymous users and customers cannot read booking records.

## Content note

The address and business details should be verified with the owner before production. Hero and gallery images are visual placeholders until owner-approved salon photography is available.
