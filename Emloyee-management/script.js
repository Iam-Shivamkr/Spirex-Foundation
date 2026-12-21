(() => {
  "use strict";
  const STORAGE_KEY = "peopleflow_employees_v1";
  const PAGE_SIZE = 7;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const form = $("#employeeForm");
  const modal = $("#modalBackdrop");
  let employees = loadEmployees();
  let currentPage = 1;
  let currentView = "dashboard";

  const fields = ["fullName", "email", "phone", "gender", "department", "position", "joiningDate", "salary", "status"];
  const avatarColors = [
    ["#f0eaff", "#7757db"], ["#e5f6ef", "#209a73"], ["#fff0e1", "#c78435"],
    ["#e7f1ff", "#4d88d1"], ["#ffe9ee", "#cf5d78"], ["#e9efff", "#6577c5"]
  ];

  function loadEmployees() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Unable to read employee records:", error);
      showToast("Saved data could not be loaded. Starting with an empty list.", "error");
      return [];
    }
  }
  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
      return true;
    } catch (error) {
      console.error("Unable to save employee records:", error);
      showToast("Could not save data. Your browser storage may be full or disabled.", "error");
      return false;
    }
  }
  function generateId() {
    const highest = employees.reduce((max, emp) => {
      const number = Number(String(emp.id).replace(/\D/g, ""));
      return Number.isFinite(number) ? Math.max(max, number) : max;
    }, 1000);
    return `EMP-${String(highest + 1).padStart(4, "0")}`;
  }
  function initials(name) {
    return String(name || "?").trim().split(/\s+/).slice(0, 2).map(part => part[0].toUpperCase()).join("");
  }
  function colorFor(name) {
    const index = [...String(name || "")].reduce((sum, char) => sum + char.charCodeAt(0), 0) % avatarColors.length;
    return avatarColors[index];
  }
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }
  function formatDate(date) {
    if (!date) return "—";
    const parsed = new Date(`${date}T00:00:00`);
    return Number.isNaN(parsed.getTime()) ? "—" : parsed.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }
  function statusClass(status) {
    return status === "Active" ? "status-active" : status === "On Leave" ? "status-on-leave" : "status-inactive";
  }
  function showToast(message, type = "success") {
    const container = $("#toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3600);
  }
  function getFilteredEmployees() {
    const query = $("#searchInput").value.trim().toLowerCase();
    const department = $("#departmentFilter").value;
    const status = $("#statusFilter").value;
    return employees.filter(emp => {
      const matchesQuery = !query || [emp.fullName, emp.id, emp.email].some(value => String(value || "").toLowerCase().includes(query));
      return matchesQuery && (!department || emp.department === department) && (!status || emp.status === status);
    }).sort((a, b) => b.createdAt - a.createdAt);
  }
  function renderDashboard() {
    $("#totalEmployees").textContent = employees.length;
    $("#activeEmployees").textContent = employees.filter(emp => emp.status === "Active").length;
    $("#departmentCount").textContent = new Set(employees.map(emp => emp.department)).size;
    const now = new Date();
    $("#joinedThisMonth").textContent = employees.filter(emp => {
      const date = new Date(`${emp.joiningDate}T00:00:00`);
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    }).length;
    const counts = employees.reduce((acc, emp) => {
      acc[emp.department] = (acc[emp.department] || 0) + 1;
      return acc;
    }, {});
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const stats = $("#departmentStats");
    if (!entries.length) {
      stats.innerHTML = `<div class="empty-state"><div class="empty-icon">▤</div><strong>No departments yet</strong><p>Add employees to see department distribution.</p></div>`;
    } else {
      const max = entries[0][1];
      stats.innerHTML = entries.slice(0, 6).map(([name, count]) => `
        <div class="department-row"><span class="department-label">${escapeHTML(name)}</span><span class="department-value">${count} ${count === 1 ? "person" : "people"}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.max(5, count / max * 100)}%"></div></div></div>`).join("");
    }
    const recent = [...employees].sort((a, b) => b.createdAt - a.createdAt).slice(0, 4);
    $("#recentEmployees").innerHTML = recent.length ? recent.map(emp => {
      const [bg, fg] = colorFor(emp.fullName);
      return `<div class="recent-item"><div class="person-avatar" style="background:${bg};color:${fg}">${escapeHTML(initials(emp.fullName))}</div><div class="person-info"><strong>${escapeHTML(emp.fullName)}</strong><small>${escapeHTML(emp.position)} · ${escapeHTML(emp.department)}</small></div><span class="status-badge ${statusClass(emp.status)}">${escapeHTML(emp.status)}</span></div>`;
    }).join("") : `<div class="empty-state"><div class="empty-icon">♙</div><strong>Your team starts here</strong><p>Add an employee to see them listed here.</p></div>`;
  }
  function renderDepartmentFilter() {
    const select = $("#departmentFilter");
    const current = select.value;
    const departments = [...new Set(employees.map(emp => emp.department))].sort();
    select.innerHTML = `<option value="">All departments</option>${departments.map(dep => `<option value="${escapeHTML(dep)}">${escapeHTML(dep)}</option>`).join("")}`;
    if (departments.includes(current)) select.value = current;
  }
  function renderTable() {
    renderDepartmentFilter();
    const filtered = getFilteredEmployees();
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    currentPage = Math.min(currentPage, totalPages);
    const start = (currentPage - 1) * PAGE_SIZE;
    const visible = filtered.slice(start, start + PAGE_SIZE);
    $("#employeeCountPill").textContent = filtered.length;
    $("#tableInfo").textContent = filtered.length ? `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, filtered.length)} of ${filtered.length} employees` : "Showing 0 employees";
    const body = $("#employeeTableBody");
    if (!visible.length) {
      const noEmployees = employees.length === 0;
      body.innerHTML = `<tr><td colspan="6"><div class="empty-state"><div class="empty-icon">${noEmployees ? "♙" : "⌕"}</div><strong>${noEmployees ? "No employees added yet" : "No matching employees found"}</strong><p>${noEmployees ? "Create your first employee record to get started." : "Try changing your search or filters."}</p>${noEmployees ? '<button class="btn btn-primary" data-action="add">＋ Add employee</button>' : ""}</div></td></tr>`;
    } else {
      body.innerHTML = visible.map(emp => {
        const [bg, fg] = colorFor(emp.fullName);
        return `<tr><td><div class="employee-cell"><div class="table-avatar" style="background:${bg};color:${fg}">${escapeHTML(initials(emp.fullName))}</div><div><strong>${escapeHTML(emp.fullName)}</strong><small>${escapeHTML(emp.id)} · ${escapeHTML(emp.email)}</small></div></div></td>
        <td>${escapeHTML(emp.department)}</td><td>${escapeHTML(emp.position)}</td><td>${formatDate(emp.joiningDate)}</td><td><span class="status-badge ${statusClass(emp.status)}">${escapeHTML(emp.status)}</span></td>
        <td><div class="row-actions"><button class="icon-button" title="Edit employee" aria-label="Edit ${escapeHTML(emp.fullName)}" data-action="edit" data-id="${escapeHTML(emp.id)}">✎</button><button class="icon-button delete" title="Delete employee" aria-label="Delete ${escapeHTML(emp.fullName)}" data-action="delete" data-id="${escapeHTML(emp.id)}">⌫</button></div></td></tr>`;
      }).join("");
    }
    $("#pagination").innerHTML = totalPages > 1 ? [
      `<button class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>‹</button>`,
      ...Array.from({ length: totalPages }, (_, i) => `<button class="page-btn ${currentPage === i + 1 ? "active" : ""}" data-page="${i + 1}">${i + 1}</button>`),
      `<button class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>›</button>`
    ].join("") : "";
  }
  function renderAll() { renderDashboard(); renderTable(); }
  function setView(view) {
    currentView = view;
    $("#dashboardView").classList.toggle("hidden", view !== "dashboard");
    $("#employeesView").classList.toggle("hidden", view !== "employees");
    $("#pageTitle").textContent = view === "dashboard" ? "Dashboard" : "Employees";
    $$(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === view));
    $("#sidebar").classList.remove("open");
    if (view === "employees") renderTable();
  }
  function openModal(employee = null) {
    form.reset();
    clearErrors();
    $("#editingId").value = employee?.id || "";
    $("#modalTitle").textContent = employee ? "Edit employee" : "Add employee";
    $("#modalEyebrow").textContent = employee ? "UPDATE RECORD" : "NEW RECORD";
    $(".modal-subtitle").textContent = employee ? "Update this employee's information." : "Enter the details below to create an employee profile.";
    $("#saveEmployee").innerHTML = employee ? "Save changes <span>→</span>" : "Save employee <span>→</span>";
    if (employee) fields.forEach(field => { $(`#${field}`).value = employee[field] ?? ""; });
    else $("#joiningDate").value = new Date().toISOString().slice(0, 10);
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    $("#fullName").focus();
  }
  function closeModal() { modal.classList.add("hidden"); document.body.style.overflow = ""; }
  function clearErrors() {
    $$(".field-error").forEach(error => error.textContent = "");
    $$(".form-field input, .form-field select").forEach(field => field.classList.remove("invalid"));
  }
  function setError(field, message) {
    $(`[data-error="${field}"]`).textContent = message;
    $(`#${field}`).classList.add("invalid");
  }
  function validate(data, editingId) {
    clearErrors();
    let valid = true;
    const required = ["fullName", "email", "phone", "gender", "department", "position", "joiningDate", "salary", "status"];
    required.forEach(field => {
      if (!String(data[field] ?? "").trim()) { setError(field, "This field is required."); valid = false; }
    });
    if (data.fullName.trim().length < 2) { setError("fullName", "Name must contain at least 2 characters."); valid = false; }
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { setError("email", "Enter a valid email address."); valid = false; }
    const duplicate = employees.some(emp => emp.email.toLowerCase() === data.email.toLowerCase() && emp.id !== editingId);
    if (duplicate) { setError("email", "This email is already assigned to another employee."); valid = false; }
    const phoneDigits = data.phone.replace(/\D/g, "");
    if (data.phone && (phoneDigits.length < 10 || phoneDigits.length > 15)) { setError("phone", "Enter a phone number with 10–15 digits."); valid = false; }
    if (data.salary && (!Number.isFinite(Number(data.salary)) || Number(data.salary) <= 0)) { setError("salary", "Salary must be a positive number."); valid = false; }
    if (data.joiningDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.joiningDate)) { setError("joiningDate", "Select a valid joining date."); valid = false; }
    return valid;
  }
  function submitEmployee(event) {
    event.preventDefault();
    const data = Object.fromEntries(fields.map(field => [field, $(`#${field}`).value.trim()]));
    const editingId = $("#editingId").value;
    if (!validate(data, editingId)) { showToast("Please correct the highlighted fields.", "error"); return; }
    data.salary = Number(data.salary);
    if (editingId) {
      const index = employees.findIndex(emp => emp.id === editingId);
      if (index === -1) { showToast("Employee record not found.", "error"); closeModal(); return; }
      employees[index] = { ...employees[index], ...data };
    } else {
      employees.push({ id: generateId(), ...data, createdAt: Date.now() });
    }
    if (!persist()) return;
    closeModal();
    renderAll();
    showToast(editingId ? "Employee details updated successfully." : "Employee added successfully.");
  }
  function deleteEmployee(id) {
    const employee = employees.find(emp => emp.id === id);
    if (!employee) { showToast("Employee record not found.", "error"); return; }
    if (!window.confirm(`Delete ${employee.fullName} (${employee.id})? This action cannot be undone.`)) return;
    employees = employees.filter(emp => emp.id !== id);
    if (!persist()) { employees = loadEmployees(); return; }
    renderAll();
    showToast("Employee record deleted.");
  }

  // Navigation and modal controls
  $$(".nav-item").forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
  ["addEmployeeTop", "addEmployeePage", "quickAdd"].forEach(id => $(`#${id}`).addEventListener("click", () => openModal()));
  $("#viewAllEmployees").addEventListener("click", () => setView("employees"));
  $("#mobileMenu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $("#closeModal").addEventListener("click", closeModal);
  $("#cancelModal").addEventListener("click", closeModal);
  modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.classList.contains("hidden")) closeModal(); });
  form.addEventListener("submit", submitEmployee);

  // Search, filters, pagination and row action delegation
  $("#searchInput").addEventListener("input", () => { currentPage = 1; renderTable(); });
  $("#departmentFilter").addEventListener("change", () => { currentPage = 1; renderTable(); });
  $("#statusFilter").addEventListener("change", () => { currentPage = 1; renderTable(); });
  $("#pagination").addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (!button || button.disabled) return;
    currentPage = Number(button.dataset.page);
    renderTable();
  });
  $("#employeeTableBody").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "add") openModal();
    if (button.dataset.action === "edit") {
      const employee = employees.find(emp => emp.id === button.dataset.id);
      if (employee) openModal(employee);
    }
    if (button.dataset.action === "delete") deleteEmployee(button.dataset.id);
  });

  $("#todayLabel").textContent = new Date().toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
  renderAll();
})();