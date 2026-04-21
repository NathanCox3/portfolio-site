const projects = [
  {
    title: "Oracle SuiteFlow Automation",
    stage: "Work exp",
    summary:
      "Automated sales and purchase order lifecycles with conditional approvals, routing logic, and exception alerts.",
    tags: ["work exp", "automation", "oracle", "systems"],
    impact: "50% less manual intervention",
  },
  {
    title: "Oracle PDF Templates",
    stage: "Work exp",
    summary:
      "Designed 50+ HTML/CSS advanced PDF templates for invoices, pick/pack slips, and purchase orders.",
    tags: ["work exp", "design", "oracle", "systems"],
    impact: "$15k/year saved",
  },
  {
    title: "Oracle Data Migration",
    stage: "Work exp",
    summary:
      "Migrated 500k+ legacy records and translated messy data into a cleaner ERP instance and workflow.",
    tags: ["work exp", "data", "oracle", "systems"],
    impact: "500k+ records moved",
  },
  {
    title: "Oracle KPI Dashboards",
    stage: "Work exp",
    summary:
      "Built executive KPI dashboards and trained 100+ end users so performance and adoption stayed visible.",
    tags: ["work exp", "data", "leadership", "oracle"],
    impact: "100+ users trained",
  },
  {
    title: "Myant Testing and Validation",
    stage: "Work exp",
    summary:
      "Tested mobile and wearable tech, documented bugs, and wrote validation tooling in Python and JavaScript.",
    tags: ["work exp", "software", "hardware", "testing"],
    impact: "100+ bugs found",
  },
  {
    title: "Myant Time and Motion Study",
    stage: "Work exp",
    summary:
      "Used time and motion studies to surface workflow improvements and reduce cycle time in production.",
    tags: ["work exp", "industrial", "operations", "data"],
    impact: "11% cycle-time reduction",
  },
  {
    title: "TMU Capstone",
    stage: "Project",
    summary:
      "Reduced raw material waste, improved inventory forecasting, and tightened facility design for a storage fixtures company.",
    tags: ["project", "industrial", "research", "operations"],
    impact: "40% less waste",
  },
  {
    title: "CASI Chapter Events",
    stage: "Leadership",
    summary:
      "Organized industry-led aerospace events and built KPI-based review processes to improve chapter execution.",
    tags: ["leadership", "aerospace", "community"],
    impact: "6 industry events",
  },
  {
    title: "Earth Launch Tracker",
    stage: "Project",
    summary:
      "Launch data browser with countdowns, filters, sync scripts, and a Vercel-friendly static deployment.",
    tags: ["project", "software", "data", "web"],
    impact: "Live public tool",
  },
  {
    title: "Barbell Learning App",
    stage: "Project",
    summary:
      "Barbell-style research tool that surfaces live practitioners, classic books, and practitioner-led newsletters.",
    tags: ["project", "software", "research", "web"],
    impact: "Live public tool",
  },
  {
    title: "LinkedIn Outreach Bot",
    stage: "Project",
    summary:
      "Conservative outreach helper for finding relevant people, scoring fit, and sending follow-up reminders.",
    tags: ["project", "automation", "data", "web"],
    impact: "Playwright automation",
  },
  {
    title: "Social Media API",
    stage: "Project",
    summary:
      "File-backed social network API with auth, posts, likes, comments, feeds, search, hashtags, and notifications.",
    tags: ["project", "software", "api", "data"],
    impact: "Local API product",
  },
  {
    title: "Invoice and Receipt Parser",
    stage: "Project",
    summary:
      "Heuristic parser that extracts invoice fields, line items, and due dates from messy receipt text.",
    tags: ["project", "software", "python", "data"],
    impact: "Text to structure",
  },
  {
    title: "Social Scene Finder",
    stage: "Project",
    summary:
      "Location-based discovery tool for public events and recurring social hotspots with easy-to-scan results.",
    tags: ["project", "software", "research", "web"],
    impact: "Live public tool",
  },
  {
    title: "Robotics Certifications",
    stage: "Certification",
    summary:
      "Universal Robots, PolyScope X, risk assessment, and automation-adjacent credentials that support hardware work.",
    tags: ["certification", "robotics", "hardware"],
    impact: "7 certifications",
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Software", value: "software" },
  { label: "Automation", value: "automation" },
  { label: "Research", value: "research" },
  { label: "Industrial", value: "industrial" },
  { label: "Leadership", value: "leadership" },
  { label: "Data", value: "data" },
  { label: "Hardware", value: "hardware" },
];

const chipsEl = document.querySelector("#filter-chips");
const gridEl = document.querySelector("#projects-grid");
const countEl = document.querySelector("#project-count");
const activeFilterEl = document.querySelector("#active-filter");

let activeFilter = "all";
let searchTerm = "";

function normalize(text) {
  return text.trim().toLowerCase();
}

function matches(project) {
  const q = normalize(searchTerm);
  const filterMatch =
    activeFilter === "all" || project.tags.includes(activeFilter) || project.stage.toLowerCase() === activeFilter;
  const searchMatch =
    !q ||
    [project.title, project.summary, project.stage, ...project.tags, project.impact]
      .join(" ")
      .toLowerCase()
      .includes(q);
  return filterMatch && searchMatch;
}

function renderChips() {
  chipsEl.innerHTML = filters
    .map(
      (filter) => `
        <button
          class="filter-chip ${filter.value === activeFilter ? "is-active" : ""}"
          type="button"
          data-filter="${filter.value}"
        >
          ${filter.label}
        </button>
      `
    )
    .join("");
}

function renderProjects() {
  const visible = projects.filter(matches);
  countEl.textContent = String(visible.length);
  activeFilterEl.textContent =
    activeFilter === "all"
      ? "All projects"
      : `${activeFilter.replace(/\b\w/g, (m) => m.toUpperCase())} projects`;

  gridEl.innerHTML = visible
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-card__topline">
            <span class="tag">${project.stage}</span>
            <span class="tag">${project.impact}</span>
          </div>
          <div class="project-card__body">
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
          </div>
          <div class="project-card__tags" aria-label="${project.title} tags">
            ${project.tags
              .map(
                (tag) => `
                  <button type="button" data-tag="${tag}">${tag}</button>
                `
              )
              .join("")}
          </div>
          <div class="project-card__foot">
            <span>${project.tags.slice(0, 2).join(" / ")}</span>
            <span class="project-card__state">Archive</span>
          </div>
        </article>
      `
    )
    .join("");
}

function refresh() {
  renderChips();
  renderProjects();
}

chipsEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  refresh();
});

gridEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tag]");
  if (!button) return;
  activeFilter = button.dataset.tag;
  refresh();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && searchTerm) {
    searchTerm = "";
    refresh();
  }
});

const searchRow = document.createElement("div");
searchRow.className = "filter-panel__row";
searchRow.innerHTML = `
  <span class="filter-label">Search</span>
  <input
    id="project-search"
    type="search"
    placeholder="Search projects, tags, or impact..."
    aria-label="Search projects"
    style="
      min-width: min(100%, 320px);
      flex: 1 1 320px;
      min-height: 42px;
      padding: 0 14px;
      border: 1px solid rgba(183, 199, 223, 0.22);
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.02);
      color: #f6fbff;
      outline: none;
      font: inherit;
    "
  />
`;

const filterPanel = document.querySelector(".filter-panel");
filterPanel.appendChild(searchRow);

const searchInput = document.querySelector("#project-search");
searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value;
  renderProjects();
});

refresh();
