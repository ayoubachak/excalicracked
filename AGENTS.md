# Guidelines

- Use `ayoub/<short-topic>` for all new work branches.
- Write commit subjects, PR descriptions, and other public change summaries in plain, direct language. Use short, sentence-case or lowercase subjects without type prefixes. State what changed in the maintainer's voice and keep the details about the code.
- For new DOM/browser API usage, use `app.ownerDocument` and `app.ownerWindow` instead of globals; without `app`, derive them from the mounted node's `ownerDocument` and its `defaultView`.
- When overriding properties of an existing type, prefer `Merge<Base, Overrides>` from `@excalidraw/common/utility-types` over `Omit<Base, keyof Overrides> & Overrides`.

# Code quality

- Keep changes small. Use existing code before adding a dependency or abstraction. Give each module one responsibility and split it when callers need to change it for unrelated reasons.
- Put codebase service rules and the contracts they use in `codebase-service/core/`. Keep processes, files, network requests, and vendor SDKs in service adapters. Connect the adapters at startup. The drawing app talks to the service through its API.
- Keep adapter contracts small and defined by what the caller needs. A new adapter should fit without edits to the drawing UI or the shared workflow. Validate data returned by a tool or model before it reaches the editor.
- Run `yarn test:all` before handing off work for publication. Report what passed and what still needs checking. Keep the checks in place when fixing failures.

# Test requirements

- Every behavior change needs automated coverage in the same change. For a bug, add a regression test that can reproduce it before the fix.
- Add or update a Playwright end-to-end test for every new or changed user workflow. Exercise the running app through the browser and assert the result a user gets.
- Cover changed logic with unit tests and changed boundaries with integration tests. Exercise the real components that meet at the boundary, using fixtures for external services.
- Keep the default suite repeatable and safe to run locally and in CI. Use synthetic data and local fixtures. Avoid live accounts, model calls, and fixed delays.

# Public repository privacy

This repository is public. Treat every pushed branch, tag, commit, pull request, issue, release, workflow log, and artifact as public immediately.

- Never copy, quote, paraphrase, summarize, or refer to private conversation content in repository files, commit messages, pull requests, issues, release notes, code comments, tests, screenshots, logs, or artifacts.
- Never publish user-specific personal details, preferences, plans, prompts, assistant notes, local paths, credentials, or private environment/configuration values. Product behavior may be implemented from a request, but public descriptions must stay generic and technical.
- Keep conversations, prompts, private notes, and assistant state outside the checkout. Leave out any content whose public status is uncertain.
- Before committing, inspect the staged diff and commit message. Before pushing, inspect every outgoing commit and the destination branch; feature branches on this public repository are public too.
- Coding agents prepare local changes for review. The maintainer publishes reviewed refs and GitHub content. Do not use another client or API to bypass this boundary.
- Keep the publication and secret scanning hooks active. Investigate findings locally without copying the matched text into reports.
- Keep public commit messages limited to concise technical summaries. Do not include the user's request, rationale, personal circumstances, or chat-derived phrasing.

Automated checks flag known patterns. Follow [PUBLICATION_POLICY.md](PUBLICATION_POLICY.md) for setup and review.

# Crowdin (translations)

Crowdin is the source of truth for `packages/excalidraw/locales/*.json` (except `en.json`). The GitHub integration reads `en.json` from `master` (Crowdin branch `master`, hence `-b master` on every CLI command) and pushes translations to `l10n_master`; edits committed straight to locale files are overwritten on its next sync.

Workflow for changing translations:

1. Check out `l10n_master` and pull. Older locale files would be imported as extra translations and can override translators' newer fixes.
2. Edit the locale JSON files; keep `{{placeholders}}` and tags intact.
3. Upload each edited language: `crowdin upload translations -b master -l <lang> --import-eq-suggestions --preserve-hierarchy`.
   - `--preserve-hierarchy` is required: without it the CLI looks for `en.json` at the root of the Crowdin branch and fails ("Source file … does not exist"), even though `--dryrun` passes.
   - `-l` takes one language (repeated flags keep only the last); without it, every language is uploaded.
   - `--import-eq-suggestions` keeps translations identical to the English source (key names like `Ctrl`, `Tab`, product names); otherwise Crowdin skips them as untranslated.
   - Uploads land as unapproved suggestions. A string with an approved translation keeps exporting the approved one, so changing an approved translation also needs an approval (Crowdin editor, or the API: add the translation, then `POST /approvals`).
4. Sync back: `crowdin download -b master` in the same checkout. The output matches the integration's files byte for byte, so its next sync finds nothing to push.
5. Check `git diff`: the edited files should match your edits exactly (a mismatch means Crowdin still exports another translation). Commit and push to `l10n_master`; CI recomputes `percentages.json`.
