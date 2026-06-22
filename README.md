# GTA 6 HUB

A fan site for GTA 6, built with TanStack Start (React) and deployed on Netlify.

## Features

- **Live countdown** to the November 19, 2026 release date (updates every second)
- **Multi-language support**: Czech, Slovak, Polish, English, German, Russian
- **News section** with game highlights
- **YouTube trailer** embed
- **Vice City Map** image
- **Persistent fan comments** powered by Netlify Database (Postgres)

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React SSR framework)
- [Netlify Database](https://docs.netlify.com/database/) with Drizzle ORM
- Tailwind CSS v4
- TypeScript

## Running locally

```bash
npm install
netlify dev --port 8889
```

The database is provisioned automatically by Netlify on first connection.
