# VinFocus
> "Everything from Canvas. Nothing in your way."

VinFocus is a personal information hub for Vinschool's Canvas LMS, designed for Vinschool students. It aggregates course modules and items into a cleaner interface so you can browse what exists — without trying to predict what you should do on a given day.

> **Status: archived, not publicly available.** VinFocus is an independent student project. It is **not** publicly available and no public release is planned, because Vinschool IT declined to issue the Canvas developer key required for a public, multi-user sign-in. The project remains open-source for local, personal use as a reference, with your own Canvas API token. See [Self-Hosting](docs/SELF_HOSTING.md) if you want to run it yourself.

## Demo
> This demo shows a previous version of VinFocus and does not represent the current status.

https://github.com/user-attachments/assets/c0bf2085-5e51-4b41-b13e-41436c0d9945

## Screenshots
> Shown from the current development build. The manual Canvas API token workflow is for local, single-user testing only.

### Landing Page
![VinFocus Landing Page](static/images/landing.png)

### Setup Wizard
![VinFocus Setup Wizard](static/images/setup-wizard.png)

### Work View
![VinFocus Work View](static/images/work-view.png)

### Timetable
![VinFocus timetable](static/images/timetable.png)

## Features

- **Fast navigation** — browse courses, jump between weeks, and instantly filter the current week's modules, quizzes, assignments, and files
- **Hide completed filter** — hide items completed in Canvas or marked done manually
- **Semester progress dashboard** — per-week counts, completion stats, type breakdowns, and progress bars
- **Manual completion override** — mark items done even without Canvas tracking (stored in your browser, with undo)
- **Weekly timetable** — editable Monday–Friday grid with current/next period highlighting, room numbers, and a one-click link to VSC-Timetable
- **Personalization** — auto/light/dark theme, bilingual UI (English/Vietnamese), subject labels
- **Backup & restore** — export and import local data (timetable, completions, labels, theme, language) as JSON
- **Offline support** — previously loaded data stays available without a connection
- **Built-in help** — an About view and a compact shortcut overlay (`?`) covering every major feature

For the full feature list, see the [User Guide](docs/USER_GUIDE.md#features).

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `/` | Focus search |
| `?` | Show keyboard shortcuts |
| `h` | Toggle hide completed |
| `j` or `←` | Previous week |
| `k` or `→` | Next week |
| `g` | Focus week input |

## Documentation

| Document | For | Contents |
|----------|-----|----------|
| [User Guide](docs/USER_GUIDE.md) | Students using the app | Why VinFocus, full features, timetable, privacy & tokens |
| [Self-Hosting](docs/SELF_HOSTING.md) | Running it yourself | Setup, environment variables, tests, relay/timetable sync, deployment |
| [API Reference](docs/API.md) | Developers | Endpoints, response shapes, legacy routes |
| [Architecture](docs/ARCHITECTURE.md) | Developers | Tech stack, internals, caching, parsing, security controls |
| [Local Relay](LOCAL_RELAY.md) | Self-hosters | Running the local timetable relay via Cloudflare Tunnel |
| [Worker Relay](worker/README.md) | Self-hosters | Cloudflare Worker relay for timetable sync |

## License

MIT License — see [LICENSE](LICENSE) for details.

## Author

Created by Phạm Lê Mạnh Hùng

## Contact

- Email: hung020121@gmail.com
- GitHub: https://github.com/plmhyuuri