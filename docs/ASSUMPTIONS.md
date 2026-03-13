# Assumptions & Open Questions

## Data Availability
**ASSUMPTION**: UEFA and FIFA player data is publicly accessible via official APIs or structured web pages.  
**RISK**: If APIs require commercial licenses, fallback to manual dataset compilation or partner APIs.  
**ACTION**: Research UEFA API docs and FIFA data terms of use in Week 1.

## Chemistry Algorithm
**ASSUMPTION**: Simple heuristic (co-play frequency × performance delta) is sufficient for MVP.  
**FORMULA**: `chemistry_score = (matches_together × 10) + (goal_contribution_boost × 5) + (team_synergy × 3)`  
**VALIDATION**: Test against 10 known successful fantasy squads from 2025 season.

## Fantasy Platform Integration
**ASSUMPTION**: FPL, FanDuel, DraftKings have public affiliate programs accepting new partners.  
**RISK**: Approval may take 2-4 weeks; launch without monetization if needed.  
**ACTION**: Apply to affiliate programs immediately.

## User Demographics
**ASSUMPTION**: 70% UK/EU users, 30% US users based on FPL popularity.  
**IMPLICATION**: GDPR compliance is mandatory; CCPA compliance is nice-to-have for MVP.

## Performance Budgets
**ASSUMPTION**: Vercel free tier can handle 10k monthly users with edge caching.  
**BASELINE**: SvelteKit SSR + Redis cache for player data (30-day TTL).

## Technology Stack Justification
- **SvelteKit**: Fast SSR/SSG, excellent SEO, small bundle sizes
- **TypeScript**: Type safety for complex data models (players, squads, scores)
- **PostgreSQL**: Relational data (players, teams, match stats)
- **Redis**: Cache layer for expensive chemistry calculations
- **TailwindCSS**: Rapid UI development, mobile-first

## Legal & Compliance
**ASSUMPTION**: Aggregating publicly available stats for non-commercial analysis falls under fair use.  
**RISK**: UEFA/FIFA may send cease-and-desist if data scraping is aggressive.  
**MITIGATION**: Respect robots.txt, implement polite rate limiting (1 req/sec), add attribution.

## Open Questions
1. **Q**: Should we support historical seasons or only current season?  
   **A (for now)**: Current season only (2025-26) to minimize data complexity.

2. **Q**: What constitutes "playing together"—same match, same minutes, same starting XI?  
   **A (for now)**: Both players in starting XI or both played >30 minutes.

3. **Q**: How do we handle player transfers mid-season?  
   **A (for now)**: Use current club affiliation; ignore transfer history for MVP.

---
**Last Updated**: 2026-03-13
