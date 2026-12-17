(() => {
  "use strict";

  const controls = document.querySelector(".listing-controls[data-listing]");
  const pool = document.getElementById("search-pool");
  const dataEl = document.getElementById("search-data");
  if (!controls || !pool || !dataEl) return;

  let queries;
  try {
    queries = JSON.parse(dataEl.textContent);
  } catch {
    return;
  }

  const TYPES = {
    events: [
      "main.listing-main .events-section:last-of-type .event-list",
      "[aria-labelledby='featured-event-heading'], [aria-labelledby='upcoming-events-heading'], #previous-events-heading",
      "events",
    ],
    projects: [".projects-grid", "[aria-labelledby='latest-project-heading'], #archive-projects-heading", "projects"],
    datasets: [".dataset-list", ".datasets-more", "datasets"],
    blogs: [".section--blog .post-list", ".section--blog .featured", "blog posts"],
  };

  const cfg = TYPES[controls.dataset.listing];
  const listEl = cfg && document.querySelector(cfg[0]);
  if (!listEl) return;

  const input = controls.querySelector(".listing-search__input");
  const clearBtn = controls.querySelector(".listing-search__clear");
  const filterToggle = controls.querySelector(".filter-toggle");
  const hideEls = cfg[1] ? [...document.querySelectorAll(`${cfg[1]}, .pagination`)] : [];
  const initialNodes = Array.from(listEl.children);
  const poolNodes = Array.from(pool.content.children);

  const emptyEl = document.createElement("div");
  emptyEl.className = "listing-empty";
  emptyEl.innerHTML = `<p>No matching ${cfg[2]} found.</p><button type="button" class="listing-empty__reset">Clear search</button>`;

  const norm = (v) =>
    String(v ?? "")
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .trim();

  const haystack = queries.map(norm);

  // Keep matched cards mounted in place so Safari does not flash or re-load images per keystroke.
  const syncNodes = (next) => {
    const cur = listEl.children;
    if (cur.length === next.length && next.every((n, i) => cur[i] === n)) return;
    const keep = new Set(next);
    Array.from(cur).forEach((el) => { if (!keep.has(el)) el.remove(); });
    next.forEach((el, i) => { if (cur[i] !== el) listEl.insertBefore(el, cur[i] || null); });
  };

  const syncURL = () => {
    if (location.protocol === "file:") return;
    try {
      const q = input.value.trim();
      const p = new URLSearchParams(location.search);
      if (q) p.set("q", q);
      else p.delete("q");
      const qs = p.toString();
      const next = location.pathname + (qs ? `?${qs}` : "") + location.hash;
      if (next !== location.pathname + location.search + location.hash) history.replaceState(null, "", next);
    } catch {}
  };

  const apply = (updateURL = true) => {
    const q = norm(input.value);
    const active = Boolean(q);
    clearBtn.hidden = !input.value;
    if (updateURL) syncURL();
    hideEls.forEach((el) => { el.hidden = active; });

    if (!active) return syncNodes(initialNodes);
    const tokens = q.split(" ");
    const matches = poolNodes.filter((_, i) => tokens.every((t) => haystack[i].includes(t)));
    syncNodes(matches.length ? matches : [emptyEl]);
  };

  const clear = () => {
    input.value = "";
    apply();
    input.focus();
  };

  const initialQ = new URLSearchParams(location.search).get("q");
  if (initialQ) {
    input.value = initialQ;
    apply(false);
  }

  input.addEventListener("input", () => apply());
  clearBtn.addEventListener("click", clear);
  listEl.addEventListener("click", (e) => {
    if (e.target.closest(".listing-empty__reset")) clear();
  });
  controls.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (e.target === input && input.value) {
      e.preventDefault();
      clear();
    } else if (filterToggle?.checked) {
      filterToggle.checked = false;
      filterToggle.focus();
    }
  });
})();
