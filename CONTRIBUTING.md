# Contributing to solar-icons-rn

Thank you for your interest in contributing to solar-icons-rn! We welcome contributions from the community.

## 🎯 How Can You Contribute?

There are many ways to contribute to this project:

- 🐛 **Report Bugs**: Found a bug? Let us know by opening an issue
- ✨ **Suggest Features**: Have ideas for improvements? We'd love to hear them
- 📖 **Improve Documentation**: Help make our docs clearer and more comprehensive
- 🎨 **Add Icons**: Propose new icons or icon categories
- 💻 **Submit Code**: Fix bugs or implement new features

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Yarn or npm
- Git

### Setting Up Your Development Environment

1. **Fork the repository**

   Click the "Fork" button at the top right of the repository page.

2. **Clone your fork**

   ```bash
   git clone https://github.com/YOUR_USERNAME/solar-icons-rn.git
   cd solar-icons-rn
   ```

3. **Add upstream remote**

   ```bash
   git remote add upstream https://github.com/EbenJesusSaves/solar-icons-rn.git
   ```

4. **Install dependencies**

   ```bash
   yarn install
   ```

## 📝 Contribution Workflow

### 1. Create a Branch

Always create a new branch for your work:

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

Branch naming conventions:
- `feature/` - for new features
- `fix/` - for bug fixes
- `docs/` - for documentation updates
- `refactor/` - for code refactoring

### 2. Make Your Changes

- Write clear, concise code
- Follow the existing code style
- Add comments where necessary
- Ensure TypeScript types are properly defined

### 3. Test Your Changes

Before submitting, test your changes:

```bash
# Link the package locally for testing
yarn link

# In your test project
yarn link solar-icons-rn

# Test the icons in a real React Native app
```

### 4. Commit Your Changes

Write clear commit messages following this format:

```bash
git add .
git commit -m "feat: add new icon category"
# or
git commit -m "fix: resolve icon rendering issue in Android"
# or
git commit -m "docs: update installation instructions"
```

Commit message prefixes:
- `feat:` - new feature
- `fix:` - bug fix
- `docs:` - documentation changes
- `style:` - code style changes (formatting, etc.)
- `refactor:` - code refactoring
- `test:` - adding or updating tests
- `chore:` - maintenance tasks

### 5. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 6. Create a Pull Request

1. Go to the [original repository](https://github.com/EbenJesusSaves/solar-icons-rn)
2. Click "New Pull Request"
3. Select your fork and branch
4. Fill in the PR template with:
   - Clear description of changes
   - Related issue numbers (if applicable)
   - Screenshots (for visual changes)
   - Testing steps

## 📋 Pull Request Guidelines

### Before Submitting

- [ ] Code follows the project's style guidelines
- [ ] Changes have been tested on both iOS and Android
- [ ] TypeScript types are properly defined
- [ ] Documentation has been updated (if needed)
- [ ] Commit messages follow the convention
- [ ] No console.log or debugging code left in

### PR Description Template

```markdown
## Description
Brief description of what this PR does

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Related Issues
Closes #issue_number

## Testing
- Tested on iOS: Yes/No
- Tested on Android: Yes/No
- Tested on Expo: Yes/No

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have tested my changes
- [ ] I have updated the documentation
```

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Description**: Clear description of the bug
2. **Steps to Reproduce**:
   ```
   1. Import icon X
   2. Render with props Y
   3. See error
   ```
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Environment**:
   - Package version
   - React Native version
   - Platform (iOS/Android)
   - Device/Emulator
6. **Screenshots**: If applicable
7. **Code Sample**: Minimal reproducible example

## 💡 Feature Requests

For feature requests, please provide:

1. **Problem Statement**: What problem does this solve?
2. **Proposed Solution**: Your suggested implementation
3. **Alternatives**: Other solutions you've considered
4. **Additional Context**: Any other relevant information

## 🎨 Adding New Icons

If you want to contribute new icons:

1. Ensure icons follow the Solar icon design system
2. Icons must be available in all 6 styles (Bold, Bold Duotone, Broken, Line Duotone, Linear, Outline)
3. Use proper TypeScript definitions
4. Add icons to the appropriate category
5. Update the index files
6. Update documentation

## 📚 Documentation

Help improve our documentation:

- Fix typos or unclear explanations
- Add examples
- Improve code samples
- Translate documentation
- Add troubleshooting guides

## 🔄 Keeping Your Fork Updated

Regularly sync your fork with the upstream repository:

```bash
# Fetch upstream changes
git fetch upstream

# Switch to main branch
git checkout main

# Merge upstream changes
git merge upstream/main

# Push to your fork
git push origin main
```

## 🤝 Code of Conduct

### Our Standards

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy towards others

### Unacceptable Behavior

- Harassment or discriminatory language
- Trolling or insulting comments
- Personal or political attacks
- Publishing others' private information

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## ❓ Questions?

If you have questions:

1. Check existing issues and discussions
2. Open a new issue with the "question" label
3. Reach out to the maintainers

## 🙏 Recognition

All contributors will be recognized in our README. Thank you for making solar-icons-rn better!

---

**Happy Contributing! 🎉**
