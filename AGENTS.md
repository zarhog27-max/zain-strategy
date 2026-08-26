# Project Guide

## Overview

This is an Arabic, right-to-left marketing plan experience for Zain Cars in Bawshar, Muscat. It is a single-page TanStack Start application deployed on Netlify.

## Architecture

- `src/routes/__root.tsx`: HTML shell, Arabic document direction, and SEO metadata.
- `src/routes/index.tsx`: The complete interactive marketing dashboard and its content views.
- `src/styles.css`: Global design tokens, responsive layout, component styles, and motion rules.
- `src/router.tsx`: TanStack Router initialization.
- `public/`: Static public assets.
- `netlify.toml`: Netlify build and publish configuration.

## Conventions

- Use TypeScript and functional React components.
- Keep user-facing copy in Arabic and preserve `dir="rtl"` at the document level.
- Use Lucide icons instead of emoji or text symbols.
- Keep reusable visual values in CSS custom properties.
- Maintain mobile-first responsive behavior and accessible button labels.
- Prefer local component state for page interactions; the site has no persistent data.

## Design Decisions

- The dark charcoal and muted gold palette references automotive luxury without using pure black.
- The desktop view uses a sticky navigation rail; smaller screens use a horizontally scrolling tab bar.
- External image dependencies are intentionally avoided so the presentation remains reliable.
- The WhatsApp destination and Bawshar location are core business details and should not be replaced with placeholders.

## Commands

- `pnpm dev`: Start the local development server.
- `pnpm build`: Create the production build.
