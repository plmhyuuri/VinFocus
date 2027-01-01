# VinFocus User Guide

This guide is for students using VinFocus to browse their Canvas course content and manage their timetable.

> **Note:** VinFocus is archived and not publicly available; the hosted demo is offline. It can be run locally for personal use — see [Self-Hosting](SELF_HOSTING.md).

## Why VinFocus?

Vinschool's Canvas LMS contains all the information students need, but finding it often requires navigating through multiple pages and module lists. As a result, students can spend more time searching for information than actually using it.

VinFocus makes course content easier to access without replacing Canvas itself. It organizes modules into weeks and presents quizzes, assignments, files, and other resources in a single searchable view. It also highlights unfinished work and provides a timetable view, reducing the amount of navigation required.

Canvas has all the information, but navigating between courses, modules, assignments, quizzes, and files often takes many clicks. VinFocus doesn't replace Canvas — it reorganizes the same information into a faster, searchable interface.

VinFocus is not designed to tell students what they should do each day. Instead, it helps answer questions such as:

- What quizzes exist for this week?
- What assignments exist for this week?
- What resources are available for this week?
- What items are still unfinished?
- Which modules belong to each week?

Students decide what to work on. VinFocus simply makes the information easier to find.

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `/` | Focus search (Work view) |
| `?` | Show keyboard shortcuts |
| `h` | Toggle hide completed (Work view) |
| `j` or `←` | Previous week (Work view) |
| `k` or `→` | Next week (Work view) |
| `g` | Focus week input (Work view) |

## Features

### Navigation
- Course browser with pill-style navigation
- Week navigation with keyboard shortcuts (`j`/`k` to move, `g` to jump)
- Instant search within the currently loaded course and week (title, module, type, or course)

### Productivity
- Hide completed filter — hide items completed in Canvas or marked done manually; unknown/untracked items stay visible
- Semester progress dashboard — per-week item counts, completion stats, type breakdowns, and a visual progress bar
- Item importance — items matching keywords like `HKII`, `HKI`, `HK1`, `HK2`, `HS1`, `HS2`, `HS3`, `cuối năm`, `học kỳ 1/2`, `hệ số 1/2/3` are visually highlighted as important
- Manual completion override — mark any item as done even without Canvas tracking; stored in browser localStorage with undo support
- Course progress bars — each course pill shows completion percentage

### Customization
- Auto/light/dark theme — Auto follows your system preference live
- Subject labels — rename-only (no color customization)
- Bilingual UI (English/Vietnamese)
- Backup & restore — export and import timetable, manual completions, subject labels, theme, and language as JSON (Canvas API tokens are never included)

### Timetable
- Weekly timetable grid with Monday–Friday periods
- Current period and today column highlighting
- Next period highlighting
- Inline editing with desktop dropdown and mobile modal
- Per-period room numbers displayed under each subject
- Today vs full week view toggle on mobile
- One-click button to open the official VSC-Timetable schedule
- Swipe gesture on mobile to toggle between today and full week view
- Data stored locally in browser

### Resources
- E-Book Library card with Grade 10 digital textbooks (Literature, Geography, History) from NXBGD

### About View
- App description and usage instructions
- How-to guide covering all major features

### Notices & Banners
- **Token expiry warning** — warns when your Canvas API token is about to expire or has already expired
- **Consent banner** — asks for permission to use localStorage for token persistence; falls back to sessionStorage if declined
- **Unassigned work warning** — in the overview dashboard, warns about unfinished items in modules without a week assignment
- **Terms & Conditions** — modal with privacy and usage terms, accessible from the consent banner

### Offline Support
- Service worker with network-first strategy for API calls
- Cache-first for static assets
- Previously loaded data remains accessible offline

### Other
- Feedback form
- Keyboard shortcuts
- Skeleton loading states
- Progressive loading messages for slow Canvas responses
- Client-side API response cache (5-minute TTL, 500 max entries)

## Privacy & Your Canvas Token

VinFocus is a single-user, local-first tool. It uses a manually generated Canvas API token that you provide during setup:

- **Where it's stored:** only in your browser's `localStorage`, or `sessionStorage` if you decline the consent banner.
- **Where it goes:** sent to the VinFocus server only as needed for Canvas API requests, and forwarded to Canvas for authentication. It is never stored on the server.
- **You stay in control:** you can revoke the token at any time from Canvas.
- **Expiry:** each token lasts up to 4 months, so you'll repeat setup about 2–3 times per school year. The app warns you a week before it expires.

Never commit Canvas credentials or tokens to the repository.
