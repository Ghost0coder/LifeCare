# LifeCare — Healthcare & Blood Donation Platform (Frontend Milestone v1.0)

LifeCare is a modern, responsive frontend prototype for connecting voluntary blood donors with people in need while providing practical healthcare and first-aid awareness information.

> **Important Prototype Notice:** All donor profiles, statistics, blood requests, and hospital records in this milestone are fictional **demonstration data**. No personal donor information is exposed publicly, no form data is stored or transmitted, and the admin dashboard is a **frontend-only UI preview** with no authentication or security claimed.

## Technology Stack

**Implemented in Milestone 1:**
- HTML5 (semantic landmarks, accessible labels, ARIA live regions)
- CSS3 (custom design system variables, grid/flexbox layouts, smooth transitions, responsive breakpoints)
- Vanilla JavaScript (filtering, search, sorting, modal readers, client-side validation, in-memory admin preview)

**Planned for Future Milestones:**
- **PHP** backend endpoints (prepared statements, CSRF protection, authentication & RBAC)
- **MySQL** relational database
- **Leaflet.js + OpenStreetMap** interactive geographic maps (replacing the SVG map placeholder in `find-donors.html`)

## Project Structure

```text
LifeCare/
├── index.html              # Home page (hero, stats, how it works, health & hospital highlights)
├── find-donors.html        # Donor search, blood group/district filters, masked cards, map placeholder
├── register.html           # Donor registration form with client-side JS validation
├── blood-requests.html     # Blood request form, urgency selector, validation, session preview board
├── hospitals.html          # Hospital directory with search, district/service filters, detail modal
├── health.html             # Health Corner with category filter tabs, search, full article reader modal
├── admin.html              # Frontend-only admin dashboard preview (no auth / not secure)
├── 404.html                # Branded 404 page with trailing-slash normalization for known routes
├── assets/
│   ├── css/
│   │   ├── style.css       # Core design system, components, modals, forms, admin layout
│   │   └── responsive.css  # Tablet & mobile breakpoints, collapsible nav & admin sidebar
│   ├── js/
│   │   ├── main.js         # Shared UI, demo datasets, filters, modals, admin preview logic
│   │   └── validation.js   # Reusable accessible client-side form validation
│   └── images/
│       ├── hero-blood-donation.jpg
│       ├── health-donation.jpg
│       ├── health-firstaid.jpg
│       ├── health-wellness.jpg
│       └── hospital-care.jpg
└── README.md
```

## Clean URLs & Local Preview

On **GitHub Pages** (`https://ghost0coder.github.io/LifeCare/`), root `.html` files are natively served at extensionless URLs (`/LifeCare/`, `/LifeCare/find-donors`, `/LifeCare/blood-requests`, `/LifeCare/register`, `/LifeCare/hospitals`, `/LifeCare/health`, `/LifeCare/admin`) with HTTP 200. Legacy `.html` URLs continue to work as well, and each page sets a `<link rel="canonical">` to its clean URL.

Because internal links and assets preserve the `/LifeCare/` repository base path:
1. Run a static server from the **parent directory** containing `LifeCare/` (so the URL includes `/LifeCare/`):
   - **Python:** `python -m http.server 8000` (from parent folder) then open `http://localhost:8000/LifeCare/`
   - **PHP:** `php -S localhost:8000` (from parent folder) then open `http://localhost:8000/LifeCare/`
   - Note: Basic Python/PHP static servers do not automatically map `/find-donors` to `find-donors.html` without a router; use `npx serve` or test clean extensionless URLs directly on GitHub Pages.
2. If deploying to a custom root domain later (instead of `/LifeCare/`), replace `/LifeCare/` with `/`.

## Working Frontend Features

- Consistent sticky header, active-page highlighting, responsive mobile menu drawer, and shared dark navy footer across all 7 pages.
- Home page animated sample statistics counters, quick blood-group filter links, and smooth scroll-reveal animations (respecting `prefers-reduced-motion`).
- `find-donors.html`: live filtering by blood group, district, availability status, sorting, reset button, interactive SVG pin selection synced with donor cards, and privacy-first contact request preview modal.
- `register.html`: real-time accessible client-side validation (name, optional age 18–65, blood group, district, phone format, email format, required consent checkbox) with masked confirmation summary and **zero persistent storage**.
- `blood-requests.html`: validation with visual urgency selector (`Normal`, `Urgent`, `Critical`), confirmation summary, and temporary session-only request board updates.
- `hospitals.html`: keyword search, district/capability filters, clear distinction between `Demo Placeholder` and `Verification Pending` entries, and detail modal.
- `health.html`: featured guide, category filter tabs (`All Topics`, `Blood Donation`, `First Aid`, `General Health`), search input, and accessible full article reader modal.
- `admin.html`: responsive collapsible sidebar switching between Overview (KPIs + live CSS bar chart), Donors, Blood Requests, Hospitals, and Health Content tables with search/filter and in-memory status preview toggles.

## Features Pending PHP, MySQL & Leaflet.js Integration

- Real donor registration storage, verification, and encrypted/masked contact relay workflow.
- Persistent blood request storage, urgency alerts, and hospital matching lifecycle.
- Verified hospital directory database and official verification badges.
- Database-backed Health Corner CMS (create/edit/publish articles).
- Real admin authentication (`password_hash` / sessions / RBAC / CSRF protection / audit logs).
- Live interactive **Leaflet.js + OpenStreetMap** map in `#mapViewport` on `find-donors.html`.
