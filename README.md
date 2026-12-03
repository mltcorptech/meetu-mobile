# MeetU Mobile

MeetU is a social media app for adults (18+) in South Africa. It is a social platform—not a dating or matching app. This repository contains an Expo / React Native mobile-first prototype built with TypeScript and Expo Router.

> **Product source of truth:** [`docs/PRODUCT_DECISIONS.md`](docs/PRODUCT_DECISIONS.md). It records approved decisions separately from proposals and unresolved questions. The running prototype does not yet conform to every approved decision; see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the current implementation and gaps.

## Current status

The app has Home, Discover, Create, Messages, Settings, Profile, and a shared composer screen. It uses demo fixtures and local UI state; there is no connected backend, authentication, media upload, or real message delivery. The Create tab, current coral/navy theme, Home header arrangement, and post action row are known differences from the approved product direction. These differences are documented, not silently changed by this documentation work.

## Requirements

- Node.js compatible with the installed Expo SDK and React Native versions.
- pnpm `12.3.4` (declared in `package.json` under `packageManager`).
- For native device/simulator use, install the appropriate platform tooling or open the project in Expo Go as supported by your environment.

## Setup and run

```sh
pnpm install
pnpm dev
```

`pnpm dev` starts Expo for web. The app can also be started for a native target with `pnpm ios` or `pnpm android` when the corresponding simulator/device tooling is available. `pnpm start` starts Expo without selecting a platform. `pnpm web` is an explicit web-start alias.

Useful checks:

```sh
pnpm typecheck
```

There is currently no configured unit-test, end-to-end-test, or lint script in `package.json`. Do not report those checks as run unless they are added and executed.

## Repository map

```text
app/                  Expo Router routes and layouts
  (tabs)/              Home, Discover, Create, Messages, Settings
  _layout.tsx          Root providers, status bar, stack, safe area
  compose.tsx          Shared post/story/message composer prototype
  profile.tsx          Profile prototype
src/components/        Shared header, logo, post, story, and avatar UI
src/data/mock-data.ts  Typed demo users, posts, stories, and conversations
src/theme/             Theme tokens and appearance provider
docs/                  Product decisions, architecture, workflow, build journey
```

## Documentation

- [Approved product decisions and master prompt](docs/PRODUCT_DECISIONS.md)
- [Architecture and implementation status](docs/ARCHITECTURE.md)
- [Development and documentation workflow](docs/DEVELOPMENT_WORKFLOW.md)
- [Build journey and known gaps](docs/BUILD_JOURNEY.md)

For every future feature, update, or fix, follow the approval and documentation workflow before changing code. Work on one confirmed item at a time, validate it, and push the completed work to the working GitHub branch before moving on.
