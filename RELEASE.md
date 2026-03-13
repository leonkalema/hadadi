# Release Guide v0.1.0

## Pre-Deployment Checklist

### 1. Environment Setup
- [ ] Create Vercel account (if not exists)
- [ ] Create Supabase project
- [ ] Create Upstash Redis instance (free tier)
- [ ] Obtain API keys: UEFA/FIFA data sources (TBD)

### 2. Configure Environment Variables

In Vercel dashboard, add:

```bash
# Database
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Cache
REDIS_URL=redis://default:password@region.upstash.io:port

# App
PUBLIC_APP_URL=https://your-domain.vercel.app
```

### 3. Database Schema (Supabase SQL Editor)

```sql
-- Players table
CREATE TABLE players (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  position TEXT NOT NULL CHECK (position IN ('Goalkeeper', 'Defender', 'Midfielder', 'Forward')),
  club TEXT NOT NULL,
  nationality TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Match statistics (for chemistry calculations)
CREATE TABLE match_stats (
  id SERIAL PRIMARY KEY,
  player_id INTEGER REFERENCES players(id),
  match_date DATE NOT NULL,
  teammate_ids INTEGER[] NOT NULL,
  goals INTEGER DEFAULT 0,
  assists INTEGER DEFAULT 0,
  clean_sheet BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_players_position ON players(position);
CREATE INDEX idx_players_club ON players(club);
CREATE INDEX idx_match_stats_player ON match_stats(player_id);
CREATE INDEX idx_match_stats_date ON match_stats(match_date DESC);
```

## Deployment Steps

### Initial Deploy (from local machine)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy (first time - creates project)
vercel --prod

# 4. Set environment variables (or use Vercel dashboard)
vercel env add SUPABASE_URL
vercel env add SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add REDIS_URL
vercel env add PUBLIC_APP_URL

# 5. Redeploy with env vars
vercel --prod
```

### CI/CD Deploy (GitHub Actions - automated)

On push to `main` branch:
1. GitHub Actions runs all PR gates
2. If all pass, Vercel auto-deploys
3. Monitor deployment in Vercel dashboard

**Setup GitHub → Vercel integration:**
1. Go to Vercel dashboard → Settings → Git
2. Connect GitHub repository
3. Configure production branch: `main`
4. Add environment variables in Vercel dashboard

## Verification Checklist

After deployment, verify:

- [ ] Homepage loads: `https://your-domain.vercel.app/`
- [ ] API endpoint works: `https://your-domain.vercel.app/api/players/sample`
- [ ] Returns 5 sample players with correct schema
- [ ] Cache headers present: `Cache-Control: public, max-age=300`
- [ ] Lighthouse score: Performance >90, A11y >95, SEO >95
- [ ] Mobile responsive (test on phone)
- [ ] No console errors in browser DevTools

## Performance Monitoring

**Core Web Vitals budgets:**
- LCP (Largest Contentful Paint): <2.5s
- CLS (Cumulative Layout Shift): <0.1
- INP (Interaction to Next Paint): <200ms

**Monitor with:**
- Vercel Analytics (built-in)
- Google PageSpeed Insights: `https://pagespeed.web.dev/`
- Lighthouse CI (runs on every PR)

## Rollback Plan

### If deployment fails:

```bash
# Rollback to previous deployment
vercel rollback [DEPLOYMENT_URL]
```

### If database migration fails:

```sql
-- Drop tables (WARNING: destructive)
DROP TABLE IF EXISTS match_stats CASCADE;
DROP TABLE IF EXISTS players CASCADE;

-- Re-run migration from step 3
```

### If Redis connection fails:

- Check Upstash dashboard for connection limits
- Verify `REDIS_URL` format: `redis://default:password@host:port`
- Fallback: Disable cache layer (app degrades gracefully)

## Post-Deploy Tasks

1. **Seed database** with real player data (once API integration ready)
2. **Set up monitoring**: Error tracking (Sentry recommended)
3. **Configure domain**: Add custom domain in Vercel dashboard
4. **Enable analytics**: Vercel Analytics + Google Analytics
5. **Apply for affiliate programs**: FPL, FanDuel, DraftKings

## Support & Troubleshooting

**Common issues:**

| Issue | Solution |
|-------|----------|
| Build fails with TypeScript errors | Run `npm run type-check` locally first |
| API returns 500 | Check Vercel logs: `vercel logs [deployment-url]` |
| Slow LCP | Enable Vercel edge caching, optimize images |
| Database timeout | Check Supabase connection pooler settings |

**Logs:**
- **Vercel logs**: `vercel logs --follow`
- **Supabase logs**: Supabase dashboard → Logs
- **Redis metrics**: Upstash dashboard → Metrics

## Security Hardening (Week 2)

- [ ] Enable Vercel WAF (firewall)
- [ ] Set up rate limiting (Vercel Edge Config)
- [ ] Add CORS headers for API routes
- [ ] Implement CSP headers
- [ ] Enable Vercel password protection (pre-launch)

---

**Current Status**: Ready for initial deploy  
**Last Updated**: 2026-03-13  
**Version**: 0.1.0
