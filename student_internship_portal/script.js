const internships = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "PixelCraft Studio",
    domain: "Web Development",
    type: "Remote",
    location: "India · Remote",
    duration: "3 months",
    stipend: "₹8,000 / month",
    amount: 8000,
    skills: ["HTML", "CSS", "JavaScript"],
    description:
      "Work with the product team to build polished, responsive interfaces and improve the user experience of real web products.",
    requirements: [
      "Good understanding of HTML, CSS and JavaScript",
      "Responsive design fundamentals",
      "Portfolio or personal projects are a plus",
    ],
    color: "#eee8ff",
    logo: "P",
    featured: true,
  },
  {
    id: 2,
    title: "UI/UX Design Intern",
    company: "DesignNest",
    domain: "UI/UX Design",
    type: "Hybrid",
    location: "Bengaluru, India",
    duration: "4 months",
    stipend: "₹12,000 / month",
    amount: 12000,
    skills: ["Figma", "Wireframes", "Prototyping"],
    description:
      "Help research user needs, design intuitive user journeys, and create interactive prototypes for upcoming features.",
    requirements: [
      "Basic design principles and visual hierarchy",
      "Familiarity with Figma",
      "Curiosity about user research",
    ],
    color: "#ffe9ef",
    logo: "D",
    featured: true,
  },
  {
    id: 3,
    title: "Data Science Intern",
    company: "Nexora Analytics",
    domain: "Data Science",
    type: "Remote",
    location: "India · Remote",
    duration: "6 months",
    stipend: "₹15,000 / month",
    amount: 15000,
    skills: ["Python", "SQL", "Pandas"],
    description:
      "Support data exploration and analysis, prepare datasets, and help the team communicate insights through visual reports.",
    requirements: [
      "Python basics and SQL",
      "Interest in data analysis",
      "Basic statistics knowledge",
    ],
    color: "#e4f5ee",
    logo: "N",
    featured: true,
  },
  {
    id: 4,
    title: "Digital Marketing Intern",
    company: "GrowthOrbit",
    domain: "Marketing",
    type: "On-site",
    location: "Delhi, India",
    duration: "3 months",
    stipend: "₹7,000 / month",
    amount: 7000,
    skills: ["SEO", "Content", "Analytics"],
    description:
      "Assist with digital campaigns, content planning, search optimization, and campaign performance reporting.",
    requirements: [
      "Strong written communication",
      "Interest in social media and SEO",
      "Analytical mindset",
    ],
    color: "#fff0dd",
    logo: "G",
  },
  {
    id: 5,
    title: "JavaScript Developer Intern",
    company: "CodeBloom Labs",
    domain: "Web Development",
    type: "Hybrid",
    location: "Pune, India",
    duration: "3 months",
    stipend: "₹10,000 / month",
    amount: 10000,
    skills: ["JavaScript", "DOM", "Git"],
    description:
      "Build interactive web features, collaborate through Git, and learn practical frontend development workflows.",
    requirements: [
      "JavaScript fundamentals",
      "DOM manipulation",
      "Basic Git and GitHub knowledge",
    ],
    color: "#e6efff",
    logo: "C",
  },
  {
    id: 6,
    title: "Cybersecurity Intern",
    company: "ShieldStack",
    domain: "Cybersecurity",
    type: "Remote",
    location: "India · Remote",
    duration: "5 months",
    stipend: "₹9,000 / month",
    amount: 9000,
    skills: ["Networking", "Linux", "Security"],
    description:
      "Learn security monitoring, assist with vulnerability assessments, and document practical security findings.",
    requirements: [
      "Networking fundamentals",
      "Basic Linux commands",
      "Ethical and responsible approach",
    ],
    color: "#e9e8ff",
    logo: "S",
  },
  {
    id: 7,
    title: "React UI Intern",
    company: "LaunchPad Tech",
    domain: "Web Development",
    type: "Remote",
    location: "India · Remote",
    duration: "2 months",
    stipend: "₹6,000 / month",
    amount: 6000,
    skills: ["HTML", "CSS", "React"],
    description:
      "Help create reusable UI components and responsive pages while learning team-based product development.",
    requirements: [
      "HTML and CSS fundamentals",
      "JavaScript basics",
      "Willingness to learn React",
    ],
    color: "#e5f5f4",
    logo: "L",
  },
  {
    id: 8,
    title: "Product Design Intern",
    company: "Mosaic Digital",
    domain: "UI/UX Design",
    type: "On-site",
    location: "Mumbai, India",
    duration: "4 months",
    stipend: "₹14,000 / month",
    amount: 14000,
    skills: ["Figma", "Design Systems", "UX"],
    description:
      "Contribute to product design systems, user flows, and high-fidelity mockups for digital experiences.",
    requirements: [
      "Figma or similar design tool",
      "Design portfolio preferred",
      "Collaborative mindset",
    ],
    color: "#ffebdf",
    logo: "M",
  },
  {
    id: 9,
    title: "Business Data Intern",
    company: "InsightBridge",
    domain: "Data Science",
    type: "Hybrid",
    location: "Hyderabad, India",
    duration: "3 months",
    stipend: "₹11,000 / month",
    amount: 11000,
    skills: ["Excel", "SQL", "Reports"],
    description:
      "Help transform business data into clear reports, dashboards, and actionable insights for stakeholders.",
    requirements: [
      "Excel and spreadsheet skills",
      "Basic SQL is useful",
      "Attention to detail",
    ],
    color: "#e7edff",
    logo: "I",
  },
];
const STORE = {
  apps: "internhub_applications_v1",
  saved: "internhub_saved_v1",
};
let applications = readStore(STORE.apps, []),
  saved = readStore(STORE.saved, []);
const $ = (id) => document.getElementById(id);
function readStore(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
function writeStore() {
  localStorage.setItem(STORE.apps, JSON.stringify(applications));
  localStorage.setItem(STORE.saved, JSON.stringify(saved));
}
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2400);
}
function updateStats() {
  $("stat-open").textContent = internships.length;
  $("stat-applied").textContent = applications.length;
  $("stat-shortlisted").textContent = applications.filter(
    (a) => a.status === "Shortlisted",
  ).length;
  $("nav-app-count").textContent = applications.length;
}
function filteredJobs() {
  let q = $("search").value.toLowerCase().trim(),
    domain = $("domain-filter").value,
    type = $("type-filter").value,
    view = document.body.dataset.view || "discover";
  let jobs = internships.filter(
    (j) =>
      (!q ||
        [j.title, j.company, j.domain, j.skills.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(q)) &&
      (!domain || j.domain === domain) &&
      (!type || j.type === type),
  );
  if (view === "saved") jobs = jobs.filter((j) => saved.includes(j.id));
  if ($("sort-filter").value === "newest") jobs.reverse();
  if ($("sort-filter").value === "stipend")
    jobs.sort((a, b) => b.amount - a.amount);
  if ($("sort-filter").value === "featured" && view === "discover")
    jobs.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  return jobs;
}
function render() {
  updateStats();
  let view = document.body.dataset.view || "discover";
  $("page-title").innerHTML =
    view === "applications"
      ? "Track your <span>progress.</span>"
      : view === "saved"
        ? "Your saved <span>opportunities.</span>"
        : "Find your <span>next internship.</span>";
  $("page-subtitle").textContent =
    view === "applications"
      ? "Keep an eye on your internship application journey."
      : view === "saved"
        ? "Your bookmarked roles, ready whenever you are."
        : "Explore opportunities that match your skills and career goals.";
  $("breadcrumb-current").textContent =
    view === "applications"
      ? "My applications"
      : view === "saved"
        ? "Saved internships"
        : "Discover";
  $("listing-title").textContent =
    view === "applications"
      ? "Your applications"
      : view === "saved"
        ? "Saved internships"
        : "Recommended for you";
  $("search-panel")?.classList.toggle("hidden", view === "applications");
  $("search").parentElement.parentElement.classList.toggle(
    "hidden",
    view === "applications",
  );
  $("sort-filter").classList.toggle("hidden", view === "applications");
  $("empty-state").classList.add("hidden");
  if (view === "applications") {
    renderApplications();
    return;
  }
  let jobs = filteredJobs();
  $("result-count").textContent = jobs.length;
  $("internship-grid").innerHTML = jobs.map(jobCard).join("");
  $("empty-state").classList.toggle("hidden", jobs.length > 0);
  $("internship-grid").classList.toggle("hidden", jobs.length === 0);
}
function jobCard(j) {
  let isSaved = saved.includes(j.id);
  return `<article class="job-card"><div class="job-top"><div class="company-logo" style="background:${j.color};color:#594d86">${j.logo}</div><button class="save-btn ${isSaved ? "saved" : ""}" data-save="${j.id}" aria-label="${isSaved ? "Remove saved internship" : "Save internship"}">${isSaved ? "♥" : "♡"}</button></div><h3>${j.title}</h3><div class="company">${j.company}</div><div class="tags"><span class="tag domain">${j.domain}</span><span class="tag">${j.type}</span></div><div class="job-meta"><span>◷ ${j.duration}</span><span>⌖ ${j.location}</span></div><div class="job-footer"><div class="stipend">${j.stipend}<small>Stipend</small></div><button class="details-btn" data-details="${j.id}">View details ↗</button></div></article>`;
}
function renderApplications() {
  let grid = $("internship-grid");
  grid.classList.remove("hidden");
  $("empty-state").classList.toggle("hidden", applications.length > 0);
  $("result-count").textContent = applications.length;
  grid.innerHTML = applications.length
    ? applications
        .map((a) => {
          let j = internships.find((x) => x.id === a.jobId);
          return `<div class="application-row"><div class="company-logo" style="background:${j?.color || "#eee"}">${j?.logo || "?"}</div><div><strong>${j?.title || a.title}</strong><small>${j?.company || "Company"} · Applied ${a.date}</small></div><span class="app-status">${a.status}</span></div>`;
        })
        .join("")
    : `<div></div>`;
}
function openModal(content) {
  $("modal-content").innerHTML = content;
  $("modal-backdrop").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  $("modal-backdrop").classList.add("hidden");
  document.body.style.overflow = "";
}
function showDetails(id) {
  let j = internships.find((x) => x.id === id);
  if (!j) return;
  let already = applications.some((a) => a.jobId === id);
  openModal(
    `<div class="company-logo" style="background:${j.color};color:#594d86">${j.logo}</div><h2 id="modal-title">${j.title}</h2><div class="company">${j.company} · ${j.location}</div><div class="tags"><span class="tag domain">${j.domain}</span><span class="tag">${j.type}</span><span class="tag">${j.duration}</span></div><p>${j.description}</p><h4>Skills you'll use</h4><div class="tags">${j.skills.map((s) => `<span class="tag">${s}</span>`).join("")}</div><h4>What we're looking for</h4><ul>${j.requirements.map((r) => `<li>${r}</li>`).join("")}</ul><h4>Stipend</h4><p><strong>${j.stipend}</strong></p><div class="modal-actions"><button class="primary-btn" ${already ? "disabled" : ""} id="apply-open">${already ? "Already applied" : "Apply for internship"}</button><button class="secondary-btn" id="modal-save">${saved.includes(id) ? "♥ Saved" : "♡ Save role"}</button></div>`,
  );
  $("apply-open").addEventListener("click", () =>
    already ? toast("You have already applied.") : showApplyForm(id),
  );
  $("modal-save").addEventListener("click", () => toggleSaved(id, true));
}
function showApplyForm(id) {
  let j = internships.find((x) => x.id === id);
  openModal(
    `<h2 id="modal-title">Apply for internship</h2><p>Submit your details for <strong>${j.title}</strong> at ${j.company}.</p><form id="apply-form" class="form-grid"><label class="form-field">Full name<input name="name" required minlength="2" placeholder="Your full name"></label><label class="form-field">Email address<input name="email" type="email" required placeholder="you@example.com"></label><label class="form-field">College / University<input name="college" required placeholder="Your institution"></label><label class="form-field">Graduation year<input name="year" type="number" min="2026" max="2035" required placeholder="2029"></label><label class="form-field full">Skills relevant to this role<textarea name="skills" required placeholder="Mention your relevant skills and experience"></textarea></label><label class="form-field full">Portfolio / GitHub / LinkedIn (optional)<input name="link" type="url" placeholder="https://"></label><div class="form-field full"><button class="primary-btn" type="submit">Submit application →</button></div></form>`,
  );
  $("apply-form").addEventListener("submit", (e) => {
    e.preventDefault();
    let f = new FormData(e.target);
    applications.push({
      jobId: id,
      name: f.get("name"),
      email: f.get("email"),
      college: f.get("college"),
      year: f.get("year"),
      skills: f.get("skills"),
      link: f.get("link"),
      date: new Date().toLocaleDateString("en-IN"),
      status: "Under Review",
    });
    writeStore();
    closeModal();
    render();
    toast("Application submitted successfully!");
  });
}
function toggleSaved(id, fromModal = false) {
  if (saved.includes(id)) saved = saved.filter((x) => x !== id);
  else saved.push(id);
  writeStore();
  render();
  if (fromModal && $("modal-content")) {
    let b = $("modal-save");
    if (b) b.textContent = saved.includes(id) ? "♥ Saved" : "♡ Save role";
  }
  toast(saved.includes(id) ? "Internship saved" : "Removed from saved");
}
document.addEventListener("click", (e) => {
  let save = e.target.closest("[data-save]"),
    details = e.target.closest("[data-details]");
  if (save) toggleSaved(Number(save.dataset.save));
  if (details) showDetails(Number(details.dataset.details));
});
document.querySelectorAll(".nav-item").forEach((b) =>
  b.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-item")
      .forEach((n) => n.classList.remove("active"));
    b.classList.add("active");
    document.body.dataset.view = b.dataset.view;
    $("sidebar").classList.remove("open");
    render();
  }),
);
["search", "domain-filter", "type-filter", "sort-filter"].forEach((id) =>
  $(id).addEventListener(id === "search" ? "input" : "change", render),
);
function resetFilters() {
  $("search").value = "";
  $("domain-filter").value = "";
  $("type-filter").value = "";
  $("sort-filter").value = "featured";
  render();
}
$("clear-filters").addEventListener("click", resetFilters);
$("empty-reset").addEventListener("click", resetFilters);
$("modal-close").addEventListener("click", closeModal);
$("modal-backdrop").addEventListener("click", (e) => {
  if (e.target === $("modal-backdrop")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
$("mobile-menu").addEventListener("click", () =>
  $("sidebar").classList.toggle("open"),
);
document.body.dataset.view = "discover";
render();
