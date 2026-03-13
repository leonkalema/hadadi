# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial SvelteKit project scaffold
- TypeScript strict mode configuration
- ESLint + Prettier setup
- TailwindCSS integration
- Vitest testing framework with coverage thresholds
- GitHub Actions PR gates workflow (security, tests, build, a11y, performance)
- Sample player API endpoint (`/api/players/sample`)
- Homepage with player list display
- Type definitions for Player, Squad, ChemistryScore
- PRD v0.1, ASSUMPTIONS.md, ADR-000
- README with quick start guide
- CONTRIBUTING.md with code style guidelines
- PR template enforcing 7-gate checklist
- Lighthouse CI configuration
- CODEOWNERS file

### Security
- Trivy vulnerability scanning
- TruffleHog secret detection
- `.env.example` template with no secrets

## [0.1.0] - 2026-03-13

### Added
- Project initialization

[unreleased]: https://github.com/leonkalema/squad-chemistry-scorer/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/leonkalema/squad-chemistry-scorer/releases/tag/v0.1.0
