# OpenDataKerala

OpenDataKerala is an open community platform dedicated to collecting, curating, and freely publishing open data about Kerala—its geography, governance, ecology, and culture.

## Quick Start

**Prerequisite:** [Hugo](https://gohugo.io/) **Extended** `v0.126+` (required for Content Adapters and WebP image processing; CI builds with `v0.167.0`).

```bash
# Preview locally (includes draft: true items; future-dated items are always built)
hugo server -D

# Verify the production build into public/
HUGO_ENVIRONMENT=production hugo --cleanDestinationDir --minify
```

---

## Repository Structure

```text
├── .github/workflows/pages.yml # Automated GitHub Pages build & deploy
├── hugo.toml                   # Site config, permalinks, frontmatter dates, and asset mounts
├── archetypes/                 # Scaffolding templates (`posts.md`, `events.md`, `projects.md`, `datasets.md`)
├── content/
│   ├── _index.md               # Homepage metadata & `featured` override for the hero grid
│   ├── blog/                   # `/blog/` listing section + `_content.gotmpl` filter generator
│   ├── datasets/               # `/datasets/` catalog, `_content.gotmpl` filter generator, and `*.md` datasets
│   ├── events/                 # `/events/` listing section, `_content.gotmpl` filter generator, and `*.md` events
│   ├── projects/               # `/projects/` listing section, `_content.gotmpl` filter generator, and `*.md` projects
│   └── posts/                  # Blog post Markdown files (rendered at `/posts/<slug>/`)
├── data/
│   ├── authors.yaml            # Author display names and avatar paths
│   └── news.yaml               # Homepage "In the News" press carousel
├── layouts/                    # Templates, partials, `cta` shortcode, and Markdown render hooks
├── assets/
│   ├── css/style.css           # Unified stylesheet (minified & fingerprinted via Hugo Pipes)
│   └── js/search.js            # Progressive client-side search & filter keyboard controller
└── static/
    ├── favicon.png             # Site favicon
    └── assets/                 # Original images and SVG illustrations
```

---

## How the Site Works

### 1. Content Types & Archetypes
- **Blog posts (`content/posts/*.md`)**: Rendered as standalone articles at `/posts/<slug>/` (via `[permalinks.page]` in `hugo.toml`) and listed on `/blog/`. `content/posts/_index.md` disables `/posts/` rendering; `/posts/` and `/blog.html` alias to `/blog/`.
- **Events (`content/events/*.md`)**: Listed as cards on `/events/` (anchored at `#<id>`). `content/events/_index.md` uses Hugo `cascade` (`build: { render: never, list: always }`) so standalone event pages are not generated.
- **Projects (`content/projects/*.md`)**: Listed as cards on `/projects/` (anchored at `#<id>`) using the same `cascade` (`render: never, list: always`).
- **Datasets (`content/datasets/*.md`)**: Listed as catalog cards on `/datasets/` and rendered as standalone detail pages at `/datasets/<slug>/` with download cards, overview prose, metadata table, usage snippet, citation, and a sticky `CONTENTS` sidebar.
- **Site data (`data/*.yaml`)**: Author profiles (`data/authors.yaml`) and homepage "In the News" press cards (`data/news.yaml`).
- **Archetypes (`archetypes/`)**: Scaffold new entries with `hugo new <section>/<slug>.md`.

### 2. Static Filters via Content Adapters (`_content.gotmpl`)
Built-in Hugo taxonomies are disabled (`disableKinds = ["taxonomy", "term"]`). Instead, each section's `_content.gotmpl` calls `layouts/partials/scan-frontmatter.html` (skipping `draft: true` unless `-D` is passed) to pre-render static filter pages:
- `content/blog/_content.gotmpl` → `/blog/all/`, `/blog/tag/<tag>/`, `/blog/author/<author>/`, `/blog/year/<year>/`
- `content/datasets/_content.gotmpl` → `/datasets/all/`, `/datasets/category/<category>/`, `/datasets/format/<format>/`
- `content/events/_content.gotmpl` → `/events/all/`, `/events/upcoming/`, `/events/type/<type>/`, `/events/year/<year>/`
- `content/projects/_content.gotmpl` → `/projects/all/`, `/projects/tag/<tag>/`

> All content files in `posts/`, `events/`, `projects/`, and `datasets/` must use YAML `---` front matter so `scan-frontmatter.html` can parse them.

### 3. Zero-JS Core + Progressive Enhancement
- **Navigation & Filters**: The mobile menu drawer (`#nav-toggle`) and filter bar toggle (`#filter-toggle` + exclusive `<details name="listing-filter-dropdown">` menus) work with pure HTML/CSS. `layouts/partials/listing-hero.html` shows all dataset `categories` dynamically, curated quick-chips for events (`Conference`, `Open Data Day`, `Workshop`, `Meetup`) and common `#Tags` for blogs/projects, plus an active chip fallback if you land on a less common tag or event type.
- **Search & No-JS Fallback**: Each listing embeds `<template id="search-pool">` and a JSON index (`#search-data`) via `layouts/partials/search-scripts.html`. `assets/js/search.js` filters cards in place, syncs `?q=` in the URL, and handles `Escape` to close dropdowns, clear search, or collapse filters. When JavaScript is disabled, `<noscript><style>` in `layouts/partials/head.html` hides `.listing-search`, expands `.listing-filters`, and exposes `View all` archive links when a section exceeds `pagerSize` (`8`).
- **Minor Progressive Scripts**: `layouts/partials/header.html` closes the mobile drawer on link clicks or `Escape`, and `layouts/datasets/single.html` updates the active `CONTENTS` link (`.is-active`) on scroll (falling back to CSS `:target` without JS).

### 4. Homepage Grid, Featuring, Events & Ordering
- **Homepage "What’s Happening" (`layouts/partials/latest-grid.html`)**:
  - **Featured Card (Left)**: If `content/_index.md` sets `featured: "events/<id>"`, `"projects/<id>"`, or `"posts/<slug>"`, that item is pinned (with optional `featured_label:`). When `featured: ""`, it picks the newest dated item with `featured: true` across posts, events, and projects with `updated:` (or falls back to the newest dated item overall).
  - **Announcements Feed (Right)**: Merges all posts, all events, and any project with `updated:` (enabled by `[frontmatter] date = ["date", "updated", ":default"]` in `hugo.toml`), sorts newest-first (`buildFuture = true` keeps upcoming events visible), excludes the featured item and any item with `announce: false`, and shows 3–5 items on desktop based on the featured card's media shape (and up to 6 on mobile).
- **Section Featuring (`featured: true`)**:
  - **Blogs (`/blog/`)**: Pins the newest `featured: true` post (or the newest post if none is marked) to **FEATURED**.
  - **Events (`/events/`)**: Pins the newest `featured: true` event to **FEATURED EVENT** (while keeping it on `/events/upcoming/` if upcoming); omitted when no event sets `featured: true`.
  - **Projects (`/projects/`)**: Pins the lowest-`weight` `featured: true` project (or the lowest-`weight` project if none is marked) to **LATEST PROJECT**.
- **Upcoming vs. Previous Events (`layouts/partials/events-split.html`)**: Compares `end_date` (or `date`) against the build date (overrideable with `status: "upcoming"` or `"previous"`). Upcoming events sort ascending; previous events sort descending and paginate by `8`.
- **Project & Dataset Ordering**: Sorted by `weight` ascending (`100`, `200`, … on existing items; new scaffolds default to `weight: 50`).

### 5. Assets & RSS Feeds
- **Images**: Place images in `static/assets/` and reference them as `"assets/<filename>"` in front matter (or `"/assets/<filename>"` in Markdown). `hugo.toml` mounts `static/assets` into `assets/assets`, allowing `layouts/partials/picture.html` and `image-variants.html` to serve responsive WebP `<picture>` variants (`240w`–`1280w`, plus `64x64` avatars) while preserving original files as fallbacks.
- **CSS & JS**: `assets/css/style.css` and `assets/js/search.js` are minified and fingerprinted via Hugo Pipes.
- **RSS Feeds**: Generated at `/blog/index.xml`, `/events/index.xml`, `/projects/index.xml`, and `/datasets/index.xml` via `layouts/_default/section.rss.xml`.

---

## Creating Content

### 1. Blog Post
1. Put post images in `static/assets/` (convention: `blog-<slug>.jpg`).
2. Scaffold and edit `content/posts/my-post-slug.md`:
   ```bash
   hugo new posts/my-post-slug.md
   ```
   ```yaml
   ---
   title: "My Post Title"
   date: 2026-12-06
   author: "odk"               # Key from data/authors.yaml (athul, jinoy, naveen, jaisen, odk)
   description: "Short summary shown on /blog/, RSS, meta description, and search."
   image: "assets/blog-my-post.jpg"
   imageAlt: "Accessible description of the image"
   tags:
     - "#OpenData"
     - "#OpenDataKerala"
   # featured: true            # Optional: pin to FEATURED on /blog/ (and homepage if newest featured)
   # announce: false           # Optional: exclude from homepage Announcements
   # draft: true               # Optional: hide from production builds (preview with -D)
   ---

   ![Alt text](/assets/blog-my-post.jpg "Optional caption")

   Write your post in Markdown here.

   {{< cta label="Visit Portal" url="https://opendatakerala.org/" variant="primary" >}}
   ```
   - **New authors**: Add `name` and `avatar` in `data/authors.yaml` and put the avatar image in `static/assets/`.
   - **Markdown extras**: Images render in `<figure>`/`<figcaption>`, `http(s)://` links open with `target="_blank" rel="noopener"`, and `{{< cta ... >}}` renders action pills (`variant="primary"` or `"dark"`).

### 2. Project
1. Add a thumbnail in `static/assets/` (convention: `project-<id>.jpg`).
2. Scaffold and edit `content/projects/my-project-id.md` (the filename becomes the `#<id>` anchor unless `id:` is set):
   ```bash
   hugo new projects/my-project-id.md
   ```
   ```yaml
   ---
   title: "My Project Title"
   weight: 50                  # Lower weight appears earlier on /projects/
   # featured: true            # Optional: pin to LATEST PROJECT (and homepage when updated: is set)
   # updated: "2026-12-06"     # Optional: include update in homepage Announcements
   # announce: false           # Optional: hide from homepage Announcements even when updated: is set
   # draft: true               # Optional: hide from production builds
   description: "Short overview shown on the project card."
   image: "assets/project-my-project.jpg"
   imageAlt: "Preview of My Project"
   tags:
     - "#OpenData"
   actions:
     - label: "Visit Page"
       url: "https://opendatakerala.org/..."
       variant: "primary"
     - label: "Read Blog"      # Optional secondary button (supports internal paths)
       url: "posts/my-post-slug/"
       variant: "dark"
   ---
   ```
   - The card title and image link to `actions[0].url` unless `url:` is explicitly set.

### 3. Event
1. Add an event photo or poster in `static/assets/` (convention: `event-<id>.jpg`).
2. Scaffold and edit `content/events/my-event-2026.md`:
   ```bash
   hugo new events/my-event-2026.md
   ```
   ```yaml
   ---
   title: "My Community Event 2026"
   date: 2026-12-20
   # end_date: "2026-12-21"    # Optional: for multi-day events
   # dateText: "20 Dec 2026 · 9:00 AM – 5:00 PM IST"  # Optional: auto-formatted if omitted
   # short_date: "20 Dec 2026"                        # Optional: concise homepage date
   location: "Full Venue Name, City"
   # short_location: "Short Venue, City"              # Optional: concise homepage venue
   # featured: true            # Optional: pin to FEATURED EVENT on /events/ (and homepage if newest featured)
   description: "Short event description."
   image: "assets/event-my-event-2026.jpg"
   imageAlt: "Venue or poster description"
   # poster: true              # Preserve poster aspect ratio instead of square-cropping on /events/
   # status: "upcoming"        # Optional override ("upcoming" or "previous")
   # announce: false           # Optional: exclude from homepage Announcements
   # draft: true               # Optional: hide from production builds
   types:
     - "Workshop"              # e.g., Conference, Open Data Day, Workshop, Meetup
   actions:
     - label: "Event Page"
       url: "https://..."
       variant: "primary"
     - label: "Register"
       url: "https://..."
       variant: "dark"
   ---
   ```
   - To open a local poster/PDF from `actions` in a new tab, set `url: "assets/event-poster.png"` and `external: true`.

### 4. Dataset
1. Scaffold and edit `content/datasets/my-dataset-slug.md`:
   ```bash
   hugo new datasets/my-dataset-slug.md
   ```
   ```yaml
   ---
   title: "My Dataset Title"
   weight: 50                  # Lower weight appears earlier on /datasets/ and in RSS
   updated: "2026-12-06"       # Sets .Date for RSS and auto-formats "Updated Dec 2026" if updatedLabel is omitted
   updatedLabel: "Updated Dec 2026"
   description: "Short summary shown on the /datasets/ card and detail header."
   categories:                 # Built-in badge styles: Election, Health, Boundaries, Maps (others use teal)
     - "Maps"
   formats:
     - "CSV"
     - "GeoJSON"
   downloads:                  # Optional
     - title: "Primary file or archive"
       description: "Short description of this file or repository"
       format: "CSV"           # Optional format badge
       label: "View"           # Action label (e.g., View, GitHub, Zenodo)
       url: "https://github.com/opendatakerala/..."
   metadata:                   # All metadata rows are optional; empty keys are omitted
     publisher: "OpenDataKerala Community"
     contributors: "OpenDataKerala volunteers"
     source: "Primary data source(s)"
     license: "ODbL"
     licenseUrl: "https://opendatacommons.org/licenses/odbl/"
     formats: "CSV, GeoJSON"
     lastUpdated: "Dec 2026"
     coverage: "Kerala"
     version: "1.0.0"
     identifier: "doi:10.5281/zenodo.xxxxxxx"
     identifierUrl: "https://doi.org/10.5281/..."
     repository: "GitHub"
     repositoryUrl: "https://github.com/opendatakerala/..."
   usage: |                    # Optional
     import geopandas as gpd
     gdf = gpd.read_file("https://...")
   citation: |                 # Optional
     OpenDataKerala Community. “My Dataset Title.” https://github.com/opendatakerala/... Licensed under ODbL.
   ---

   Optional detailed overview rendered under **ABOUT THE DATASET**.
   ```
   - Detail sections (`DOWNLOAD`, `ABOUT THE DATASET`, `METADATA`, `USAGE`, `CITATION`) and their `CONTENTS` sidebar links are only rendered when populated.

### 5. Press Mentions & Homepage Override
- **In the News (`data/news.yaml`)**: Add entries with `outlet`, `date`, `title`, `image`, `imageAlt`, `url` (and optional `icon`).
- **Homepage Featured Override (`content/_index.md`)**: Set `featured: "events/wck-2026"` (or `"projects/<id>"`, `"posts/<slug>"`, or `""` for automatic selection) and optional `featured_label:`. A non-empty value in `content/_index.md` always overrides `featured: true` in individual files.

---

## Publishing & GitHub Pages

1. Commit and push changes to `main` (`public/` and `resources/` are gitignored).
2. `.github/workflows/pages.yml` builds the site with Hugo Extended `0.167.0` (`HUGO_ENVIRONMENT=production hugo --minify`) on every push to `main` (or manual workflow dispatch) and deploys `./public` to GitHub Pages (rebuilding also moves past events from *Upcoming* to *Previous*).
3. **GitHub Pages setup**:
   - In **Settings → Pages**, set **Source** to **GitHub Actions**.
   - `hugo.toml` currently targets `baseURL = "https://perpetrator1.github.io/odk.github.io/"`. If deploying to a custom domain (such as `https://opendatakerala.org/`), update `baseURL` in `hugo.toml`, set the custom domain in **Settings → Pages** (or add `static/CNAME`), and point the domain's DNS records to GitHub Pages.
