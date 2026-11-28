# Contributing to ExcaliCracked

Small fixes, ideas, and focused pull requests are welcome.

## Development

1. Install Node.js 18 or newer and Yarn Classic 1.22.22.
2. Run `yarn install` at the repository root.
3. Run `yarn start` to launch the app locally.
4. Before opening a pull request, run the relevant check for your change. The repository also provides `yarn test:all` for the full upstream check suite.

Please describe what changed and how you checked it. Keep pull requests focused and preserve Excalidraw's existing license and attribution notices.

## Codebase service

The service owns repository access and runs separately from the drawing app. Keep repository and diagram logic in `codebase-service/core/`. Define small contracts in core and put CLI, MCP, and HTTP integrations in adapters. Select the adapter from local configuration at startup. Resolve API key references on the service side, and require explicit provider selection for requests that leave the machine.

Start with a configured local coding agent when implementing the runner. Run the configured executable with an argument array and scope its access to the connected repositories. Use the same input and output checks when adding model endpoints. Test cancellation, timeouts, malformed output, and offline use without live accounts or models.

GitHub runs **Lint and types** and **Unit tests** on pull requests. Require both checks in the branch ruleset for `main` and any protected release branch.

## Public repository privacy

Read [AGENTS.md](AGENTS.md) before contributing. This repository and every pushed branch are public. Do not include conversation content, prompts, personal details, local logs, or private configuration in code, documentation, commit messages, pull requests, issues, or artifacts. Review the full outgoing diff before publishing; automated secret scanners cannot determine whether otherwise valid text reveals private context.

Follow [PUBLICATION_POLICY.md](PUBLICATION_POLICY.md) to install the local commit and push checks.

## Keeping up with Excalidraw

The `upstream` remote tracks `https://github.com/excalidraw/excalidraw.git`. To update your local branch:

```bash
git fetch upstream
git merge upstream/master
```

Review conflicts carefully, especially in files customized by ExcaliCracked. Keep local features and customizations on `main`; don't push fork-specific changes to the `upstream` remote.

For issues specific to Excalidraw itself, see the [upstream project](https://github.com/excalidraw/excalidraw). Please report ExcaliCracked-specific issues to the repository where this fork is hosted.
