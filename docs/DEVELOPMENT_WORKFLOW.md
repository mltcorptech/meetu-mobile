# MeetU development and documentation workflow

This repository follows the user's confirmed one-item-at-a-time workflow. The product/UI authority is [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md); the current implementation and gaps are in [ARCHITECTURE.md](ARCHITECTURE.md).

## Before any feature, update, or fix

1. Inspect the relevant implementation and its direct callers/state owners.
2. Write a concise scope proposal in chat: the behavior being changed, the files/systems likely affected, what is explicitly out of scope, and any unresolved decision.
3. Wait for the user's explicit confirmation before editing code or documentation for that work item. Do not combine several features under one confirmation.
4. If a requirement conflicts with an approved product decision, or is not finalized, surface the conflict and ask for direction instead of silently choosing.

## For each confirmed item

1. Implement only the confirmed item; preserve unrelated work.
2. Update documentation in the same work item when the confirmed change affects product decisions, architecture, implementation status, testing instructions, or the build journey.
3. Validate the affected behavior with the narrowest relevant check first. Run `pnpm typecheck` when TypeScript or application structure changes. For UI changes, verify the affected route at the mobile-first viewport and distinguish browser evidence from native-only behavior.
4. Record the completed step in `BUILD_JOURNEY.md`: approved scope, result/current status, touched areas, validation performed and outcomes, and any unresolved limitation. Do not claim unrun checks or treat placeholders as production behavior.
5. Review `git diff` and status; stage only files for this confirmed item. Commit and push to the working feature branch—not `main`—after validation. Include the actual commit/PR reference in the completion summary when available.
6. Summarize what changed, validation, commit/PR, and remaining caveats. Then stop and wait for the user to confirm the next item. Do not begin another feature in the same turn.

## Documentation expectations

Keep docs factual and mark statements as one of:

- **Approved** — explicitly approved in the product decisions source.
- **Current implementation** — verified behavior in the repository today.
- **Proposed / open** — not yet approved or fully specified.

Update links and status tables when documents move. The approved product source should be copied faithfully; do not rewrite proposals as settled decisions. Use `BUILD_JOURNEY.md` as the concise chronological record of confirmed work; Git history remains the authoritative record of exact file diffs and commit IDs.

## Checks available today

- `pnpm typecheck`
- `pnpm test` (Node built-in unit tests)
- `pnpm dev` (Expo web preview)
- `pnpm ios`, `pnpm android`, `pnpm web`, `pnpm start` (Expo commands; platform environment may be required)

There is no configured unit-test, end-to-end-test, or lint script at the time of this document. If one is added, update the README and architecture/testing notes before relying on it.
