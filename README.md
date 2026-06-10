# Realtors World

A production-grade Next.js enterprise architecture for a Real Estate Lead Generation & Sales Platform.

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS & Shadcn UI
- **Animations**: Framer Motion
- **State Management**: Zustand & TanStack Query
- **CMS**: Sanity CMS
- **Database Backend**: Supabase PostgreSQL
- **Authentication**: Supabase Auth
- **Forms & Validation**: React Hook Form, Zod
- **Integration**: CRM (HubSpot/Zoho), WhatsApp Business API
- **Analytics**: GA4, Google Tag Manager, Meta Pixel
- **Deployment**: Vercel

## Architecture

This project follows a strict feature-based architecture pattern.

### Directory Structure

- `src/app/` - Next.js App Router endpoints, grouped via `(public)`. API routes under `api/`.
- `src/features/` - Encapsulated domain logic (e.g., properties, lead-capture, search). Each feature folder contains its own `components`, `services`, `hooks`, `queries`, and `types`.
- `src/components/` - Global reusable components divided into `ui/`, `layout/`, `forms/`, and `shared/`.
- `src/services/` - Integration layers for third-party tools (Supabase, Sanity, CRM, WhatsApp, Analytics, Email).
- `src/sanity/` - Sanity CMS schema definitions, queries, and studio configuration.
- `src/database/` - Supabase typed models, repositories, migrations, and policies.
- `src/config/` - Environment validation using Zod (`env.ts`).

### Development

1. Clone the repository.
2. Ensure you have Node 18+ installed.
3. Copy `.env.example` to `.env.local` and substitute necessary values.
4. Run `npm install`.
5. Run `npm run dev`.
