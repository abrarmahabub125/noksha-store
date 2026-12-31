# NOKSHA

### Wear Your Identity. Define Your Style.

A modern streetwear e-commerce storefront built for the next generation in Bangladesh.

<p align="center">
  <strong>TanStack Start · React · TypeScript · Tailwind CSS · Supabase</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TanStack-Start-FF4154?style=flat-square" alt="TanStack Start" />
  <img src="https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Supabase-Database-3FCF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
</p>

---

## Overview

**NOKSHA** is a streetwear-focused e-commerce platform designed to deliver a seamless online shopping experience.

The storefront includes product discovery, shopping bag, wishlist, secure checkout, Google customer accounts, and guest order tracking.

Built with modern web technologies, the project prioritizes performance, maintainability, responsive design, and server-side security.

> Originally scaffolded with Lovable; customer authentication now uses Supabase Auth.

## Contents

- [Features](#features)
- [Project Status](#project-status)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Supabase Setup](#supabase-setup)
- [Product Catalog](#product-catalog)
- [Security](#security)
- [Development](#development)
- [Roadmap](#roadmap)

---

## Features

### Shopping Experience

- Product catalog with audience-based filtering.
- Individual product detail pages.
- Shopping bag with persistent server-side storage.
- Wishlist with persistent storage.
- Guest shopping support.
- Cash on Delivery (COD) checkout.
- Server-side price and order-total validation.

### Customer Accounts

- Google sign-in through Supabase Auth.
- Customer order history.
- Order fulfillment progress tracking.
- Guest order tracking using order number and phone number.

### Security & Backend

- Supabase PostgreSQL database.
- Row Level Security (RLS).
- Server-side service-role operations.
- HTTP-only guest session cookies.
- Zod-based checkout validation.
- Server-side order total calculation.

---

## Project Status

The following table distinguishes implemented functionality from planned development.

| Feature                     | Status                                         |
| --------------------------- | ---------------------------------------------- |
| Product catalog             | Implemented                                    |
| Product detail pages        | Implemented                                    |
| Shopping bag                | Implemented                                    |
| Wishlist                    | Implemented                                    |
| COD checkout                | Implemented                                    |
| Customer authentication     | Supabase Google OAuth; provider setup required |
| Customer order history      | Implemented                                    |
| Guest order tracking        | Implemented                                    |
| Inventory management        | Planned                                        |
| Order status history        | Planned                                        |
| Email notifications         | Planned                                        |
| Payment gateway integration | Planned                                        |
| Invoice generation          | Planned                                        |

**Current catalog limitation:** Products are stored in `src/data/products.ts`. All seeded products currently belong to the `Mens` audience. `Womens` and `Kids` filters return empty results.

---

## Technology Stack

| Technology     | Purpose                                |
| -------------- | -------------------------------------- |
| TanStack Start | Full-stack React framework             |
| React          | UI development                         |
| TypeScript     | Type safety                            |
| Tailwind CSS   | Styling                                |
| Supabase       | PostgreSQL database and authentication |
| Drizzle ORM    | Database migrations                    |
| Zod            | Input validation                       |
| Vite           | Development and build tooling          |

---

## Architecture

### Application Structure

The project uses TanStack Start with server functions for backend operations.

```text
src/
├── data/
│   └── products.ts
│
├── integrations/
│   ├── auth/
│   └── supabase/
│
├── lib/
│   ├── shopping.server.ts
│   └── orders.functions.ts
│
├── routes/
│   ├── api/
│   ├── account.tsx
│   └── ...
│
└── ...

drizzle/
└── migrations/
```

### Database Tables

| Table               | Responsibility                        |
| ------------------- | ------------------------------------- |
| `orders`            | Customer orders                       |
| `order_items`       | Products associated with orders       |
| `shopping_sessions` | Shopping bag and wishlist persistence |

**Database note:** `drizzle/schema.ts` is currently blank. The SQL migration files are the existing source of database structure. Keep the Drizzle schema synchronized before relying on Drizzle Kit schema operations.

---

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- Git
- A Supabase account

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project:

```bash
cd noksha
```

Install dependencies:

```bash
npm install
```

Configure environment variables using the instructions below.

Start the development server:

```bash
npm run dev
```

Open the local development URL provided by Vite.

---

## Environment Configuration

Create a local environment file:

```bash
.env.local
```

Add the following variables:

```env
# Supabase - Server
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Supabase - Client
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=

# Optional - Drizzle migrations
LOVABLE_DB_MIGRATION_URL=
```

### Important Security Rules

- Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.
- Never prefix private server secrets with `VITE_`.
- Never commit `.env` or `.env.local`.
- Keep production environment variables in your hosting provider's secure environment settings.
- Server-side Auth can use the public URL/key from the `VITE_` variables. The service-role key is required for trusted server-side order and shopping persistence.

---

## Supabase Setup

### 1. Create a Supabase Project

Visit [Supabase](https://supabase.com/) and create a new project.

Copy your project URL and publishable key into your environment file. The repository's Supabase project reference is in `supabase/config.toml`.

### 2. Apply Database Migrations

The SQL migrations are located in:

```text
drizzle/migrations/
```

Run the migration files in order using the Supabase SQL Editor. The latest migration, `0005_remove_owner_order_management.sql`, removes the old owner-only order-management policies and role table. The earlier owner migrations are retained only as migration history.

These migrations create the customer order and shopping tables and their RLS policies. Apply them in order, including the latest cleanup migration.

### 3. Configure Google Sign-In

In Supabase Dashboard → Authentication → Providers, enable Google and enter the OAuth Client ID and Client Secret from Google Cloud. Create a Web application OAuth client and add your website origin (for local development, `http://localhost:3000`) as an authorized JavaScript origin.

Add the Supabase callback URI shown on the Google provider page to Google Cloud's authorized redirect URIs. Add your app return URL (for example, `http://localhost:<dev-port>/account` and your production `/account` URL) to Supabase Authentication → URL Configuration → Redirect URLs.

Google sign-in is implemented in the customer account page, but will not work until the Google provider is enabled with valid credentials.

### 4. Generate Supabase Types

Install and configure the Supabase CLI if needed.

Generate TypeScript database types:

```bash
supabase gen types typescript --project-id <project-id> > src/integrations/supabase/types.ts
```

Keep generated types synchronized with your database migrations.

---

## Product Catalog

### Current Implementation

Products are currently stored in:

```text
src/data/products.ts
```

To add a product, create a new `Product` entry with the required fields:

- `id`
- `slug`
- `name`
- `audience`
- `category`
- `price`
- `image`
- `details`
- `sizes`
- `colors`

Optional fields:

- `compareAt`
- `badge`

**Pricing:** Product prices use integer values in Bangladeshi Taka (৳).

## Security

Security is an important part of the NOKSHA architecture.

### Current Security Considerations

| Area                  | Current Risk / Consideration                            |
| --------------------- | ------------------------------------------------------- |
| Environment variables | `.env` must be excluded from Git                        |
| Service-role key      | Must remain server-side only                            |
| Guest tracking        | Order number + phone is a weak authentication mechanism |
| Guest cookies         | HTTP-only, but unsigned                                 |
| Database access       | Maintain strict RLS and service-role boundaries         |
| Drizzle schema        | Currently out of sync with migrations                   |
| Auth tokens           | Supabase Auth provider and redirect settings need setup |
| Security headers      | CSP and other security headers are not configured       |

### Recommended Improvements

- Add rate limiting to checkout and guest order tracking.
- Introduce signed guest tracking tokens.
- Restrict guest tracking responses to non-sensitive order information.
- Add comprehensive audit logging.
- Configure Content Security Policy (CSP).
- Add appropriate security headers.
- Review Supabase RLS policies regularly.
- Rotate any credentials that may have been exposed.

**Important:** Never pass the Supabase service-role client into ordinary authenticated user queries. It bypasses RLS.

---

## Development

### Run Development Server

```bash
npm run dev
```

### Run Tests

```bash
npm test
```

### Run Linter

```bash
npm run lint
```

---

## Roadmap

The following improvements are planned for future releases.

- [ ] Dynamic product management.
- [ ] Product image uploads.
- [ ] Inventory and stock management.
- [ ] Order status history.
- [ ] Email order confirmations.
- [ ] Shipping notifications.
- [ ] bKash payment integration.
- [ ] Nagad payment integration.
- [ ] Invoice and receipt generation.
- [ ] Guest tracking rate limiting.
- [ ] Enhanced authentication security.

---

## Built With

<p align="center">
  TanStack Start · React · TypeScript · Tailwind CSS · Supabase · PostgreSQL · Drizzle ORM
</p>

---

<p align="center">
  <strong>NOKSHA</strong>
  <br />
  Wear Your Identity. Define Your Style.
  <br /><br />
  Made for the next generation.
</p>
