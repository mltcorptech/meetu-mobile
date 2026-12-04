# MeetU Mobile: architecture and implementation status

This document describes what is in the repository today. Approved product intent is documented separately in [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md). When an implementation detail conflicts with that source, this page records the gap; it does not change or override the approved direction.

## Technology

- Expo SDK 58, React Native 0.88, and Expo Router 58.
- TypeScript 6; NativeWind 4 with Tailwind CSS 3.
- `expo-image` for remote image rendering and `@expo/vector-icons` for Ionicons.
- `react-native-safe-area-context` supplies the root safe-area provider/view.
- AsyncStorage stores the selected appearance mode only.
- Package manager: pnpm 12.3.4.

## Route map

| Route | Current responsibility |
|---|---|
| `app/_layout.tsx` | Wraps app in `SafeAreaProvider` and `ThemeProvider`, sets status-bar style, and hosts the Expo Router stack. |
| `app/(tabs)/_layout.tsx` | Defines the four bottom tabs: Home (`index`), Discover, Messages, and Settings. |
| `app/(tabs)/index.tsx` | Home header, stories strip, demo feed, and shared post cards. |
| `app/(tabs)/discover.tsx` | Local search through demo people, posts, hashtags, topics, category tiles, and follow toggles. |
| `app/create.tsx` | Choices for composing a post or story; reached from the Home header action. |
| `app/(tabs)/messages.tsx` | Demo inbox, local conversation search, and message-request entry. Direct conversations open the conversation route. |
| `app/conversation.tsx` | Local demo message history and composer; sent messages exist only in transient screen state. |
| `app/message-requests.tsx` | Demo request list with local accept/remove feedback. |
| `app/(tabs)/settings.tsx` | Profile summary, placeholder settings destinations, appearance toggle, and prototype log-out alert. |
| `app/profile.tsx` | Demo profile summary, static counts, image/video preview grid, and placeholder edit-profile action. |
| `app/compose.tsx` | Shared local prototype for post, story, message, and edit-profile route variants. Submission displays a local success state; it does not persist or deliver content. |

## Shared modules

- `src/components/app-header.tsx`: Home header implementation.
- `src/components/meet-u-logo.tsx`: wordmark.
- `src/components/post-card.tsx`: shared image and text post card. Both post types use the approved shared action row. Likes, reposts, and bookmarks use reversible component-local state; caption expansion and a one-item comment preview also use component-local state. None of this social state is persisted.
- `src/components/story-strip.tsx`: demo story row. Story actions currently show placeholder alerts.
- `src/components/user-avatar.tsx`: reusable avatar.
- `src/data/mock-data.ts`: typed demo users, stories, text and image posts, and conversations. Image posts use remote Unsplash URLs.
- `src/theme/colors.ts`: exact supplied Monochrome and Cape Blue palette definitions plus app-facing light/dark semantic tokens; light appearance uses monochrome neutrals with Cape Blue accents, while dark appearance uses Cape Blue surfaces with monochrome neutral secondary tones.
- `src/data/search-conversations.ts`: pure local search matcher shared by the inbox UI and unit tests.
- `src/theme/theme-provider.tsx`: `system`, `light`, and `dark` mode, with the explicit choice persisted under the AsyncStorage key `meetu-theme-mode`.

## Current data and persistence boundaries

There is no backend, authentication/session system, server API, database, real account, social graph, message delivery, or media upload configured. Feed, discovery, profiles, and inbox content come from `src/data/mock-data.ts`. Most interactions are transient React state or placeholder alerts. Theme preference is the only currently implemented persisted application preference. Never present mock content as real user data.

## Approved direction vs. current gaps

The table is a gap record, not approval to implement these changes. Each future change still needs its own explicit user confirmation.

| Area | Approved direction | Current implementation / gap |
|---|---|---|
| Palette | Palette 1 Monochrome neutrals with Palette 3 Cape Blue functional accents; supplied light/dark tokens are recorded in `PRODUCT_DECISIONS.md`. | Exact source palette values live in `src/theme/colors.ts`; the app composes monochrome light neutrals and Cape Blue accents, with Cape Blue dark surfaces. No palette selector was added. |
| Bottom navigation | Home, Discover, Messages, Settings (four tabs); no central Create tab. | Four tabs are implemented; the Create screen is a separate route from the Home header action. |
| Home header | MeetU branding at left; Create (+) and profile at right; Home only. | Implemented with MeetU wordmark, create action, and profile at right. |
| Post types | Text, image, and video cards sharing a consistent structure. | Text, image, and video variants use the shared `PostCard` action-row layout. |
| Post actions | Like, Repost, Comment, Bookmark grouped left with numeric counts; Share separated at far right with a count. | Image and text post cards render the approved row with demo counts for all five actions. Like, Repost, and Bookmark toggles are local component state only; counts are not persisted and the full comments/share backend behavior is not implemented. |
| Stories | Add Story opens a composer; Home Create opens a post/story chooser. | Create screen offers choices, but Home story controls currently display placeholder alerts. |
| Discover | Search-led discovery of people, posts, hashtags, and topics; suggested people and popular content. | Search filters demo story users by name/handle; topic chips and follow toggles are local state; content tiles are static demo imagery. |
| Messages | Social inbox with All/Unread/Groups/Requests and one-to-one chat, requests, and sharing. | Demo inbox search, request entry, direct conversation route, local send state, and local request feedback exist. No added filters, persistence, or real delivery are included in this UI-only refresh. |
| Settings | Classic settings structure with profile, Account, App Preferences, Support, and Log Out. | Some rows are placeholders; dark mode can be switched and saved locally. Other account, privacy, notification, language, and data controls are not implemented. |
| Backend/auth | Choose integrations and policy details before persistent social data or authentication. | No backend or auth provider has been selected or connected. |

## Validation and development commands

From the repository root:

- `pnpm dev` — Expo web development server.
- `pnpm start` — Expo development server.
- `pnpm ios` / `pnpm android` — platform-specific Expo start commands (require the platform environment).
- `pnpm web` — Expo web start command.
- `pnpm typecheck` — TypeScript check (`tsc --noEmit`).
- `pnpm test` — Node built-in unit tests for palette tokens/contrast, message theme mapping, and local inbox search.

There is no configured end-to-end-test or lint script. For UI changes, verify the affected route and mobile layout in the Expo browser preview; the web preview cannot prove native-only OS behavior such as hardware-specific safe-area measurements.

## Adding implementation details

Keep routes in `app/`, reusable UI in `src/components/`, shared demo types/data in `src/data/`, and theme tokens/provider in `src/theme/`. Before adding a backend or auth flow, get user approval for the specific feature and record the integration and security choices. Update this page and the build journey when confirmed work changes the architecture or current feature status.
