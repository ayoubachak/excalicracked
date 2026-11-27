# Contributing to ExcaliCracked

ExcaliCracked is a personal fork maintained for experimentation and everyday use. Small fixes, ideas, and focused pull requests are welcome.

## Development

1. Install Node.js 18 or newer and Yarn Classic 1.22.22.
2. Run `yarn install` at the repository root.
3. Run `yarn start` to launch the app locally.
4. Before opening a pull request, run the relevant check for your change. The repository also provides `yarn test:all` for the full upstream check suite.

Please describe what changed and how you checked it. Keep pull requests focused and preserve Excalidraw's existing license and attribution notices.

## Keeping up with Excalidraw

The `upstream` remote tracks `https://github.com/excalidraw/excalidraw.git`. To update your local branch:

```bash
git fetch upstream
git merge upstream/master
```

Review conflicts carefully, especially in files customized by ExcaliCracked. Keep local features and customizations on `main`; don't push fork-specific changes to the `upstream` remote.

For issues specific to Excalidraw itself, see the [upstream project](https://github.com/excalidraw/excalidraw). Please report ExcaliCracked-specific issues to the repository where this fork is hosted.
