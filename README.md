# ExcaliCracked

**ExcaliCracked** is a personal, open source fork of [Excalidraw](https://github.com/excalidraw/excalidraw), the hand-drawn virtual whiteboard. It starts with Excalidraw's editor and app; this fork is a place to experiment with AI features and make the everyday drawing workflow fit casual use.

> ExcaliCracked is an independent project and is not affiliated with or endorsed by Excalidraw. Excalidraw's name, logo, and project remain the property of their respective owners.

## Get started

Requirements: [Node.js 18 or newer](https://nodejs.org/) and [Yarn Classic 1.22.22](https://classic.yarnpkg.com/).

```bash
yarn install
yarn start
```

The development app opens at `http://localhost:3000`. See [CONTRIBUTING.md](CONTRIBUTING.md) for development and maintenance notes.

## Connected services

By default, some inherited features still use Excalidraw-hosted endpoints for share links, public libraries, live collaboration, and AI. Review the `VITE_APP_*` service URLs in [.env.production](.env.production) before deploying your own public instance, and replace them with services you operate or intend to use. Usage tracking is disabled in this fork.

## Upstream

This repository keeps the complete Excalidraw Git history. The `upstream` remote points to the original project; `main` is the working branch for ExcaliCracked.

To bring in future upstream changes:

```bash
git fetch upstream
git merge upstream/master
```

Review the merge and resolve any conflicts before continuing work. Keep the original copyright notices and license with the code. Upstream changes are licensed under MIT; see [LICENSE](LICENSE).

## License and attribution

ExcaliCracked is distributed under the MIT License. It builds on [Excalidraw](https://github.com/excalidraw/excalidraw), copyright © 2020 Excalidraw. The upstream license and copyright notice are preserved in [LICENSE](LICENSE); third-party components may carry their own notices and licenses.
