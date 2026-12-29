# Architecture

Technical overview of how VinFocus is put together. For endpoints see [API.md](API.md); for setup see [SELF_HOSTING.md](SELF_HOSTING.md).

## Tech Stack

- **Python** — Backend logic and API
- **Flask** — Web framework
- **Flask-CORS** — Cross-origin resource sharing for frontend access
- **Flask-Talisman** — Security headers (Content Security Policy)
- **Flask-Compress** — Response compression
- **Requests** — HTTP client for Canvas API
- **psycopg2-binary** — PostgreSQL database driver
- **python-dotenv** — Environment variable management
- **gunicorn** — Production WSGI server
- **pytest** — Testing framework
- **HTML / CSS / JavaScript** — Frontend

## How It Works

The Flask server in `main.py` proxies Canvas API requests. The setup wizard asks for a manually generated Canvas API token, which is stored in the browser and sent with each request; the server never stores it. Multi-user OAuth sign-in was implemented but removed, since it required a Canvas developer key that Vinschool IT declined to issue.

The frontend loads courses, lets you pick a course and week, and renders items grouped by type. The timetable is stored locally in the browser's `localStorage` and is fully editable. The app also includes an overview sidebar with semester progress, week cards, and completion stats.

A service worker (`static/sw.js`) provides offline support with network-first API calls and cache-first static assets.

## Architecture Notes

- **Caching** — In-memory cache with a 5-minute TTL (same for all endpoints) and FIFO eviction (max 1000 entries). When the cache exceeds the limit, the oldest 20% of entries are evicted. Thread-safe with a lock. Cache keys include a SHA256 hash of the user's token to prevent data leaks between users.
- **Concurrency** — Module items are fetched using `get_course_modules(include_items=True)` to fetch all items in a single API call, eliminating N+1 requests.
- **Rate limiting** — Token bucket algorithm per IP address. General endpoints: 300 requests per 60-second window. Token validation: 5 requests per 60-second window. Feedback submission: 10 requests per minute.
- **Logging** — Structured logging with timestamps, log levels, and module names. IP addresses are redacted.
- **Week parsing** — A custom parser extracts week numbers from module names and `Context Module Sub Header` items. Supports Vietnamese (`tuần`, `tuân`, `tuan`) and English (`week`) keywords, ranges (`-`, `–`), lists (`+`, `&`, `,`, `/`, `=`), and mixed formats. Uses `functools.lru_cache` (maxsize=256) for caching parsed results.
- **SubHeader week inheritance** — Some teachers name top-level modules by chapter (e.g. `CHƯƠNG 8: Sự hô hấp...`) instead of by week, placing the actual week numbers in "Context Module Sub Header" items inside the module. `module_item_weeks()` walks each module's items in position order, assigns each item the weeks of the nearest preceding sub-header, and falls back to the top-level module name (then week 0) for items before the first sub-header. Sub-headers without week info (e.g. `[Nội dung bài học]`, `Luyện tập`) are treated as grouping headers that inherit the previous weeks. The weeks endpoint, per-week endpoint, unfinished endpoint, and overview endpoint all resolve weeks per-item so chapter-named modules are no longer dumped wholesale into "Unassigned Modules".
- **Course code parsing** — Course codes like `TRANGPT68-HÓA HỌC-10-THPT-OCEAN PARK-2026 - 2027` are split on `-`, and the second part (Vietnamese subject name) is mapped to a canonical subject key via `SUBJECT_NAME_TO_KEY` for labeling and filtering.
- **CSRF protection** — Server-generated tokens with 1-hour expiry, validated on POST endpoints. Stale tokens are cleaned up periodically.
- **Database** — PostgreSQL connection pool (min 2, max 20 connections) for feedback storage.
- **Client-side caching** — API response cache with 5-minute TTL and 500 max entries. AbortController cancels stale requests.

## Security

> **Authentication status:** VinFocus uses manually generated Canvas API tokens only. It is a single-user, local-first tool — not intended for public, multi-user deployment. A public release would have required OAuth with a Canvas developer key, which Vinschool IT declined to issue.

- Tokens are stored only in browser localStorage (or sessionStorage if consent is declined)
- Tokens are never stored on VinFocus servers
- Tokens are sent to VinFocus only as needed for authenticated Canvas API requests
- Tokens are forwarded to Canvas for API authentication and are not stored server-side
- Users can revoke tokens at any time from Canvas
- Feedback submission (`POST /api/feedback`) requires a CSRF token obtained from `GET /api/csrf-token`
- Feedback admin access requires an `X-Admin-Key` header with constant-time comparison
- Content Security Policy headers restrict script and style sources
- CORS is restricted to specific origins
- Request body size limited to 1MB
- IP addresses are redacted from logs via privacy filter
- Rate limiting per IP address using token bucket algorithm
