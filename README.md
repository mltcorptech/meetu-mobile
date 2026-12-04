# MeetU Mobile

MeetU is a social media app for adults (18+) in South Africa. It is a social platform—not a dating or matching app. This repository contains an Expo / React Native mobile-first prototype built with TypeScript and Expo Router.

> **Product source of truth:** [`docs/PRODUCT_DECISIONS.md`](docs/PRODUCT_DECISIONS.md). It records approved decisions separately from proposals and unresolved questions. The running prototype does not yet conform to every approved decision; see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the current implementation and gaps.

## Current status

The app has four tabs (Home, Discover, Messages, Settings) and the existing Create, Profile, composer, conversation, and message-request routes. It uses demo fixtures and local UI state; there is no connected backend, authentication, media upload, or real message delivery. The interface uses the approved monochrome/Cape Blue light/dark palette system and shared native-style surfaces. Existing interactions are preserved; no new social or messaging behavior was added in the UI refresh.

## Requirements

- Node.js 22.6+ (the unit-test command uses Node's built-in TypeScript stripping), compatible with the installed Expo SDK and React Native versions.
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
pnpm test
```

`pnpm test` uses Node's built-in test runner and covers the shared light/dark palette contrast and demo inbox search behavior. There is no configured end-to-end-test or lint script; verify interactive UI flows in the Expo preview when a change affects them.

## Repository map

```text
app/                  Expo Router routes and layouts
  (tabs)/              Home, Discover, Create, Messages, Settings
  _layout.tsx          Root providers, status bar, stack, safe area
  compose.tsx          Shared post/story/message composer prototype
  profile.tsx          Profile prototype
src/components/        Shared header, logo, post, story, and avatar UI
src/data/mock-data.ts  Typed demo users, posts, stories, and conversations
src/data/search-conversations.ts  Inbox search matching
src/theme/             Palette tokens and appearance provider
docs/                  Product decisions, architecture, workflow, build journey
```

## Documentation

- [Approved product decisions and master prompt](docs/PRODUCT_DECISIONS.md)
- [Architecture and implementation status](docs/ARCHITECTURE.md)
- [Development and documentation workflow](docs/DEVELOPMENT_WORKFLOW.md)
- [Build journey and known gaps](docs/BUILD_JOURNEY.md)

For every future feature, update, or fix, follow the approval and documentation workflow before changing code. Work on one confirmed item at a time, validate it, and push the completed work to the working GitHub branch before moving on.
