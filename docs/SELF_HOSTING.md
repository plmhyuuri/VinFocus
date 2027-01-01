# Self-Hosting VinFocus

VinFocus can be run locally for development, testing, and personal use. There is no public or multi-user sign-in — it uses manually generated Canvas API tokens.

## Running Locally

1. Install dependencies:

```bash
pip install -r requirements.txt
```

This installs Flask, Flask-CORS, Flask-Talisman, Flask-Compress, psycopg2-binary, python-dotenv, gunicorn, requests, and pytest.

2. Start the app:

```bash
python main.py
```

3. Open `http://127.0.0.1:5000` in your browser.

> **Note:** Each Canvas API token lasts up to 4 months. You'll need to repeat the setup about 2–3 times per school year. The app warns you a week before the token expires.

Never commit Canvas credentials or tokens to the repository.

## Running Tests

```bash
pytest tests/ -v
```

The test suite covers:

- **Unit tests** for the `extract_weeks()` parser (single weeks, ranges, multi-week lists, edge cases, non-week modules).
- **Unit tests** for `get_item_completion()` and `format_module_item()` (three-state completion: done, unfinished, unknown).
- **Unit tests** for `module_item_weeks()` (sub-header week inheritance, grouping headers without week info, multi-week sub-headers, items before the first sub-header, normal week-named modules).
- **Integration tests** for all API endpoints (success, missing token, API failure, week 0/general, range expansion, legacy routes, overview endpoint, three-state completion, chapter-named modules with week-bearing sub-headers, feedback endpoints).

`tests/test_fixes.py` is also a standalone verification script that can be run directly:

```bash
python tests/test_fixes.py
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `API_TOKEN` | — | Optional Canvas API token for local development/testing |
| `ALLOWED_CANVAS_USER_ID` | — | Optional numeric Canvas user ID allowed to use VSC timetable sync. Recommended when the hosted app is public and sync uses a personal relay. |
| `DATABASE_URL` | — | PostgreSQL database URL (for feedback feature) |
| `ADMIN_API_KEY` | — | Secret key for accessing feedback data. On Render, this is auto-generated. |
| `FLASK_DEBUG` | `"false"` | Enable Flask debug mode |
| `PORT` | `5000` | Port for the development server |
| `TIMETABLE_RELAY_URL` | — | Optional Cloudflare Worker relay URL for hosted VSC timetable sync. See [worker/README.md](../worker/README.md). |
| `TIMETABLE_RELAY_KEY` | — | Shared secret for the Cloudflare Worker relay. |
| `TIMETABLE_PROXY_URL` | — | Optional HTTP proxy for VSC timetable tool requests (experiment; relay takes precedence). |

## Timetable Sync Relay

Hosted timetable sync can be blocked by Cloudflare when Vercel calls the VSC tool directly. The optional Cloudflare Worker in `worker/` relays only `lms-lti-timetables.vinschool.edu.vn`; Canvas requests and the Canvas token stay direct.

- If the Worker's egress is also blocked, see [LOCAL_RELAY.md](../LOCAL_RELAY.md) for the local relay + Cloudflare Tunnel setup, which uses your home IP.
- For the separate local relay process, see [LOCAL_RELAY.md](../LOCAL_RELAY.md). It reads `RELAY_KEY` and `RELAY_PORT`, not the Flask app's environment.

If the deployed app is reachable by other people, set `ALLOWED_CANVAS_USER_ID` to your own Canvas user ID. Only that account can then trigger a VSC sync, so other users cannot send traffic through your personal relay. When it is unset, any valid Canvas token can call the sync endpoint.

## Deployment

VinFocus was previously deployed on Render. Public deployment is **not planned** — it would have required OAuth-based authentication with a Canvas developer key, which Vinschool IT declined to issue. The project is maintained for local, single-user use only.

VinFocus is still developed by the author for personal use; it is not maintained for distribution or public deployment.

## Future Plans

- Cross-course global search (not implemented; search currently filters the loaded course and week)

## Related Documents

- [User Guide](USER_GUIDE.md)
- [API Reference](API.md)
- [Architecture](ARCHITECTURE.md)
