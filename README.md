# OpenDataKerala

OpenDataKerala is an open community platform dedicated to collecting, curating, and freely publishing open data about Kerala—its geography, governance, ecology, and culture.

## How Everything Works

This site is built with [Hugo](https://gohugo.io/) (`v0.126+` for Content Adapters), semantic HTML5, pure CSS filters, and a lightweight client-side search controller (`assets/js/search.js`).

### 1. Unified Content + Archetypes
- **Blog posts (`content/posts/*.md`)**: Individual Markdown articles rendered at `/posts/<slug>/` (configured via `[permalinks.page]` in `hugo.toml`) and listed on `/blog/`. `content/posts/_index.md` disables rendering `/posts/` directly; `/posts/` aliases to `/blog/`.
- **Events (`content/events/*.md`)**: Individual Markdown files with YAML front matter. `content/events/_index.md` uses Hugo `cascade` (`build: { render: never, list: always }`) so events render as cards on `/events/` (anchored at `#<id>`) without creating standalone event pages.
- **Projects (`content/projects/*.md`)**: Individual Markdown files with YAML front matter and the same `cascade` (`render: never, list: always`), rendering as cards on `/projects/` (anchored at `#<id>`).
- **Datasets (`content/datasets/*.md`)**: Individual Markdown files with YAML front matter rendered on `/datasets/` as catalog cards and as standalone dataset detail pages at `/datasets/<slug>/` (with download cards, prose overview, metadata table, usage & citation blocks, and a sticky `CONTENTS` sidebar with pure CSS `:target` highlighting).
- **Site data (`data/*.yaml`)**: Author profiles (`data/authors.yaml`) and homepage "In the News" press stories (`data/news.yaml`).
- **Archetypes (`archetypes/`)**: `posts.md`, `events.md`, `projects.md`, and `datasets.md` let you scaffold any content type with `hugo new <section>/<slug>.md`.

### 2. Content Adapters (`_content.gotmpl`)
Built-in Hugo taxonomies are disabled (`disableKinds = ["taxonomy", "term"]`). Instead, Content Adapters scan the front matter of each section's published `.md` files (skipping `draft: true` unless `-D` is passed) to pre-render static filter pages:
- `content/blog/_content.gotmpl` → `/blog/all/`, `/blog/tag/<tag>/`, `/blog/author/<author>/`, `/blog/year/<year>/`
- `content/datasets/_content.gotmpl` → `/datasets/all/`, `/datasets/category/<category>/`, `/datasets/format/<format>/`
- `content/events/_content.gotmpl` → `/events/all/`, `/events/upcoming/`, `/events/type/<type>/`, `/events/year/<year>/`
- `content/projects/_content.gotmpl` → `/projects/all/`, `/projects/tag/<tag>/`

### 3. Zero-JS Core + Progressive Search
- **Navigation & Filters**: Mobile navigation opens and closes via pure CSS (`#nav-toggle:checked` and `.nav-backdrop` in `layouts/partials/header.html`, with a tiny inline progressive handler to close on anchor clicks and `Escape`), and listing filters toggle via `#filter-toggle:checked` and exclusive `<details>` dropdowns linking to static pre-built filter pages. Note that while every tag and event type gets a static filter page, the quick-chip lists in `listing-hero.html` are curated lists (`Conference`, `Open Data Day`, `Workshop`, `Meetup` for events, and common `#Tags` for blogs/projects).
- **Search & No-JS Fallback**: Every listing page embeds pre-rendered card templates (`<template id="search-pool">`) and a query string index (`<script type="application/json" id="search-data">`) via `layouts/partials/search-scripts.html`. Typing in the search box triggers `assets/js/search.js` as an optional progressive enhancement. When JavaScript is disabled, `<noscript><style>` in `layouts/partials/head.html` hides the search box, keeps filters expanded, and exposes unpaginated `View all` archive links (`/blog/all/`, `/events/all/`, `/projects/all/`) for native browser `Ctrl+F`/`Cmd+F` lookup.

### 4. Homepage "What’s Happening" Grid (`layouts/partials/latest-grid.html`)
- **Featured Card (Left)**:
  1. If `content/_index.md` sets a manual override (`featured: "events/<id>"`, `"projects/<id>"`, or `"posts/<slug>"`), that item is shown (with optional `featured_label:`).
  2. When `featured: ""` in `content/_index.md`, it automatically picks the **newest dated item with `featured: true`** in its front matter (across posts, events, and projects with `updated:`), or falls back to the newest dated item overall.
- **Announcements Feed (Right)**: Merges all **Blog posts**, all **Events**, and any **Projects with an `updated:` date** (enabled by `[frontmatter] date = ["date", "updated", ":default"]` in `hugo.toml`), sorts newest-first (`buildFuture = true` allows upcoming events), excludes the featured item and anything with `announce: false`, and shows 3–5 items on desktop based on the featured card's media shape (and up to 6 items on mobile).

### 5. Section Featuring, Event Splitting, Project Ordering, Assets & RSS
- **Featuring via Front Matter (`featured: true`)**:
  - **Posts**: Pins the newest `featured: true` post to the **FEATURED** hero card on `/blog/` (and to the homepage when it is the newest featured item).
  - **Events**: Pins the newest `featured: true` event to **FEATURED EVENT** at the top of `/events/` (while still appearing on `/events/upcoming/` if upcoming) and to the homepage when it is the newest featured item.
  - **Projects**: Pins the lowest-`weight` `featured: true` project to **LATEST PROJECT** on `/projects/`, and to the homepage when `updated:` is also set and it is the newest featured item.
- **Upcoming vs. Previous Events (`layouts/partials/events-split.html`)**: Compares `end_date` (or `date` for single-day events) against the build date. Future/ongoing events appear under **Upcoming Events** (ascending) and `/events/upcoming/`; once their date passes, the next Hugo build moves them into **Previous Events** (descending, paginated by 8).
- **Project & Dataset Ordering**: Sorted by `weight` ascending (`100`, `200`, … on existing items; new items default to `weight: 50`).
- **Assets**: Put images in `static/assets/` and reference them as `"assets/<filename>"` in front matter (or `"/assets/<filename>"` in Markdown). `assets/css/style.css` and `assets/js/*.js` are minified and fingerprinted via Hugo Pipes.
- **RSS Feeds**: Generated at `/blog/index.xml`, `/events/index.xml`, `/projects/index.xml`, and `/datasets/index.xml` via `layouts/_default/section.rss.xml`.

---

## File Structure

```text
├── hugo.toml                  # Hugo configuration, permalinks, frontmatter dates, and outputs
├── archetypes/                # Scaffolding templates (`posts.md`, `events.md`, `projects.md`, `datasets.md`)
├── content/
│   ├── _index.md              # Homepage metadata & `featured` selector for `.latest-grid`
│   ├── blog/                  # `/blog/` section + `_content.gotmpl` filter generator
│   ├── datasets/              # `/datasets/` catalog + individual dataset detail pages
│   ├── events/                # `/events/` section, `_content.gotmpl`, and `*.md` events
│   ├── projects/              # `/projects/` section, `_content.gotmpl`, and `*.md` projects
│   └── posts/                 # Individual blog post Markdown files (`/posts/<slug>/`)
├── data/
│   ├── authors.yaml           # Author display names and avatar paths
│   └── news.yaml              # Homepage "In the News" press carousel
├── layouts/                   # Hugo templates, partials, shortcodes (`cta`), render hooks
├── assets/
│   ├── css/style.css          # Unified stylesheet (minified & fingerprinted via Hugo Pipes)
│   └── js/
│       └── search.js          # Optional progressive client-side search controller
└── static/
    ├── favicon.png            # Website favicon
    └── assets/                # SVG vectors and image assets
```

---

## Creating Content

### 1. Create a Blog Post
1. Add any post images to `static/assets/` (convention: `blog-<slug>.jpg`).
2. Scaffold the post:
   ```bash
   hugo new posts/my-post-slug.md
   ```
3. Edit `content/posts/my-post-slug.md` (must use YAML `---` front matter because `content/blog/_content.gotmpl` splits on `---`):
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
   # featured: true            # Optional: pin to top FEATURED slot on /blog/ (and homepage if newest featured)
   # announce: false           # Optional: exclude from homepage Announcements
   # draft: true               # Optional: hide from production builds (preview with -D)
   ---

   ![Alt text](/assets/blog-my-post.jpg "Optional caption")

   Write your post in Markdown here.

   {{< cta label="Visit Portal" url="https://opendatakerala.org/" variant="primary" >}}
   ```
   - **New authors**: Add an entry (`name` and `avatar`) in `data/authors.yaml` and place the avatar in `static/assets/`.
   - **Markdown extras**: Images render inside `<figure>`/`<figcaption>`, external links automatically get `target="_blank" rel="noopener"`, and `{{< cta ... >}}` renders pill action buttons (`variant="primary"` or `"dark"`).

### 2. Create or Update a Project
1. Add a project thumbnail to `static/assets/` (convention: `project-<id>.jpg`).
2. Scaffold the project:
   ```bash
   hugo new projects/my-project-id.md
   ```
   The filename (`my-project-id`) automatically becomes the card's `#id` anchor and `"projects/my-project-id"` reference (overrideable with `id:` if needed).
3. Edit `content/projects/my-project-id.md`:
   ```yaml
   ---
   title: "My Project Title"
   weight: 50                  # Controls card order on /projects/ (lower = earlier)
   # featured: true            # Optional: pin to "LATEST PROJECT" on /projects/ (and homepage if `updated:` is set)
   # updated: "2026-12-06"     # Optional: set/bump to feature update in homepage Announcements
   # announce: false           # Optional: hide from homepage Announcements even when updated is set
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
     - label: "Read Blog"      # Optional secondary button (can link to an internal post)
       url: "posts/my-post-slug/"
       variant: "dark"
   ---
   ```
   - The card title and image automatically link to `actions[0].url` unless `url:` is explicitly set.

### 3. Create an Event
1. Add an event photo or poster to `static/assets/` (convention: `event-<id>.jpg`).
2. Scaffold the event:
   ```bash
   hugo new events/my-event-2026.md
   ```
3. Edit `content/events/my-event-2026.md`:
   ```yaml
   ---
   title: "My Community Event 2026"
   date: 2026-12-20
   # end_date: "2026-12-21"    # Optional: for multi-day events
   # dateText: "20 Dec 2026 · 9:00 AM – 5:00 PM IST"  # Optional: auto-formatted if omitted
   # short_date: "20 Dec 2026"                        # Optional: concise homepage date
   location: "Full Venue Name, City"
   # featured: true            # Optional: pin to "FEATURED EVENT" on /events/ (and homepage if newest featured)
   # short_location: "Short Venue, City"              # Optional: concise homepage venue
   description: "Short event description."
   image: "assets/event-my-event-2026.jpg"
   imageAlt: "Venue or poster description"
   # poster: true              # Set true for event posters so they keep their aspect ratio instead of being square-cropped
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
   - To link a local poster/PDF in `actions`, set `url: "assets/event-poster.png"` and `external: true`.

### 4. Add a Dataset
1. Scaffold the dataset:
   ```bash
   hugo new datasets/my-dataset-slug.md
   ```
2. Edit `content/datasets/my-dataset-slug.md`:
   ```yaml
   ---
   title: "My Dataset Title"
   weight: 50                  # Controls card order on /datasets/ (lower = earlier)
   updated: "2026-12-06"       # Used for sorting/RSS and auto-formatting if updatedLabel is omitted
   updatedLabel: "Updated Dec 2026"
   description: "Short summary shown on the /datasets/ card and detail page header."
   categories:                 # Built-in styles: Election, Health, Boundaries, Maps (others fall back to teal)
     - "Maps"
   formats:
     - "CSV"
     - "GeoJSON"
   downloads:
     - title: "Primary file or archive"
       description: "Short description of this file or repository"
       format: "CSV"           # Optional format badge
       label: "View"           # Action link label (e.g., View, GitHub, Zenodo)
       url: "https://github.com/opendatakerala/..."
   metadata:
     publisher: "OpenDataKerala Community"
     contributors: "OpenDataKerala volunteers"
     source: "Primary data source(s)"
     license: "ODbL"
     licenseUrl: "https://opendatacommons.org/licenses/odbl/"
     formats: "CSV, GeoJSON"
     lastUpdated: "Dec 2026"
     coverage: "Kerala"
     version: "1.0.0"          # Optional
     identifier: "doi:10.5281/zenodo.xxxxxxx"      # Optional
     identifierUrl: "https://doi.org/10.5281/..."  # Optional
     repository: "GitHub"
     repositoryUrl: "https://github.com/opendatakerala/..."
   usage: |
     import geopandas as gpd
     gdf = gpd.read_file("https://...")
   citation: |
     OpenDataKerala Community. “My Dataset Title.” https://github.com/opendatakerala/... Licensed under ODbL.
   ---

   Write a detailed overview of the dataset here; this Markdown body renders under **ABOUT THE DATASET**.
   ```
   - Sections (`DOWNLOAD`, `ABOUT THE DATASET`, `METADATA`, `USAGE`, `CITATION`) and their `CONTENTS` sidebar links are rendered automatically when the corresponding front matter or body content is present.

### 5. Add Press Mentions & Set the Landing Page Featured Card
- **In the News (`data/news.yaml`)**: Add an entry with `outlet`, `date`, `title`, `image`, `imageAlt`, `url` (and optional `icon`).
- **Landing Page Featured Slot (`content/_index.md`)**: Edit `featured:` in `content/_index.md` to pin any event, project, or blog post on the homepage (with an optional `featured_label:` eyebrow override):
  ```yaml
  featured: "events/wck-2026"      # or "projects/<id>", "posts/<slug>", or "" for auto
  # featured_label: "UPCOMING EVENT"
  ```
  - When `featured: ""` is set, the homepage automatically features the newest dated item that has `featured: true` in its front matter (or the newest dated item overall).
  - Note: A non-empty `featured:` in `content/_index.md` always takes priority over `featured: true` in individual files.

---

## Publishing Workflow

1. **Scaffold & Edit**: Run `hugo new posts/<slug>.md`, `hugo new events/<id>.md`, `hugo new projects/<id>.md`, or `hugo new datasets/<slug>.md`, place images in `static/assets/`, and fill in front matter/content.
2. **Preview Locally** (includes `draft: true` and future-dated items):
   ```bash
   hugo server -D
   ```
   Check the homepage grid, `/blog/`, `/events/`, `/projects/`, `/datasets/`, dataset detail pages, filter chips/dropdowns, and search.
3. **Verify Production Build**:
   ```bash
   hugo --cleanDestinationDir --minify
   ```
   This builds the static site into `public/` (both `public/` and `resources/` are gitignored).
4. **Commit & Deploy**: Commit and push your changes to `main`. GitHub Actions builds and publishes the site automatically (rebuilding also transitions past events from *Upcoming* to *Previous*).

### GitHub Pages Setup

The workflow in `.github/workflows/pages.yml` deploys the site on every push to `main` and can also be run manually from the Actions tab. To enable it:

1. In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**.
2. Keep the custom domain set to `opendatakerala.org`. The `static/CNAME` file is copied into each published build.
3. Ensure the domain's DNS records point to GitHub Pages.
