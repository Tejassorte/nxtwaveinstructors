# Contributing to NxtWave Instructor Operations

Thank you for considering contributing to the NxtWave Instructor Operations project! We welcome contributions from the community.

## Code of Conduct

Be respectful and professional in all interactions.

## How to Contribute

### Reporting Bugs

1. Check if bug already exists in [Issues](https://github.com/yourusername/nxtwave-instructor-ops/issues)
2. Create new issue with title: `[BUG] Brief description`
3. Include:
   - Clear description of the bug
   - Steps to reproduce
   - Expected vs actual behavior
   - Browser/OS information
   - Screenshots if applicable

### Suggesting Features

1. Check [Issues](https://github.com/yourusername/nxtwave-instructor-ops/issues) for existing requests
2. Create new issue with title: `[FEATURE] Brief description`
3. Explain:
   - Use case and benefit
   - Proposed solution
   - Alternative approaches considered

### Submitting Changes

1. **Fork the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/nxtwave-instructor-ops.git
   cd nxtwave-instructor-ops
   \`\`\`

2. **Create feature branch**
   \`\`\`bash
   git checkout -b feature/your-feature-name
   \`\`\`

3. **Make your changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update tests if applicable

4. **Commit changes**
   \`\`\`bash
   git commit -m "[feat] Description of changes"
   \`\`\`

5. **Push to your fork**
   \`\`\`bash
   git push origin feature/your-feature-name
   \`\`\`

6. **Create Pull Request**
   - Provide clear title and description
   - Link related issues
   - Explain changes and testing done

## Code Style Guidelines

### TypeScript
- Use explicit type annotations
- Avoid `any` types
- Use interfaces for objects

### React Components
- Use functional components with hooks
- Keep components focused and single-responsibility
- Use descriptive names for props and state

### Styling
- Use Tailwind CSS utility classes
- Follow existing design tokens
- Ensure mobile responsiveness

### Comments
- Comment why, not what
- Keep comments up-to-date with code
- Remove debug comments before committing

## Git Workflow

1. Keep your main branch in sync
2. Create descriptive branch names: `feature/add-export`, `fix/login-bug`
3. Make atomic commits (one logical change per commit)
4. Write clear commit messages
5. Keep commits focused and related

## Testing

- Test your changes thoroughly
- Verify in multiple browsers if UI changes
- Test mobile responsiveness
- Clear localStorage and test fresh login

## Pull Request Process

1. Update README if needed
2. Add tests for new features (future)
3. Ensure no console errors or warnings
4. Request review from maintainers
5. Address feedback promptly
6. Keep PR focused on single feature/fix

## Branch Naming Convention

- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation changes
- `refactor/description` - Code refactoring
- `test/description` - Test additions

## Commit Message Format

\`\`\`
[Type] Brief description (50 chars or less)

Detailed explanation if needed, wrapped at 72 characters.

- Point 1
- Point 2

Closes #123
\`\`\`

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

## Questions?

Create an issue with label `question` or contact maintainers directly.

Thank you for contributing!
