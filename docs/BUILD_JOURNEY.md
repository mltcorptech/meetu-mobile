# MeetU build journey

This file records confirmed project milestones and the verified state of the repository. It is not authorization to implement future work. The source of truth for approved product decisions is [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md); current code and known mismatches are tracked in [ARCHITECTURE.md](ARCHITECTURE.md).

## Product direction

MeetU is a social media application for adults aged 18+ in South Africa—not a dating or matching app. Approved decisions include a monochrome visual system, four bottom tabs (Home, Discover, Messages, Settings), a Home-only branded header, and the shared Like/Repost/Comment/Bookmark + separated Share action-row order. Read [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md) for exact approved details and unresolved choices.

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

## Current implementation gaps

The app is a prototype, not a production social network. Existing differences from approved product decisions include the five-tab navigation (with Create), current coral/navy tokens, the current Home header layout, and incomplete post types. Discover, Messages, Settings, and content creation include demo or placeholder behavior. These are documented gaps only; no gap is automatically selected as the next feature.

## Planning boundary

No further feature has been selected or approved here. Candidate areas can be evaluated, but each feature, update, or fix must be proposed with exact scope and receive explicit confirmation before implementation. Once confirmed, handle one item at a time, validate it, document the result, commit and push it to the working branch, and wait before starting another. See [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md).

## Decisions still open

The source document marks several items as proposed or not finalized, including exact Discover layout/filter taxonomy, final dark-mode tokens, privacy and message-request defaults, verification policy, deactivation/deletion details, and backend/auth choices. Do not turn these into approved requirements without asking the user.
