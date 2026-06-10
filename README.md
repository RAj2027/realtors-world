# Realtors World

A production-grade Real Estate Lead Generation & Sales Enablement Platform built to empower real estate professionals.

Realtors World is a high-performance web platform designed to streamline property showcasing, supercharge lead capture, and automate customer relationship management (CRM) syncing. By combining a premium user experience with advanced backend automation, the platform solves the industry’s core bottlenecks: fractured lead management, high operational overhead, and delayed client responses.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [User Roles](#user-roles)
- [Core Modules](#core-modules)
- [Data Flow](#data-flow)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Development Workflow](#development-workflow)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Performance & Security](#performance--security)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**Realtors World** exists to give modern real estate brokerages and agents a sheer competitive advantage. The platform targets potential property buyers directly, providing an elite browsing experience while funneling rich interaction data straight into the hands of sales representatives.

Its robust lead generation architecture is heavily focused on capturing high-intent inquiries and seamlessly transferring them to industry-standard CRM tools (HubSpot/Zoho), effectively removing the manual data entry barrier and enabling instantaneous communication.

---

## Features

### Property Management

- **Property Listings**: Dynamic, high-quality rendering of residential and commercial spaces.
- **Categories**: Taxonomies separating Featured, Hot Selling, and Exclusive Deals securely.
- **Property Details**: Deep-dive pages offering specifications, galleries, and floor plans.
- **Search**: Advanced filtering to connect buyers exactly with their dream spaces.

### Lead Generation

- **Contact Forms**: Frictionless capture interfaces for general inquiries.
- **Property Inquiry Forms**: Context-aware property interest submissions.
- **Schedule Visit**: Calendar integrations for in-person or virtual property tours.
- **Lead Tracking**: Capturing deep user intent and page engagement metrics.

### CRM Automation

- **HubSpot Integration**: Seamless two-way syncing of contact records.
- **Zoho Integration**: Configurable data pipelines to Zoho CRM environments.
- **Lead Assignment**: Automated routing of new inquiries to available agents.
- **Pipeline Management**: Visualization of leads mapped across sales stages.

### Communication

- **WhatsApp Automation**: API-driven outreach, automatically engaging prospects.
- **Brochure Delivery**: Trigger-based automated property document dispatch.
- **Sales Notifications**: Real-time multi-channel alerts for internal sales teams.

### Analytics

- **Google Analytics 4 (GA4)**: Robust tracking of user flow and engagement metrics.
- **Google Tag Manager (GTM)**: Event orchestration and trigger mapping.
- **Meta Pixel**: Conversion optimization for ongoing paid social campaigns.

### CMS

- **Sanity CMS**: Headless content scaling, detached from the application layer.
- **Content Publishing**: Real-time content modeling for teams.
- **Property Management**: User-friendly administration of property portfolios.

---

## Technology Stack

| Category           | Technology                                                                            |
| :----------------- | :------------------------------------------------------------------------------------ |
| **Frontend**       | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion |
| **Backend**        | Next.js API Routes, Server Actions                                                    |
| **Database**       | Supabase (PostgreSQL)                                                                 |
| **CMS**            | Sanity CMS                                                                            |
| **Authentication** | Supabase Auth                                                                         |
| **Analytics**      | GA4, Google Tag Manager, Meta Pixel                                                   |
| **CRM**            | HubSpot API, Zoho API                                                                 |
| **Communication**  | WhatsApp Business API                                                                 |
| **Hosting**        | Vercel                                                                                |

---

## System Architecture

The Realtors World platform embraces a decoupled, API-first architecture designed to maximize horizontal scalability.

```mermaid
graph TD
    A[Visitor Traffic / Lead Sources] -->|React/Next.js/Tailwind| B(Frontend Layer)
    B -->|Sanity Client| C[Content Management Layer]
    B -->|Server Actions| D(Next.js API Layer)
    D -->|PostgreSQL Edge| E[(Supabase Database)]
    D -->|Webhooks| F[CRM Integration Layer]
    F --> G(HubSpot)
    F --> H(Zoho)
    D -->|HTTP Request| I[WhatsApp Business API]
    B -->|Client Events| J[Tracking & Analytics]
```

**Architecture Layers:**

1. **Frontend**: Delivering edge-rendered caching (ISR/SSR) to assure near-instant load speeds.
2. **API Layer**: Acting as a secure proxy enforcing payload validity using Zod and routing actions globally entirely on server runtimes.
3. **Database**: Supabase executing transaction logic via Postgres Row Level Security (RLS).
4. **Third-Party Integrations**: Fire-and-forget sync paths delivering payloads to CRMs and triggered marketing automation.

---

## Project Structure

The repository enforces a strict feature-based architecture to encapsulate domain logic perfectly.

```text
realtors-world/
├── src/
│   ├── app/           # Next.js App Router (Global Layouts & Views)
│   ├── features/      # Encapsulated Business Domains
│   ├── components/    # Reusable Global UI architecture
│   ├── services/      # External Integration Handlers
│   ├── database/      # Supabase Repositories & Migrations
│   ├── sanity/        # CMS Schema definitions & Queries
│   ├── hooks/         # Shared Custom React Hooks
│   ├── store/         # Zustand State Management
│   ├── types/         # Global TypeScript Interfaces
│   ├── utils/         # Helper functions
│   └── config/        # Environment schema validation
```

### Directory Roles

- **`src/app`**: Native routing orchestrator. Contains route groups, API endpoints, `layout.tsx`, and loading/error states.
- **`src/features`**: Vertical slices of functionality (`properties/`, `search/`, `lead-capture/`). Co-locates specific components, queries, and logic.
- **`src/components`**: Shared component libraries divided logically (`ui/`, `layout/`, `forms/`).
- **`src/services`**: Gateway interfaces for third-parties (Supabase, Sanity, CRM, WhatsApp).
- **`src/sanity`**: Distinct content modeling and data retrieval schema blocks.
- **`src/database`**: Core data abstraction wrapping Postgres policies and generated types.
- **`src/config`**: Houses `env.ts` securing strict environment variable runtime validation.

---

## User Roles

| Role                | Responsibilities                                                               |
| :------------------ | :----------------------------------------------------------------------------- |
| **Visitor**         | Search, explore properties, submit leads, and orchestrate viewings.            |
| **Sales Executive** | Receive assignments, engage leads, access lead history.                        |
| **Sales Manager**   | Monitor rep pipelines, assign workflows, approve documentation.                |
| **Content Manager** | Publish and curate properties and SEO metadata using Sanity.                   |
| **Admin**           | Adjust environment flags, oversee CMS configurations, manage users.            |
| **Super Admin**     | Unrestricted access across database governance and CRM pipeline orchestration. |

---

## Core Modules

- **Homepage**: Landing sequences, high-conversion visual hooks, and featured property carousels.
- **Property Listings**: Paginated grid explorers querying Sanity indices locally.
- **Property Details**: Deep-dive metric views offering images, technical specs, and layout data.
- **Search**: Dynamic filtering logic syncing Zustand states onto TanStack query refreshers.
- **Lead Management**: Intelligent orchestration receiving and structuring frontend form emissions.
- **CRM Integration**: Worker processors adapting local payloads onto HubSpot/Zoho models.
- **WhatsApp Automation**: Notification engines delivering automatic brochures and follow-ups.
- **Analytics**: Component-level observation layers broadcasting client metrics to GA4/Meta safely.
- **CMS Management**: Studio dashboards abstracting database relationships for content operations.

---

## Data Flow

The following details the primary lead capture sequence:

1. **Visitor** browses property and triggers a "Schedule Visit" or "Inquire" action.
2. **Form Submission** fires a Server Action payload.
3. **Validation** runs identically on Client and Server utilizing `Zod`.
4. **Supabase** records the prospect safely into the database (`leads` table).
5. **CRM** worker maps the payload and establishes the new entity inside HubSpot/Zoho.
6. **WhatsApp** hook triggers, greeting the Visitor instantly using predefined broadcast templates.
7. **Analytics** module attributes the conversion source to GTM/Meta Pixel securely via server-side events where applicable.

---

## Installation

### Prerequisites

- Node.js 18.17+
- A configured Supabase project
- A configured Sanity CMS workspace

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-organization/realtors-world.git
cd realtors-world

# 2. Install Dependencies
npm install

# 3. Setup Environments
cp .env.example .env.local

# 4. Start the Application
npm run dev
```

Application runs by default at `http://localhost:3000`.

---

## Environment Variables

| Variable                        | Description                                        | Required |
| :------------------------------ | :------------------------------------------------- | :------: |
| `NEXT_PUBLIC_SUPABASE_URL`      | Public API endpoint for Supabase Backend           |   Yes    |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anonymous access key                        |   Yes    |
| `SUPABASE_SERVICE_ROLE_KEY`     | Administrative bypassing access key                |   Yes    |
| `SANITY_PROJECT_ID`             | Identifier for the Sanity CMS Project              |   Yes    |
| `SANITY_DATASET`                | Production dataset string                          |   Yes    |
| `SANITY_API_VERSION`            | Versioned endpoint definition (e.g., `2024-01-01`) |   Yes    |
| `SANITY_API_TOKEN`              | Write-access token for CMS mutations               |   Yes    |
| `HUBSPOT_API_KEY`               | Integration token for HubSpot endpoints            |   Yes    |
| `ZOHO_CLIENT_ID`                | Integration token for Zoho environment             |   Yes    |
| `WHATSAPP_ACCESS_TOKEN`         | Token for Meta's WhatsApp business API             |   Yes    |
| `META_PIXEL_ID`                 | ID mapping conversion attribution for FB/IG        |    No    |
| `GA_MEASUREMENT_ID`             | Tag measurement index for GA4 tracking             |    No    |

_Note: The platform is designed structurally with Zod. Missing required variables will prevent application initialization._

---

## Development Workflow

- **Branching Strategy**: Standard Feature-Branching model (`main` → `develop` → `feature/ticket-name`).
- **Pull Requests**: Code logic must be requested into `develop` referencing the specific issue tracker.
- **Commit Practices**: Enforces Conventional Commits formatting strictly on Husky pre-commit actions.
- **Code Quality Standards**:
  - Absolute Type Safety (No `any`).
  - Prettier standardizing formatting.
  - Strict ESLint checks run prior to acceptance.

---

## Available Scripts

| Command           | Action                                                          |
| :---------------- | :-------------------------------------------------------------- |
| `npm run dev`     | Boots the Next.js local development environment.                |
| `npm run build`   | Compiles an optimized, production-ready framework architecture. |
| `npm run start`   | Executes the built application securely.                        |
| `npm run lint`    | Performs deep analytical ESLint analysis across codebase.       |
| `npm run prepare` | Generates local Husky Git compliance hooks.                     |

---

## Deployment

The application utilizes **Vercel** for standardized out-of-the-box performance optimization.

1. Ensure the Vercel project is mapped to the GitHub repository.
2. Synchronize all mapped required production `Environment Variables` on the Vercel dashboard.
3. Commits pushed directly to `main` instantly trigger production cache clearances and Edge Network rebuild optimization pipelines natively via Next.js paradigms.

---

## Performance & Security

- **SSR / ISR**: Caches pages appropriately providing incredibly rapid static interactions mapped dynamically to backends.
- **Supabase RLS**: Table actions protected via Row-Level Security ensuring user profiles only query validated scopes.
- **HTTPS**: Mandatory routing encrypting payloads.
- **Input Validation**: Guaranteed safe input boundaries strictly evaluated by Zod logic before execution.
- **Environment Protection**: Keys never spill client-side unless explicitly intended using Next's `NEXT_PUBLIC_` paradigm.

---

## Roadmap

**Current Phase:** Phase 1 Completed (Architecture Setup & Dependency Governance).

**Future Implementations:**

- [ ] Homepage Module Construction
- [ ] Core Property Subsystems
- [ ] Search Engine & Indexing
- [ ] Secure Lead Capture UI
- [ ] Automation Handlers (HubSpot/Zoho CRM Logic)
- [ ] WhatsApp Delivery Triggers
- [ ] Analytics Implementations
- [ ] Extensive SEO Optimization Sweeps

---

## Contributing

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes conforming to standard formatting (`git commit -m 'feat: add some amazing feature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## License

_Copyright © Realtors World. All Rights Reserved. This repository is closed source unless otherwise specified._
