# Contributing Guide

## Code Style

### TypeScript
- **Strict mode**: All compiler strict flags enabled
- **Type safety**: No `any` types allowed
- **JSDoc**: Required for public APIs
- **Naming**:
  - PascalCase for classes/interfaces
  - camelCase for variables/functions
  - kebab-case for files/directories
  - UPPERCASE for constants

### Functions
- Keep functions <20 lines
- Single responsibility principle
- Early returns over deep nesting
- Use arrow functions for <3 line utility functions
- Named functions for complex logic

### File Structure
- One export per file
- Max 400 lines per file
- Imports at the top (never mid-file)
- Use RO-RO pattern for multi-parameter functions

### Example
```typescript
// Good: RO-RO pattern with strict types
interface CreatePlayerParams {
	readonly name: string;
	readonly position: Position;
	readonly club: string;
}

interface CreatePlayerResult {
	readonly success: boolean;
	readonly playerId?: number;
	readonly error?: string;
}

export function createPlayer(params: CreatePlayerParams): CreatePlayerResult {
	// Implementation
	return { success: true, playerId: 123 };
}
```

## Testing Requirements

### Coverage Thresholds
- **Lines**: 80%
- **Functions**: 80%
- **Branches**: 80%
- **Statements**: 80%

### Test Structure
```typescript
import { describe, it, expect } from 'vitest';

describe('ComponentName or functionName', () => {
	it('describes expected behavior', () => {
		// Arrange
		const input = setupTestData();
		
		// Act
		const result = functionUnderTest(input);
		
		// Assert
		expect(result).toBe(expectedValue);
	});
});
```

### What to Test
- **Unit**: Individual functions, pure logic
- **Integration**: API endpoints, database queries
- **E2E**: Critical user flows (optional for MVP)

## Commit Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code formatting (no logic change)
- `refactor`: Code restructure (no behavior change)
- `test`: Adding/updating tests
- `chore`: Build process, dependencies

**Example**:
```
feat(api): add chemistry score endpoint

Implements GET /api/chemistry endpoint that accepts
array of player IDs and returns compatibility score.

Closes #12
```

## Pull Request Process

1. **Create feature branch**: `feature/short-description`
2. **Make atomic commits**: One logical change per commit
3. **Write tests first**: TDD encouraged
4. **Run all checks locally**:
   ```bash
   npm run lint
   npm run format
   npm run type-check
   npm run check
   npm test
   npm run build
   ```
5. **Fill PR template**: All checkboxes must be completed
6. **Wait for CI**: All 7 PR gates must pass
7. **Request review**: Assign at least one reviewer
8. **Address feedback**: Push fixup commits, then squash
9. **Merge**: Squash and merge to keep history clean

## PR Gate Details

### 1. Security
- No hardcoded secrets (use env vars)
- Trivy scan passes (no critical/high vulnerabilities)
- TruffleHog detects no leaked credentials
- Input validation on all user-facing endpoints

### 2. Tests & Coverage
- All tests pass
- Coverage >80% on all metrics
- No test.skip() or test.only() in final code

### 3. Performance
- Build size <5MB
- LCP <2.5s (Lighthouse CI)
- CLS <0.1
- TBT <200ms

### 4. Accessibility
- Keyboard navigation functional
- ARIA labels on interactive elements
- Color contrast meets WCAG AA (4.5:1)
- Focus indicators visible

### 5. SEO/Schema
- Unique `<title>` and `<meta name="description">`
- Open Graph tags for social sharing
- JSON-LD structured data (if applicable)
- Sitemap updated (if new route)

### 6. Build & Lint & Types
- `npm run build` succeeds
- `npm run lint` passes
- `npm run type-check` passes
- `npm run check` (svelte-check) passes

### 7. Documentation
- README updated if public API changed
- ADR created if architectural decision made
- CHANGELOG.md entry added
- Complex code has explanatory comments

## Architecture Decisions

Major changes require an ADR (Architecture Decision Record):

```markdown
# ADR-NNN: Decision Title

**Status**: Proposed | Accepted | Deprecated  
**Date**: YYYY-MM-DD

## Context
What is the issue we're facing?

## Decision
What did we decide?

## Consequences
Positive and negative outcomes.

## Alternatives Considered
What else did we evaluate?
```

Save as `docs/ADR-NNN-short-title.md` and link from README.

## Debugging Tips

### SvelteKit
- Use `console.log` in server-side code (appears in terminal)
- Use browser DevTools for client-side debugging
- Check `.svelte-kit/generated` for type definitions

### Tests
- Run single test: `npm test -- -t "test name"`
- Debug mode: Add `debugger;` statement and run with `--inspect-brk`
- Coverage report: `npm run test:coverage` → open `coverage/index.html`

## Getting Help

- **Questions**: Open a GitHub Discussion
- **Bugs**: File an issue with reproduction steps
- **Features**: Propose in issue before implementing

---

**Remember**: Quality over speed. All gates exist to maintain production stability.
