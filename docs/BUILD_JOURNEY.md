# MeetU build journey

This file records confirmed project milestones and the verified state of the repository. It is not authorization to implement future work. The source of truth for approved product decisions is [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md); current code and known mismatches are tracked in [ARCHITECTURE.md](ARCHITECTURE.md).

## Product direction

MeetU is a social media application for adults aged 18+ in South Africa—not a dating or matching app. Approved decisions include Palette 1 Monochrome neutrals with Palette 3 Cape Blue functional accents, four bottom tabs (Home, Discover, Messages, Settings), a Home-only branded header, and the shared Like/Repost/Comment/Bookmark + separated Share action-row order. Read [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md) for exact approved details and unresolved choices.

## Repository and technical foundation

The repository is `mltcorptech/meetu-mobile`. The app is an Expo SDK 58 / React Native / TypeScript application using Expo Router, NativeWind, and pnpm. Demo content is held in typed fixtures. There is no connected backend, authentication, persistent social data, media upload, or real message delivery. Appearance mode is stored locally with AsyncStorage. See [ARCHITECTURE.md](ARCHITECTURE.md) for route and implementation details.

## Confirmed milestones

| Milestone | Status and evidence |
|---|---|
| Expo app shell and prototype routes | Implemented; Home, Discover, Create, Messages, Settings, Profile, and composer surfaces exist. PR #1: https://github.com/mltcorptech/meetu-mobile/pull/1 |
| Light/dark appearance selection | Implemented as a local appearance preference; exact approved dark-mode tokens remain open. PR #2: https://github.com/mltcorptech/meetu-mobile/pull/2 |
| Root safe-area handling | `SafeAreaProvider` and a root top safe-area view are in place. TypeScript passed. Native hardware-inset rendering was not directly verified in the web preview. PR #3: https://github.com/mltcorptech/meetu-mobile/pull/3 |
| Repository documentation baseline | Complete: README, approved product source, architecture/current gaps, development workflow, and this journey are documented before feature planning. [PR #4](https://github.com/mltcorptech/meetu-mobile/pull/4) |
| Approved post action row (image posts) | Implemented in `src/components/post-card.tsx`: Like, Repost, Comment, and Bookmark are grouped on the left with counts; Share and its count are separated on the right. Repost and Like/Bookmark count changes are local prototype state. Validation: `pnpm typecheck` passed; the Expo web preview at 390×844 showed the complete row, and browser interaction confirmed Repost changes 46→47 and undo restores 46. Native-device behavior is not verified. |
| Text-only feed posts | Implemented typed text/image post variants in `src/data/mock-data.ts`; `PostCard` renders text-only content in a distinct content block and reuses the approved shared action row. Validation: `pnpm typecheck` passed; the Expo web preview at 390×844 in dark mode showed the text post and full action row, and browser interaction confirmed Like changes 213→214 and undo restores 213. Native-device rendering is not verified. |
| UI-only app redesign | Applied the user's Monochrome + Cape Blue palettes across the existing Expo screens and shared components; preserved current routes/interactions and added no product behavior. Refined Settings grouping, inbox search reuse/tests, and the Profile image grid. Validation: `pnpm typecheck` passed; `pnpm test` passed 6 unit tests; Expo web at 390×844 verified both appearance modes, Discover search, inbox search, message send, request entry, Profile and Create routes. QA video and timestamped report are attached in the chat (18s). Native simulator, screen-reader and device behavior were not verified. The GitHub Vercel check failed with `[NEXT_NO_VERSION]` because the connected Vercel project runs `next build` for this Expo repository; deployment configuration was left untouched as outside the UI-only scope.
## Current implementation gaps

The app remains a prototype, not a production social network. The four-tab navigation, Home-only wordmark header, shared text/image/video post cards, and approved palette tokens are implemented. Discover, Messages, Settings, and content creation still use demo data and local or placeholder behavior; there is no backend, authentication, persistent social data, media upload, or real message delivery.

## Planning boundary

The current user-authorized work is a UI-only redesign across existing routes and shared components. For later items, follow [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md), confirm scope, preserve approved product behavior, validate, and commit changes on a working branch before moving to another item.

## Decisions still open

The source document marks several items as proposed or not finalized, including exact Discover layout/filter taxonomy, privacy and message-request defaults, verification policy, deactivation/deletion details, and backend/auth choices. The user supplied and approved the light/dark palette tokens used by this UI refresh.
