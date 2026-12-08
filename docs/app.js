// Power BI-style interactive data model & cross-filtering for DevOps Capstone Project

const USER_STORIES = [
  {
    id: "US-01",
    title: "Create an Account (POST /accounts)",
    pipeline: "Sprint Backlog",
    size: "M",
    points: 5,
    labels: ["enhancement", "API"],
    sprintReady: true
  },
  {
    id: "US-02",
    title: "Read an Account (GET /accounts/<id>)",
    pipeline: "Sprint Backlog",
    size: "M",
    points: 5,
    labels: ["enhancement", "API"],
    sprintReady: true
  },
  {
    id: "US-03",
    title: "Update an Account (PUT /accounts/<id>)",
    pipeline: "Sprint Backlog",
    size: "M",
    points: 5,
    labels: ["enhancement", "API"],
    sprintReady: true
  },
  {
    id: "US-04",
    title: "Delete an Account (DELETE /accounts/<id>)",
    pipeline: "Sprint Backlog",
    size: "S",
    points: 3,
    labels: ["enhancement", "API"],
    sprintReady: true
  },
  {
    id: "US-05",
    title: "List all Accounts (GET /accounts)",
    pipeline: "Product Backlog",
    size: "L",
    points: 8,
    labels: ["enhancement", "API"],
    sprintReady: true
  },
  {
    id: "US-06",
    title: "Automate CI/CD & Security Headers",
    pipeline: "Product Backlog",
    size: "XL",
    points: 13,
    labels: ["technical debt", "CI/CD"],
    sprintReady: true
  },
  {
    id: "US-07",
    title: "Deploy Microservice to Kubernetes / OpenShift",
    pipeline: "Icebox",
    size: "XL",
    points: 13,
    labels: ["technical debt", "CI/CD"],
    sprintReady: false
  }
];

const API_ROUTES = [
  { method: "GET", path: "/health", op: "Health Check", status: "Implemented" },
  { method: "GET", path: "/", op: "Service Index Metadata", status: "Implemented" },
  { method: "POST", path: "/accounts", op: "Create a New Account", status: "Implemented" },
  { method: "GET", path: "/accounts", op: "List All Accounts", status: "Pending (TDD)" },
  { method: "GET", path: "/accounts/<id>", op: "Read an Account", status: "Pending (TDD)" },
  { method: "PUT", path: "/accounts/<id>", op: "Update an Account", status: "Pending (TDD)" },
  { method: "DELETE", path: "/accounts/<id>", op: "Delete an Account", status: "Pending (TDD)" }
];

const ACCOUNT_MODEL = [
  { field: "id", type: "Integer", optional: "False", notes: "Primary Key, auto-generated" },
  { field: "name", type: "String(64)", optional: "False", notes: "Customer full name" },
  { field: "email", type: "String(64)", optional: "False", notes: "Customer email address" },
  { field: "address", type: "String(256)", optional: "False", notes: "Customer mailing address" },
  { field: "phone_number", type: "String(32)", optional: "True", notes: "Nullable contact phone" },
  { field: "date_joined", type: "Date", optional: "False", notes: "Defaults to date.today()" }
];

const TOOLCHAIN_ITEMS = [
  { title: "service/ (Flask MVC)", desc: "models.py (Account + PersistentBase), routes.py (REST API), config.py, common/ handlers." },
  { title: "tests/ (TDD Suite)", desc: "test_routes.py, test_models.py, test_cli_commands.py, factories.py targeting 95% coverage." },
  { title: "tekton/ (CI/CD)", desc: "pipeline.yaml, tasks.yaml, pvc.yaml for automated lint, unit test, build, and deploy." },
  { title: "deploy/ & K3D", desc: "Kubernetes manifests, postgresql-ephemeral-template.json, Makefile cluster targets." },
  { title: ".devcontainer/", desc: "VS Code Remote Container Dockerfile & devcontainer.json for local parity." },
  { title: ".github/ (Pages & Issues)", desc: "ISSUE_TEMPLATE/user-story.md & GitHub Pages Power BI-style project report." }
];

const DEFAULT_CHECKLIST = [
  { q: "Q1", req: "Used starter template, cloned & named devops-capstone-project", artifact: "ChrisDamian/devops-capstone-project", status: "Completed" },
  { q: "Q2", req: "GitHub repository visibility set to Public", artifact: "GitHub Repo Settings", status: "Completed" },
  { q: "Q3", req: "Project repository setup & details added in README.md", artifact: "README.md", status: "Completed" },
  { q: "Q4", req: "Created user story template in GitHub (user-story.md)", artifact: ".github/ISSUE_TEMPLATE/user-story.md", status: "Completed" },
  { q: "Q5", req: "Assembled Product Backlog (7 user stories) in New Issues", artifact: "planning-userstories-done.png", status: "Action Required" },
  { q: "Q6", req: "Prioritized stories to Product Backlog & Icebox", artifact: "planning-productbacklog-done.png", status: "Action Required" },
  { q: "Q7", req: "Created 'technical debt' label & tagged stories (sprint ready)", artifact: "planning-labels-done.png", status: "Action Required" },
  { q: "Q8", req: "Assigned story points (3, 5, 8, 13 = S, M, L, XL)", artifact: "Kanban Story Points", status: "Completed" },
  { q: "Q9", req: "Built first sprint in Kanban board & saved screenshot", artifact: "planning-kanban-done.png", status: "Action Required" },
  { q: "Q10", req: "Submitted GitHub repository URL", artifact: "https://github.com/ChrisDamian/devops-capstone-project", status: "Completed" }
];

const SCREENSHOTS = [
  { file: "planning-userstories-done.jpeg (.png)", question: "Question 5", desc: "Kanban board showing the 7 Customer Accounts user stories listed in the New Issues pipeline." },
  { file: "planning-productbacklog-done.jpeg (.png)", question: "Question 6", desc: "Kanban board showing stories prioritized from New Issues into Product Backlog and Icebox." },
  { file: "planning-labels-done.jpeg (.png)", question: "Question 7", desc: "Kanban board showing stories tagged with 'technical debt' and other labels, making them sprint ready." },
  { file: "planning-kanban-done.jpeg (.png)", question: "Question 9", desc: "Kanban board showing the first sprint built with user stories in their respective pipelines." }
];

const SIZE_COLORS = {
  S: "#01b8aa",
  M: "#3599b8",
  L: "#f2c811",
  XL: "#fd625e"
};

const PIPELINE_COLORS = {
  "Sprint Backlog": "#01b8aa",
  "Product Backlog": "#3599b8",
  "Icebox": "#f2c811",
  "New Issues": "#8b5cf6"
};

// State
const filters = {
  pipeline: "All",
  size: "All",
  label: "All",
  checklist: "All"
};

let checklistState = loadChecklistState();

function loadChecklistState() {
  try {
    const saved = localStorage.getItem("devops_capstone_checklist_v1");
    if (saved) return JSON.parse(saved);
  } catch (e) {
    // ignore storage errors
  }
  return DEFAULT_CHECKLIST.map(item => ({ ...item }));
}

function saveChecklistState() {
  try {
    localStorage.setItem("devops_capstone_checklist_v1", JSON.stringify(checklistState));
  } catch (e) {
    // ignore storage errors
  }
}

function getFilteredStories() {
  return USER_STORIES.filter(story => {
    if (filters.pipeline !== "All" && story.pipeline !== filters.pipeline) return false;
    if (filters.size !== "All" && story.size !== filters.size) return false;
    if (filters.label !== "All" && !story.labels.includes(filters.label)) return false;
    return true;
  });
}

function getFilteredChecklist() {
  return checklistState.filter(item => {
    if (filters.checklist !== "All" && item.status !== filters.checklist) return false;
    return true;
  });
}

function renderSlicers() {
  const pipelines = ["All", "Sprint Backlog", "Product Backlog", "Icebox"];
  const sizes = ["All", "S", "M", "L", "XL"];
  const labels = ["All", "enhancement", "technical debt", "API", "CI/CD"];
  const statuses = ["All", "Completed", "Action Required"];

  buildSlicerGroup("slicerPipeline", pipelines, filters.pipeline, val => {
    filters.pipeline = val;
    renderAll();
  });

  buildSlicerGroup("slicerPoints", sizes.map(s => ({
    value: s,
    label: s === "All" ? "All" : `${s} (${{ S: 3, M: 5, L: 8, XL: 13 }[s]})`
  })), filters.size, val => {
    filters.size = val;
    renderAll();
  });

  buildSlicerGroup("slicerLabel", labels, filters.label, val => {
    filters.label = val;
    renderAll();
  });

  buildSlicerGroup("slicerChecklist", statuses, filters.checklist, val => {
    filters.checklist = val;
    renderAll();
  });
}

function buildSlicerGroup(containerId, items, activeVal, onSelect) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  items.forEach(item => {
    const val = typeof item === "string" ? item : item.value;
    const label = typeof item === "string" ? item : item.label;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slicer-chip" + (activeVal === val ? " active" : "");
    btn.textContent = label;
    btn.addEventListener("click", () => onSelect(val));
    container.appendChild(btn);
  });
}

function renderFilterBadge(stories) {
  const active = [];
  if (filters.pipeline !== "All") active.push(`Pipeline: ${filters.pipeline}`);
  if (filters.size !== "All") active.push(`Size: ${filters.size}`);
  if (filters.label !== "All") active.push(`Label: ${filters.label}`);
  if (filters.checklist !== "All") active.push(`Lab: ${filters.checklist}`);

  const badge = document.getElementById("activeFilterBadge");
  const text = document.getElementById("filterSummaryText");
  if (active.length === 0) {
    badge.classList.remove("filtered");
    text.textContent = "All Data (No Filters)";
  } else {
    badge.classList.add("filtered");
    text.textContent = active.join(" | ");
  }

  document.getElementById("rowCountStatus").textContent =
    `Showing ${stories.length} of ${USER_STORIES.length} user stories`;
}

function renderOverview(stories) {
  const totalPoints = stories.reduce((sum, s) => sum + s.points, 0);
  const sprintPoints = stories.filter(s => s.pipeline === "Sprint Backlog").reduce((sum, s) => sum + s.points, 0);
  const techDebtCount = stories.filter(s => s.labels.includes("technical debt")).length;
  const readyCount = stories.filter(s => s.sprintReady).length;

  const kpis = [
    { label: "User Stories", value: stories.length, sub: "Customer Accounts microservice", cls: "" },
    { label: "Total Story Points", value: totalPoints, sub: "Scale: 3, 5, 8, 13", cls: "gold" },
    { label: "Sprint 1 Points", value: sprintPoints, sub: "Committed to Sprint Backlog", cls: "blue" },
    { label: "Technical Debt", value: techDebtCount, sub: "Tagged 'technical debt'", cls: "coral" },
    { label: "Sprint Ready", value: `${readyCount}/${stories.length}`, sub: "Labeled & estimated", cls: "purple" }
  ];

  renderKpiRow("overviewKpis", kpis);
  renderPipelineBarChart(stories);
  renderSizeDonutChart(stories);
  renderStoriesTable(stories);
}

function renderKpiRow(containerId, kpis) {
  const el = document.getElementById(containerId);
  el.innerHTML = kpis.map(k => `
    <div class="kpi-card ${k.cls}">
      <span class="kpi-label">${k.label}</span>
      <span class="kpi-value">${k.value}</span>
      <span class="kpi-sub">${k.sub}</span>
    </div>
  `).join("");
}

function renderPipelineBarChart(stories) {
  const pipelines = ["Sprint Backlog", "Product Backlog", "Icebox"];
  const grouped = pipelines.map(p => {
    const matching = stories.filter(s => s.pipeline === p);
    return {
      name: p,
      points: matching.reduce((sum, s) => sum + s.points, 0),
      count: matching.length
    };
  });
  const maxPoints = Math.max(...grouped.map(g => g.points), 1);

  const container = document.getElementById("chartPipelinePoints");
  container.innerHTML = `<div class="bar-list"></div>`;
  const list = container.querySelector(".bar-list");

  grouped.forEach(g => {
    const row = document.createElement("div");
    row.className = "bar-row" + (filters.pipeline === g.name ? " selected" : "");
    row.title = `Click to filter by ${g.name}`;
    const pct = Math.round((g.points / maxPoints) * 100);
    row.innerHTML = `
      <span class="bar-label">${g.name}</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${pct}%; background:${PIPELINE_COLORS[g.name] || "#01b8aa"}"></div>
      </div>
      <span class="bar-val">${g.points} pts (${g.count})</span>
    `;
    row.addEventListener("click", () => {
      filters.pipeline = filters.pipeline === g.name ? "All" : g.name;
      renderAll();
    });
    list.appendChild(row);
  });
}

function renderSizeDonutChart(stories) {
  const sizes = ["S", "M", "L", "XL"];
  const counts = sizes.map(sz => ({
    size: sz,
    count: stories.filter(s => s.size === sz).length,
    points: stories.filter(s => s.size === sz).reduce((sum, s) => sum + s.points, 0)
  }));
  const total = counts.reduce((sum, c) => sum + c.count, 0) || 1;

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const segments = counts.map(c => {
    const frac = c.count / total;
    const dash = frac * circumference;
    const seg = `
      <circle
        cx="85" cy="85" r="${radius}"
        fill="transparent"
        stroke="${SIZE_COLORS[c.size]}"
        stroke-width="24"
        stroke-dasharray="${dash} ${circumference - dash}"
        stroke-dashoffset="${-offset}"
      />
    `;
    offset += dash;
    return seg;
  }).join("");

  const container = document.getElementById("chartSizeDonut");
  container.innerHTML = `
    <svg class="donut-svg" viewBox="0 0 170 170" role="img" aria-label="Story size donut chart">
      <circle cx="85" cy="85" r="${radius}" fill="transparent" stroke="var(--border-color)" stroke-width="24" />
      ${segments}
      <text x="85" y="81" text-anchor="middle" fill="var(--text-primary)" font-size="22" font-weight="700">${stories.length}</text>
      <text x="85" y="99" text-anchor="middle" fill="var(--text-muted)" font-size="11">Stories</text>
    </svg>
    <div class="donut-legend" id="donutLegend"></div>
  `;

  const legend = document.getElementById("donutLegend");
  counts.forEach(c => {
    const item = document.createElement("div");
    item.className = "legend-item" + (filters.size === c.size ? " selected" : "");
    item.innerHTML = `
      <span class="legend-left">
        <span class="legend-swatch" style="background:${SIZE_COLORS[c.size]}"></span>
        <span>Size ${c.size}</span>
      </span>
      <strong>${c.count} (${c.points} pts)</strong>
    `;
    item.addEventListener("click", () => {
      filters.size = filters.size === c.size ? "All" : c.size;
      renderAll();
    });
    legend.appendChild(item);
  });
}

function renderStoriesTable(stories) {
  const tbody = document.querySelector("#storiesTable tbody");
  tbody.innerHTML = stories.map(s => `
    <tr>
      <td><strong>${s.id}</strong></td>
      <td>${s.title}</td>
      <td><span class="badge badge-blue">${s.pipeline}</span></td>
      <td>${s.size}</td>
      <td><strong>${s.points}</strong></td>
      <td>${s.labels.map(l => `<span class="badge ${l === "technical debt" ? "badge-coral" : "badge-slate"}">${l}</span>`).join(" ")}</td>
      <td><span class="badge ${s.sprintReady ? "badge-teal" : "badge-gold"}">${s.sprintReady ? "Ready" : "Icebox"}</span></td>
    </tr>
  `).join("");
}

function renderArchitecturePage() {
  const implemented = API_ROUTES.filter(r => r.status === "Implemented").length;
  const pending = API_ROUTES.length - implemented;

  renderKpiRow("archKpis", [
    { label: "Account Fields", value: ACCOUNT_MODEL.length, sub: "SQLAlchemy model columns", cls: "" },
    { label: "Implemented Routes", value: `${implemented}/${API_ROUTES.length}`, sub: "/, /health, POST /accounts", cls: "blue" },
    { label: "TDD Backlog Routes", value: pending, sub: "LIST, READ, UPDATE, DELETE", cls: "gold" },
    { label: "Coverage Target", value: "95%", sub: "Required by README.md", cls: "purple" }
  ]);

  document.querySelector("#routesTable tbody").innerHTML = API_ROUTES.map(r => `
    <tr>
      <td><span class="badge badge-slate">${r.method}</span></td>
      <td><code>${r.path}</code></td>
      <td>${r.op}</td>
      <td><span class="badge ${r.status === "Implemented" ? "badge-teal" : "badge-gold"}">${r.status}</span></td>
    </tr>
  `).join("");

  document.querySelector("#modelTable tbody").innerHTML = ACCOUNT_MODEL.map(m => `
    <tr>
      <td><code>${m.field}</code></td>
      <td>${m.type}</td>
      <td>${m.optional}</td>
      <td>${m.notes}</td>
    </tr>
  `).join("");

  document.getElementById("toolchainGrid").innerHTML = TOOLCHAIN_ITEMS.map(t => `
    <div class="tool-box">
      <h4>${t.title}</h4>
      <p>${t.desc}</p>
    </div>
  `).join("");
}

function renderChecklistPage() {
  const doneCount = checklistState.filter(c => c.status === "Completed").length;
  const pct = Math.round((doneCount / checklistState.length) * 100);
  const filtered = getFilteredChecklist();

  renderKpiRow("checklistKpis", [
    { label: "Total Questions", value: checklistState.length, sub: "IBM DevOps Capstone Lab", cls: "" },
    { label: "Verified Complete", value: doneCount, sub: `${pct}% readiness`, cls: "blue" },
    { label: "Action Required", value: checklistState.length - doneCount, sub: "Kanban screenshots pending", cls: "gold" },
    { label: "Required Screenshots", value: SCREENSHOTS.length, sub: "Q5, Q6, Q7, Q9 deliverables", cls: "coral" }
  ]);

  const tbody = document.querySelector("#checklistTable tbody");
  tbody.innerHTML = "";
  filtered.forEach(item => {
    const tr = document.createElement("tr");
    const isDone = item.status === "Completed";
    tr.innerHTML = `
      <td><strong>${item.q}</strong></td>
      <td>${item.req}</td>
      <td><code>${item.artifact}</code></td>
      <td>
        <span class="badge status-toggle ${isDone ? "badge-teal" : "badge-gold"}" title="Click to toggle status">
          ${item.status}
        </span>
      </td>
    `;
    tr.querySelector(".status-toggle").addEventListener("click", () => {
      const target = checklistState.find(c => c.q === item.q);
      if (target) {
        target.status = target.status === "Completed" ? "Action Required" : "Completed";
        saveChecklistState();
        renderChecklistPage();
      }
    });
    tbody.appendChild(tr);
  });

  document.getElementById("screenshotsList").innerHTML = SCREENSHOTS.map(s => `
    <div class="screenshot-item">
      <div class="screenshot-top">
        <code>${s.file}</code>
        <span class="badge badge-blue">${s.question}</span>
      </div>
      <p>${s.desc}</p>
    </div>
  `).join("");
}

function initTabsAndControls() {
  document.querySelectorAll(".pbi-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".pbi-tab").forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".report-page").forEach(p => p.classList.remove("active"));

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.getElementById(tab.dataset.page).classList.add("active");
    });
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    filters.pipeline = "All";
    filters.size = "All";
    filters.label = "All";
    filters.checklist = "All";
    renderAll();
  });

  const themeBtn = document.getElementById("toggleThemeBtn");
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-canvas");
    themeBtn.textContent = document.body.classList.contains("dark-canvas")
      ? "Light Canvas"
      : "Dark Canvas";
  });
}

function renderAll() {
  const stories = getFilteredStories();
  renderSlicers();
  renderFilterBadge(stories);
  renderOverview(stories);
  renderArchitecturePage();
  renderChecklistPage();
}

document.addEventListener("DOMContentLoaded", () => {
  initTabsAndControls();
  renderAll();
});
