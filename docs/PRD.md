# Product Requirements Document v0.1
**Squad Chemistry Scorer for Fantasy Football**

## Problem Statement
Fantasy Football players lack data-driven tools to evaluate player compatibility when building squads. While individual player stats are widely available, there's no easy way to assess how well players perform *together* based on historical co-play data.

## Solution
Build a SvelteKit web app that scores squad chemistry by analyzing:
- Historical performance when players play together (goals, assists, clean sheets)
- Playing style compatibility (position, formation fit, tactical roles)
- Team/league synergies (same club, same nationality)

## Target Users
1. **Primary**: Fantasy Premier League (FPL) players optimizing weekly transfers
2. **Secondary**: Daily fantasy sports (DFS) players on platforms like FanDuel, DraftKings
3. **Tertiary**: Casual fans exploring "what if" squad combinations

## Core Features (MVP)
1. **Player Search**: Autocomplete search using UEFA/FIFA public data
2. **Chemistry Score API**: REST endpoint returning compatibility score (0-100) for a given squad
3. **Squad Builder UI**: Drag-and-drop interface to build 11-player squads
4. **Score Breakdown**: Visual explanation of chemistry factors (co-play history, positional fit, synergies)
5. **Export/Share**: Generate shareable link for squad analysis

## Success Metrics
- **Engagement**: Average session duration >3 min
- **Conversion**: 15%+ CTR on affiliate links to fantasy platforms
- **Performance**: LCP <2.5s, CLS <0.1, INP <200ms
- **Retention**: 30%+ users return within 7 days

## Data Sources (Assumptions in ASSUMPTIONS.md)
- UEFA official statistics (public API or scraping TBD)
- FIFA player database (ratings, positions, clubs)
- Fantasy platform APIs (FPL has public API)

## Monetization
- Affiliate deals with FPL, FanDuel, DraftKings (commission on sign-ups)
- Premium features: historical trends, optimal lineup solver (future)

## Technical Constraints
- Must work on mobile (60%+ traffic expected)
- GDPR compliance (EU users)
- Rate limiting to avoid API abuse
- Budget: <$50/month hosting + API costs

## Non-Goals (v0)
- Real-time match data
- Machine learning predictions
- User accounts/authentication (phase 2)
- Native mobile apps

## Timeline
- **Week 1**: MVP with 3 sample squads, chemistry algorithm, basic UI
- **Week 2**: Full player database, SEO optimization, affiliate integration
- **Week 3**: Performance tuning, accessibility audit, beta launch

---
**Last Updated**: 2026-03-13  
**Status**: Draft v0.1
