# Lyzr Enterprise Landing Page

## Overview

This is a premium enterprise landing page for Lyzr, an AI platform company. The project follows a strict visual design system emphasizing a calm, editorial, and enterprise-grade aesthetic. The application is a full-stack TypeScript project with a React frontend and Express backend, featuring lead capture functionality for demo requests and contact forms.

## Recent Changes (January 2026)

- **Homepage Refactored**: Changed from hero-banner style to product-forward two-column layout
- **Navigation**: Sticky top nav with Lyzr logo (left), nav pills (center), Contact Sales CTA (right)
- **Layout Structure**:
  - Left column: Hero text block, customer logos (NVIDIA, Deloitte, Accenture, AWS)
  - Right column: Large product UI preview image flush to right edge
  - 4 value proposition cards in horizontal row below
- **New Features Section**: 2-column layout with Agent Gallery, Model Selector, Memory Pocket images
- **New Comparison Section**: Radar chart image comparing LyzrGPT vs alternatives, feature comparison table
- **New Safeguards Section**: Responsible AI + Data Air Lock with placeholder flow diagrams
- **Customer Logos**: Using react-icons/si for brand logos (NVIDIA, Accenture, AWS)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, bundled using Vite
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with a custom design system following Lyzr Visual Style Guide v2.0
- **UI Components**: shadcn/ui (Radix UI primitives with custom styling)
- **Animations**: Framer Motion for subtle, slow editorial animations
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React

### Design System
- **Typography**: Playfair Display (serif) for headings, Noto Sans for body text
- **Color Palette**: White Amber (#F3EFEA) background, Lyzr Ferra (#71514F) accent
- **Philosophy**: 60-30-10 color rule, avoiding flashy/neon startup aesthetics

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Design**: REST endpoints defined in `shared/routes.ts` with Zod schemas
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Build**: esbuild for server bundling, Vite for client

### Data Layer
- **Database**: PostgreSQL (connection via `DATABASE_URL` environment variable)
- **Schema Location**: `shared/schema.ts` using Drizzle schema definitions
- **Migrations**: Drizzle Kit with `db:push` command
- **Tables**:
  - `users`: Authentication (id, username, password)
  - `leads`: Lead capture (email, name, company, type, timestamp)

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Database table definitions and Zod insert schemas
- `routes.ts`: API route definitions with input/output type contracts

### Path Aliases
- `@/*` → `./client/src/*`
- `@shared/*` → `./shared/*`
- `@assets` → `./attached_assets/`

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection string via `DATABASE_URL` environment variable
- **Drizzle ORM**: Database toolkit for type-safe queries and migrations

### Third-Party Services
- None currently configured (no external APIs, authentication providers, or payment systems)

### Key NPM Packages
- **Frontend**: React, Framer Motion, TanStack Query, Radix UI components, react-hook-form
- **Backend**: Express 5, connect-pg-simple (session store), pg (PostgreSQL client)
- **Shared**: Zod (validation), drizzle-zod (schema-to-zod conversion)