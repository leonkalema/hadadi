# Squad Chemistry Scorer

> Data-driven player compatibility analysis for Fantasy Football enthusiasts

[![PR Gates](https://github.com/leonkalema/squad-chemistry-scorer/workflows/PR%20Gates/badge.svg)](https://github.com/leonkalema/squad-chemistry-scorer/actions)
[![codecov](https://codecov.io/gh/leonkalema/squad-chemistry-scorer/branch/main/graph/badge.svg)](https://codecov.io/gh/leonkalema/squad-chemistry-scorer)

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Run development server
npm run dev
```

Visit `http://localhost:5173` to see the app.

## Features

- **Player Search**: Autocomplete search across UEFA/FIFA databases
- **Chemistry Algorithm**: Score squad compatibility (0-100) based on:
  - Historical co-play performance
  - Positional fit and formation synergy
  - Club and nationality bonuses
- **Squad Builder**: Visual interface to construct 11-player squads
- **Performance Optimized**: LCP <2.5s, CLS <0.1, edge-cached API responses

## Tech Stack

- **Frontend**: SvelteKit 2.x + TypeScript 5.x
- **Styling**: TailwindCSS 4.x
- **Database**: PostgreSQL 16 (Supabase)
- **Cache**: Redis (Upstash)
- **Hosting**: Vercel
- **CI/CD**: GitHub Actions

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate coverage report |
| `npm run lint` | Lint code |
| `npm run format` | Format code with Prettier |
| `npm run check` | Run Svelte type-check |

## Project Structure

```
squad-chemistry-scorer/
├── docs/
│   ├── PRD.md                    # Product requirements
│   ├── ASSUMPTIONS.md            # Documented assumptions
│   └── ADR-*.md                  # Architecture decision records
├── src/
│   ├── routes/                   # SvelteKit file-based routing
│   │   ├── api/                  # API endpoints
│   │   │   └── players/sample/   # Sample player data
│   │   └── +page.svelte          # Homepage
│   ├── lib/                      # Reusable components & utilities
│   └── types/                    # TypeScript type definitions
├── .github/
│   └── workflows/                # CI/CD pipelines
└── tests/                        # Test files (*.test.ts)
```

## Development Workflow

1. **Create branch**: `git checkout -b feature/your-feature`
2. **Make changes**: Follow TypeScript strict mode + ESLint rules
3. **Write tests**: Maintain >80% coverage
4. **Run checks**: `npm run lint && npm run check && npm test`
5. **Commit**: Use conventional commits (e.g., `feat:`, `fix:`)
6. **Push & PR**: All 7 PR gates must pass before merge

## PR Gates

All pull requests must pass:
1. ✅ **Security**: Trivy scan + secret detection
2. ✅ **Tests**: >80% coverage, all passing
3. ✅ **Performance**: LCP <2.5s, build <5MB
4. ✅ **Accessibility**: Lighthouse a11y score >95
5. ✅ **SEO**: Meta tags, structured data, CWV budgets
6. ✅ **Build**: Compiles cleanly, no lint/type errors
7. ✅ **Docs**: README/ADR/CHANGELOG updated

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed guidelines.

## Environment Variables

Required variables (see `.env.example`):

| Variable | Description |
|----------|-------------|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server-side) |
| `REDIS_URL` | Redis connection string |
| `PUBLIC_APP_URL` | App base URL |

## Documentation

- [Product Requirements](./docs/PRD.md)
- [Assumptions & Risks](./docs/ASSUMPTIONS.md)
- [Architecture Decisions](./docs/ADR-000-architecture-skeleton.md)
- [Contributing Guide](./CONTRIBUTING.md)

## License

Private - All Rights Reserved

---

**Status**: MVP in development (Week 1)  
**Last Updated**: 2026-03-13
