# MeetU build journey

## Product direction
MeetU is a social-first community app for adults. The supplied product specification and flow references are the source of truth: the app is for connecting, sharing, and discovering—not dating or matching. Navigation follows the approved layout: avatar and MeetU wordmark in the Home header, Stories above the Following feed, and exactly five bottom tabs (Home, Discover, Create, Messages, Settings). Profile is reached from the avatar, not a sixth tab.

## Repository audit
The connected `mltcorptech/meetu-mobile` repository initially contained only the generated Next.js starter, not an existing mobile application. We kept its history and began the Expo work on the `v0/expo-meetu-mobile` feature branch. The mobile foundation uses Expo SDK 58, React Native, TypeScript, and Expo Router; UI data is kept in typed mock fixtures so backend and authentication choices remain open.

## Phase 1 — App shell and navigation
**Goal:** Establish the native app shell and a runnable mobile-first prototype.

**Included:** Expo Router stack and five-tab navigation; coral/navy visual tokens; reusable wordmark, avatar, stories strip, and interactive post card; starter screens for Home, Discover, Create, Messages, Settings, and My Profile; a simple composer with a local success state; realistic sample people, posts, and conversations.

**Interaction notes:** Likes, bookmarks, comments, topic selection, navigation, and composer confirmation are prototype-only local state. Image URLs are public sample photography. No real account, upload, message delivery, or server persistence is connected. Story viewing/creation, full comments, report/block, and many settings currently display explanatory placeholders rather than production flows.

## Next phases
1. Improve the Home feed and complete post interactions, comment threads, share menus, empty/loading/error states, and story viewing.
2. Add profile editing, follow state, and social graph screens.
3. Build post/story media selection and richer publishing flows.
4. Complete discovery search, conversation screens, notifications, and safety settings.
5. Select a backend and authentication provider before implementing persistent data, media storage, or private messaging.

## Decisions intentionally deferred
Backend/auth provider, upload storage, final post/story audience rules, verified-badge policy, music licensing/integration, and message-request rules remain undecided. Demo content is not a substitute for production data or security controls.
