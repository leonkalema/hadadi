# Pull Request

## Description
<!-- Provide a brief description of the changes -->

## Related Issues
<!-- Link to related issues using #issue_number -->

## PR Gates Checklist
Verify all gates pass before requesting review:

### 1. Security ✅
- [ ] No secrets committed
- [ ] No critical/high vulnerabilities (Trivy scan passes)
- [ ] Input validation added where applicable
- [ ] Authentication/authorization updated if needed

### 2. Tests & Coverage ✅
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated (if applicable)
- [ ] Coverage threshold met (>80%)
- [ ] All tests pass locally

### 3. Performance ✅
- [ ] No performance regressions introduced
- [ ] Build size within budget (<5MB)
- [ ] Lighthouse budgets met (LCP <2.5s, CLS <0.1)

### 4. Accessibility ✅
- [ ] Keyboard navigation works
- [ ] ARIA labels added where needed
- [ ] Color contrast meets WCAG AA
- [ ] Screen reader tested (if UI changes)

### 5. SEO/Schema ✅
- [ ] Page titles unique and descriptive
- [ ] Meta descriptions added
- [ ] JSON-LD structured data (if applicable)
- [ ] Core Web Vitals budgets met

### 6. Build & Lint & Types ✅
- [ ] ESLint passes
- [ ] Prettier formatting applied
- [ ] TypeScript type-check passes
- [ ] Svelte-check passes
- [ ] Build completes successfully

### 7. Documentation ✅
- [ ] README updated (if applicable)
- [ ] ADR created/updated for architectural decisions
- [ ] CHANGELOG.md updated
- [ ] Comments added for complex logic

## Testing Instructions
<!-- How should reviewers test this? -->

## Screenshots/Videos
<!-- If UI changes, add visual evidence -->

## Rollback Plan
<!-- How to revert if this causes issues in production? -->
