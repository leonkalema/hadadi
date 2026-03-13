# ADR-000: Architecture Skeleton

**Status**: Proposed  
**Date**: 2026-03-13  
**Deciders**: Product/Engineering

## Context
Building a Squad Chemistry Scorer for Fantasy Football users. Need to balance:
- Fast time-to-market (3 weeks to beta)
- SEO-friendly for organic traffic
- Low hosting costs (<$50/month)
- Mobile-first UX (60%+ traffic)

## Decision
Adopt a **SvelteKit SSR/SSG hybrid** architecture with edge caching and PostgreSQL backend.

### System Components

```
┌─────────────────────────────────────────────────────────┐
│  CDN/Edge (Vercel)                                      │
│  - Static pages (SSG)                                   │
│  - Cached API responses (stale-while-revalidate)        │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│  SvelteKit App (Node.js)                                │
│  - SSR for dynamic pages (squad builder)                │
│  - API routes (/api/chemistry, /api/players)            │
│  - Form actions for squad submission                    │
└─────────────────────────────────────────────────────────┘
                           ↓
┌──────────────────────┬──────────────────────────────────┐
│  PostgreSQL          │  Redis Cache                     │
│  - Players           │  - Chemistry scores (15min TTL)  │
│  - Matches           │  - Player search (1hr TTL)       │
│  - Stats             │                                  │
└──────────────────────┴──────────────────────────────────┘
```

### Tech Stack
- **Frontend**: SvelteKit 2.x + TypeScript 5.x
- **Styling**: TailwindCSS 4.x (mobile-first)
- **Database**: PostgreSQL 16 (Supabase free tier or Vercel Postgres)
- **Cache**: Redis (Upstash free tier)
- **Hosting**: Vercel (Hobby plan)
- **CI/CD**: GitHub Actions

### Data Flow (Chemistry Score Calculation)
1. User submits 11 players via form action
2. Check Redis cache for pre-computed score
3. If miss: Query PostgreSQL for co-play stats + calculate score
4. Store result in Redis (15min TTL)
5. Return JSON with score + breakdown

## Consequences

### Positive
- **SEO**: SSR/SSG gives us excellent crawlability
- **Performance**: Edge caching + Redis keeps LCP <2s
- **Cost**: Free tiers cover MVP traffic (10k users/month)
- **DX**: SvelteKit has excellent TypeScript support and file-based routing

### Negative
- **Vendor lock-in**: Vercel-specific features (Edge Config, KV)
- **Scaling**: May need paid tiers if traffic >100k/month
- **Complexity**: SSR + caching requires careful invalidation strategy

### Mitigations
- Abstract cache layer behind interface (easy swap to Cloudflare KV)
- Monitor usage weekly; upgrade plan or optimize before hitting limits
- Document cache invalidation rules in ADR-002

## Alternatives Considered

### 1. Pure SPA (Vite + React)
**Rejected**: Poor SEO without SSR; higher LCP due to client-side rendering.

### 2. Next.js
**Rejected**: Larger bundle sizes; React's hydration overhead vs Svelte's compiler approach.

### 3. Static site generator only (Astro)
**Rejected**: No dynamic server-side logic for chemistry calculations.

## Related Decisions
- ADR-001: Database schema design (pending)
- ADR-002: Caching strategy (pending)
- ADR-003: Chemistry algorithm v1 (pending)

---
**Status**: Approved (auto-approved for bootstrap)
