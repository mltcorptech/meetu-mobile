# MeetU — Agreed Product & UI Decisions

**Purpose:** This document consolidates the MeetU product and interface decisions made so far, followed by a reusable master prompt for future design and implementation work.

**Status convention**
- **Approved** — explicitly selected by the user.
- **Agreed direction** — explicitly requested or accepted as a design/product direction, but not necessarily locked as a full screen specification.
- **Proposed / not finalized** — useful recommendations that have not been explicitly approved.

---

## 1. Product identity

- MeetU is a **social media application**, not a dating or matching app.
- Target market: South Africa.
- Audience: adults aged 18+.
- Registration is open; student verification is optional.
- The product should feel like a polished, production-ready social platform.
- Avoid generic, over-decorated, cartoonish, or “AI slop” visual styling.
- Prioritize clarity, consistency, useful social interactions, and a straightforward user experience.

## 2. Visual identity

### Approved palette direction: Palette 1 — Monochrome with Palette 3 — Cape Blue

The user explicitly requested both supplied palettes for the app redesign. Keep the palette definitions distinct and use them as one coordinated system rather than adding a new palette-selection control.

| Role | Monochrome | Cape Blue |
|---|---|---|
| Primary | `#171717` (light), `#F5F5F5` (dark) | `#2B5D8A` (light), `#8DB9E0` (dark) |
| Secondary | `#777777` (light), `#A3A3A3` (dark) | `#8EABC4` (light), `#91AFC9` (dark) |
| Background | `#EAEAEA` (light), `#111111` (dark) | `#EDF2F6` (light), `#101A26` (dark) |
| Surface | `#FFFFFF` (light), `#1C1C1C` (dark) | `#FFFFFF` (light), `#1A2938` (dark) |
| Text | `#303030` (light), `#F2F2F2` (dark) | `#263645` (light), `#EAF1F7` (dark) |
| Muted text | `#777777` (light), `#A3A3A3` (dark) | `#718397` (light), `#A5B5C5` (dark) |
| Border | `#E0E0E0` (light), `#333333` (dark) | `#D9E2EA` (light), `#304254` (dark) |

Visual rules:
- Preserve monochrome neutrals as the core of the light interface; use Cape Blue for functional emphasis, icons, and selected states.
- Use the supplied Cape Blue dark surfaces for dark appearance, with monochrome grey neutral secondary text.
- Do not introduce additional decorative accent colours.
- Keep contrast, spacing, typography, and iconography consistent.
- Photos and video thumbnails may naturally contain colour; interface chrome follows the coordinated tokens above.

## 3. Global navigation and header

### Approved bottom navigation

Use four persistent bottom tabs:
1. Home
2. Discover
3. Messages
4. Settings

Use clear icons and short labels. Show the active tab with the approved functional Cape Blue accent.

### Approved Home header — Option 2

The branded global header appears **only on the Home screen**:
- MeetU logo on the left.
- Minimal Create (`+`) action near the profile control on the right.
- User profile picture on the far right.
- Do not place Messages or Settings shortcuts in this header.

Do **not** repeat this global header on Discover, Messages, or Settings. Each of those screens has its own page-specific title and controls.

### Stories and Create flow

- Keep **Add Story** in the Stories row on Home.
- Tapping Add Story opens the Story Composer directly.
- The Home header Create (`+`) action opens a chooser with **Create Post** and **Create Story**.
- The bottom navigation does not have a central Create tab.

## 4. Home feed and post cards

### Post types

Provide three consistent post-card types:
1. Text post
2. Image post
3. Video post

All post types share the same overall card structure and action-row placement.

### Shared post-card content

A post card can contain:
- Author profile picture.
- Display name and username.
- Verification indicator where applicable.
- Timestamp.
- Optional location.
- Overflow menu.
- Caption/text, including hashtags and mentions.
- Media content when applicable.
- Appropriate media indicators (for example, carousel position or video play/duration).
- Engagement actions and counts.

Keep the card clean and consistent across text, image, and video posts. Media should be displayed prominently without changing the action-row structure.

### Approved post action row

This layout is explicitly approved and must be used for **text, image, and video** posts:

**Left group, close together:**
1. Like icon + numeric like count
2. Repost icon + numeric repost count
3. Comment icon + numeric comment count
4. Bookmark icon + numeric saved count

**Far right, separated from the group:**
5. Share icon + numeric share count

Rules:
- Icons only; no text labels such as “Like”, “Repost”, “Comment”, “Bookmark”, or “Share”.
- Show a numeric engagement count beside each icon.
- Keep Like, Repost, Comment, and Bookmark visually grouped on the left.
- Place Share independently at the far right.
- Use the same order, spacing, icon treatment, and alignment on all three post types.
- Do not spread the five actions evenly across the full width.

### Repost behaviour

- Repost republishes content within MeetU; Share sends content to another person or an external destination.
- Users can undo their repost.
- Prevent duplicate reposts by the same user on the same post.
- Show repost attribution/indicator and a repost count where appropriate.

## 5. Discover screen

### Agreed direction

The Discover screen is the platform’s discovery hub. The user liked the proposed visual direction and wants to see the page and its functionality.

Discover has its own page header; do not show the Home logo/Create/profile header here.

### Search

Place the search control prominently at the top of Discover.

Search should support:
- People and usernames.
- Posts and captions.
- Hashtags.
- Topics.

Search results should be separated into useful result types such as All, People, Posts, Hashtags, and Topics.

### Discovery content

The Discover experience should support:
- For You / recommended content.
- Trending topics and hashtags.
- Suggested people with profile details and Follow actions.
- Popular posts using the approved shared post-card design.
- Topic/category exploration.

### Filters

Potential filter controls include:
- All posts, photos, videos, and other supported media types.
- Relevance, newest, and most liked.
- People the user follows.
- Verified accounts.
- Recent posts.

**Not finalized:** The exact Discover variation and final filter taxonomy have not been explicitly locked. Treat these as the accepted direction and proposed feature set, not as a final screen-by-screen approval.

## 6. Messages screen

### Approved design: Variation 2 — Social Messaging

Use this as the standard direction for all future Messages designs.

Messages has its own page-specific header. Do not show the Home global header here.

### Inbox

Use these inbox filters:
- All
- Unread
- Groups
- Requests

Conversation rows should show:
- Profile picture or group avatar stack.
- Person/group name.
- Last-message preview.
- Timestamp.
- Unread message count where applicable.
- Muted conversation indicator where applicable.
- Online presence where appropriate.

### Conversation experience

The chat screen should support:
- One-to-one text messaging.
- Message composer and send action.
- Message timestamps.
- Clear incoming/outgoing message styling.
- Delivery/read indicators when supported.
- Media and shared MeetU post previews.

### Group chats and requests

- Support a Groups inbox category and group conversation presentation.
- Support message requests for people who are not permitted to message directly, based on privacy settings.
- Allow the recipient to accept, decline, or block a requester.

### Conversation controls

Provide suitable controls for:
- View profile.
- Mute conversation.
- Block user.
- Report user.
- Delete conversation.

### Feature phasing

Essential direction for an initial release:
- One-to-one messaging.
- Message requests.
- Basic photo sharing.
- Sharing MeetU posts.

Potential later-phase enhancements:
- Group messaging.
- Read receipts.
- GIFs/stickers.
- Audio/video calling.
- Advanced message management.

These phasing recommendations are not all individually approved scope decisions.

## 7. Settings screen

### Approved design: Variation 1 — Classic Settings

Use this direction consistently for future Settings screens.

Settings has its own page-specific title and controls. Do not show the Home global header here.

### Approved page structure

1. **Profile summary at the top**
   - Profile picture.
   - Display name.
   - Username.
   - Entry point to account/profile settings.

2. **Account**
   - Account Settings.
   - Privacy & Safety.
   - Notifications.
   - Connected Accounts.

3. **App Preferences**
   - Appearance.
   - Language.
   - Data Usage.

4. **Support**
   - Help & Support.
   - About MeetU.

5. **Log Out**
   - Positioned at the bottom.

Keep grouped sections clear, familiar, and easy to scan, using monochrome icons, concise descriptions, and clean card/list styling.

### Settings functionality discussed

Account:
- Edit profile details.
- Manage contact information.
- Change password.
- Manage verification.
- Deactivate or delete account.

Privacy & Safety:
- Control profile and post visibility.
- Control who can message, comment, mention, and tag.
- Manage blocked accounts.
- Access security controls.

Notifications:
- Configure alerts for likes, comments, follows, reposts, mentions/tags, direct messages, and message requests.

App Preferences:
- Light, dark, and system appearance options.
- Language.
- Data usage preferences.

Support:
- Help centre.
- Report a problem.
- Terms of Service.
- Privacy Policy.
- About MeetU and app version.

These are the discussed functional areas; detailed settings, defaults, and edge cases still need specification.

## 8. Screen-specific header rule

| Screen | Header |
|---|---|
| Home | MeetU logo + Create (+) + profile picture |
| Discover | Discover title and search controls |
| Messages | Messages title and new-message action |
| Settings | Settings title and relevant settings controls |
| Chat conversation | Back action, conversation identity, and conversation controls |

The Home global header must not appear on Discover, Messages, or Settings.

## 9. Approved decisions at a glance

| Area | Decision | Status |
|---|---|---|
| Product | Social media app, not dating/matching | Agreed |
| Palette | Palette 1 — Monochrome neutrals with Palette 3 — Cape Blue functional accents | Approved |
| Home header | Option 2: logo left, Create and profile right | Approved |
| Header scope | Global branded header only on Home | Approved |
| Bottom navigation | Home, Discover, Messages, Settings | Approved |
| Stories | Add Story remains in Stories row | Agreed |
| Create | Home header Create opens Post/Story chooser | Agreed |
| Messages | Variation 2 — Social Messaging | Approved |
| Settings | Variation 1 — Classic Settings | Approved |
| Post types | Text, image, video | Agreed |
| Post actions | Left group Like/Repost/Comment/Bookmark; Share alone on right | Approved |
| Post action labels | Icons plus numeric counts; no text labels | Approved |
| Discover | Search-led discovery hub | Agreed direction; exact variation not locked |

---

# 10. Master prompt for MeetU design and development

Copy the prompt below into your design or coding assistant. Use the attached reference image in this package as the visual reference for the approved post-card action row.

## MASTER PROMPT

You are a senior product designer and full-stack mobile application engineer. Design and implement **MeetU**, a polished social media application for adults aged 18+ in South Africa. MeetU is a social platform, not a dating or matching application.

Your job is to preserve the approved product and UI decisions below. Do not redesign approved elements, invent a new colour palette, or introduce unapproved visual styles.

### A. Visual system

Use Palette 1 — Monochrome and Palette 3 — Cape Blue as one coordinated system. Keep monochrome neutrals as the light appearance base and use Cape Blue for functional emphasis. Use the supplied Cape Blue surfaces for dark appearance; preserve the exact palette token values in `src/theme/colors.ts`. Do not add a palette selector unless separately requested.

Use a clean, modern, professional visual language with restrained use of borders, subtle elevation, clear spacing, accessible contrast, and consistent iconography. Do not introduce additional decorative accent colours. Natural colours inside user-uploaded photos and videos are acceptable.

Support responsive layouts and light, dark, and system appearance modes. Keep all primary and secondary text legible against their surfaces.

### B. Navigation and global header

Use four bottom navigation tabs:
- Home
- Discover
- Messages
- Settings

The global branded header appears only on Home:
- MeetU logo on the left.
- Minimal Create (+) control near the profile picture on the right.
- Profile picture on the far right.

Do not show this global header on Discover, Messages, or Settings. Each screen must have its own page-specific header.

### C. Home

Build a social feed with text, image, and video posts. Keep the approved post-card design consistent across all post types.

Keep Add Story in the Stories row. Tapping it opens the Story Composer. The Home header Create (+) control opens a chooser with Create Post and Create Story. Do not add a central Create bottom-navigation tab.

### D. Post cards

Create a reusable post-card component that supports:
- Text posts.
- Single-image and multi-image posts.
- Video posts.

Each card should support an author avatar, display name, username, optional verification, timestamp, optional location, overflow menu, caption, hashtags/mentions, media, and engagement controls.

For image carousels, provide a clear position indicator. For video posts, provide a thumbnail/play affordance and duration; show playback controls when the video is opened or played.

**The action row must match the supplied approved reference image:**
- On the left, group Like, Repost, Comment, and Bookmark close together.
- Each action consists of its icon and numeric engagement count.
- Do not show text labels.
- Place Share separately at the far right, also with its icon and numeric count.
- Do not distribute all five actions evenly across the width.
- Preserve this exact layout on text, image, and video posts.

Repost republishes content within MeetU. Share sends content to another person or external destination. Support undoing a repost and prevent duplicate reposts by the same user on the same post.

### E. Discover

Create a search-led discovery hub with its own Discover header. Do not show the Home global header.

Provide search across:
- People/usernames.
- Posts/captions.
- Hashtags.
- Topics.

Use distinct search result categories such as All, People, Posts, Hashtags, and Topics. Include trending topics, suggested people, popular posts, and discovery categories. Suggested people should have a clear Follow action.

Reuse the exact approved post-card component in Discover results. Add practical filters for content type, relevance/newest/most-liked sorting, followed people, verified accounts, and recent posts where appropriate.

Treat the exact Discover layout and detailed filter choices as open for further approval; do not claim they are already finalized.

### F. Messages

Use the approved **Variation 2 — Social Messaging** direction.

The Messages inbox must have its own Messages header, not the Home global header. Include these filters:
- All
- Unread
- Groups
- Requests

Conversation rows should show avatars (including stacked avatars for groups), name, last-message preview, timestamp, unread count, and muted status when relevant. Presence indicators may be shown where appropriate.

Provide a conversation screen with a page-specific chat header, message history, timestamps, incoming/outgoing bubbles, and a composer. Support one-to-one text messages, photo sharing, and sharing MeetU posts. Include message requests with accept, decline, and block actions, subject to user privacy settings.

Provide conversation controls for viewing the profile, muting, blocking, reporting, and deleting a conversation. Treat group messaging, read receipts, GIFs/stickers, audio/video calls, and advanced controls as later-phase features unless separately approved.

### G. Settings

Use the approved **Variation 1 — Classic Settings** direction.

The Settings screen has its own title and controls, not the Home global header. Preserve this order:
1. Profile summary at the top.
2. Account section.
3. App Preferences section.
4. Support section.
5. Log Out at the bottom.

Account entries include Account Settings, Privacy & Safety, Notifications, and Connected Accounts.

App Preferences include Appearance, Language, and Data Usage.

Support includes Help & Support and About MeetU.

Build detailed settings destinations for account/profile management, privacy and safety, notification preferences, appearance, language, data usage, help, and app information. Avoid inventing unspecified policy defaults; make those decisions configurable or flag them for product approval.

### H. Consistency and implementation quality

- Use reusable components and shared design tokens.
- Keep post cards identical in structure across feed and discovery contexts.
- Keep navigation and screen-specific headers consistent with the rules above.
- Make controls accessible, labelled for assistive technologies, and usable with touch.
- Include sensible loading, empty, error, and confirmation states.
- Use realistic sample data only for mockups; do not imply sample counts or users are real.
- Do not add features or visual accents that conflict with this document.
- When a decision is not finalized, identify it as a proposal and ask for approval rather than silently treating it as settled.
- Before changing an approved design, explain the reason and request approval.

**Primary visual reference:** `MeetU_Approved_Post_Cards.png` in this package. It shows the three post types and the approved icon-plus-count action row: Like, Repost, Comment, and Bookmark grouped on the left; Share separated on the right.

---

## 11. Open decisions for a later session

These areas have been discussed but still need more detailed decisions:
- Exact final Discover screen variation and detailed filter taxonomy.

- Detailed privacy defaults and message permissions.
- Full message feature phasing and group-chat scope.
- Detailed account verification process.
- Exact behaviour and confirmation flows for account deactivation/deletion.
- Final implementation architecture and technical stack, if not already specified in a separate technical planning document.
