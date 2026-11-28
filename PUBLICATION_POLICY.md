# Public change policy

This repository is public. A push publishes its commits and branch contents immediately, including branches that are not the default branch.

## Keep private context out

- Do not put private conversations, prompts, personal information, local assistant notes, local paths, environment files, private logs, or screenshots containing private context in the repository or its GitHub issues, pull requests, releases, workflow outputs, or artifacts.
- Implement requested product behavior using neutral, technical descriptions. Do not explain a change by quoting or summarizing a private request.
- Keep commit subjects factual and limited to the code change.
- Review the exact outgoing diff, commit messages, branch, and destination before publishing. If the public status of any content is uncertain, leave it out.

## Automated checks

The local hooks check staged paths, added text, and commit messages. Gitleaks detects known credential patterns. GitHub push protection also checks for supported credentials, and the GitHub Actions workflow provides a check after publication.

The maintainer reviews and publishes changes from a terminal. Keep automation credentials read-only for the public repository where the workspace can enforce that separation. Work that requires private context belongs in a local workspace or a separate private environment. Every branch in a public repository is public, including a branch used for staging.

Local hooks can be skipped by other clients or removed from a clone. Automated checks cannot identify arbitrary private context, so review the full patch, all commit messages and author details, ref names, and any text you enter on GitHub. Keep scanner findings local.

## Local setup

Install Gitleaks before committing:

- Windows: `winget install Gitleaks.Gitleaks`
- macOS: `brew install gitleaks`
- Other platforms: install a release binary from [Gitleaks releases](https://github.com/gitleaks/gitleaks/releases)

Then run `yarn install` at the repository root to install the Git hooks. If Gitleaks is outside your shell's PATH, set `excalicracked.gitleaksPath` in your local Git configuration to its executable path.
