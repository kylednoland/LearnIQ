# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it responsibly:

1. **Do NOT** open a public GitHub issue for security vulnerabilities.
2. Email the maintainer or use GitHub's private vulnerability reporting feature.
3. Include a description of the vulnerability, steps to reproduce, and any potential impact.

We will acknowledge your report within 48 hours and work to address the issue promptly.

## No Secrets Checklist

This is a **public repository**. The following safeguards are in place:

- [ ] **No API keys or tokens** are committed to this repository.
- [ ] **No `.env` files with secrets** are committed (`.env` and `.env*.local` are in `.gitignore`).
- [ ] **No internal or private URLs** are referenced in the codebase.
- [ ] **No real customer or user data** is included anywhere in the repository.
- [ ] **The `data/` directory** (local JSON storage) is gitignored — only `.gitkeep` is committed.
- [ ] **No hardcoded credentials** exist in any source file.
- [ ] **No private certificates or PEM files** are committed (`*.pem` is in `.gitignore`).

## External APIs

This project uses the **Microsoft Learn Catalog API** (`https://learn.microsoft.com/api/catalog/`), which is:
- Publicly available
- Requires **no authentication or API key**
- Free to use under Microsoft's [API Terms of Use](https://learn.microsoft.com/en-us/legal/api-terms-of-use)

## Data Storage

All user data (profiles, skills) is stored locally in JSON files under the `data/` directory. This data:
- Never leaves the local machine
- Is not committed to version control
- Contains no real customer information (demo/development use only)

## Best Practices for Contributors

1. **Never commit secrets** — use environment variables and `.env.local` (gitignored).
2. **Review diffs before committing** — ensure no sensitive data is included.
3. **Use `git-secrets` or similar tools** to prevent accidental secret commits.
4. **Keep dependencies updated** — run `npm audit` regularly.
