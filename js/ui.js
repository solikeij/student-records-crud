// UI enhancement layer: live HUD metrics, preview callouts, medallion filters, and navigation
(function () {
  let cachedAllStudents = [];
  let isSearchDriven = false;

  function getLiveStudents() {
    if (typeof students !== "undefined" && Array.isArray(students)) {
      return students;
    }
    return [];
  }

  function updateFormPreview() {
    const nameInput = document.getElementById("name");
    const courseInput = document.getElementById("course");
    const yearInput = document.getElementById("year");

    const previewName = document.getElementById("preview-name");
    const previewCourse = document.getElementById("preview-course");
    const previewYear = document.getElementById("preview-year");

    if (!nameInput || !courseInput || !yearInput) return;

    const nameVal = nameInput.value.trim();
    const courseVal = courseInput.value.trim();
    const yearVal = yearInput.value.trim();

    if (previewName) previewName.textContent = nameVal || "Awaiting input";
    if (previewCourse) previewCourse.textContent = courseVal ? courseVal.toUpperCase() : "Unassigned";
    if (previewYear) previewYear.textContent = yearVal ? `Year ${yearVal}` : "Level —";
  }

  function syncEditModeUI(shouldScroll = false) {
    const cancelBtn = document.getElementById("cancel-btn");
    const idInput = document.getElementById("student-id");
    const card = document.getElementById("editor-card");
    const badge = document.getElementById("form-mode-badge");
    const heading = document.getElementById("form-heading");
    const statMode = document.getElementById("stat-mode");

    const isEditing = Boolean(cancelBtn && !cancelBtn.hidden);
    const editId = idInput ? idInput.value.trim() : "";

    if (card) card.classList.toggle("is-editing", isEditing);
    if (badge) badge.textContent = isEditing ? `EDITING #${editId || "REC"}` : "CREATE MODE";
    if (heading) heading.textContent = isEditing ? "Update Student" : "Register Student";
    if (statMode) statMode.textContent = isEditing ? `Updating Record #${editId}` : "Create New Record";

    updateFormPreview();

    if (isEditing && shouldScroll) {
      const registry = document.getElementById("registry");
      if (registry) {
        registry.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      const nameInput = document.getElementById("name");
      if (nameInput) nameInput.focus({ preventScroll: true });
    }
  }

  function renderMetricsAndAnalytics() {
    const searchInput = document.getElementById("search");
    let currentQuery = searchInput ? searchInput.value.trim() : "";
    const visibleStudents = getLiveStudents();

    if (!isSearchDriven) {
      cachedAllStudents = visibleStudents.slice();
      if (currentQuery !== "" && searchInput) {
        searchInput.value = "";
        currentQuery = "";
      }
    } else if (currentQuery === "") {
      cachedAllStudents = visibleStudents.slice();
    }
    isSearchDriven = false;

    const baseList = cachedAllStudents.length > 0 ? cachedAllStudents : visibleStudents;
    const totalCount = baseList.length;

    // Count courses & year levels
    const courseCounts = new Map();
    const yearCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    baseList.forEach((student) => {
      const courseKey = String(student.course || "OTHER").trim().toUpperCase();
      courseCounts.set(courseKey, (courseCounts.get(courseKey) || 0) + 1);

      const yr = Number(student.year_level);
      if (yr >= 1 && yr <= 5) {
        yearCounts[yr] += 1;
      }
    });

    const sortedCourses = Array.from(courseCounts.entries()).sort((a, b) => b[1] - a[1]);

    // Update Hero & Band 2 Summary Stats
    const heroBadge = document.getElementById("hero-total-badge");
    const hudTotal = document.getElementById("hud-total-count");
    const hudCoursesChip = document.getElementById("hud-courses-chip");
    const statTotal = document.getElementById("stat-total");
    const statCourses = document.getElementById("stat-courses");
    const statTopCourse = document.getElementById("stat-top-course");
    const tableCountPill = document.getElementById("table-count-pill");

    const paddedTotal = String(totalCount).padStart(2, "0");
    if (heroBadge) heroBadge.textContent = `${paddedTotal} RECORDS`;
    if (hudTotal) hudTotal.textContent = String(totalCount);
    if (hudCoursesChip) {
      const n = sortedCourses.length;
      hudCoursesChip.textContent = `${n} ${n === 1 ? "PROGRAM" : "PROGRAMS"}`;
    }
    if (statTotal) statTotal.textContent = `${totalCount} ${totalCount === 1 ? "Student" : "Students"}`;
    if (statCourses) {
      statCourses.textContent = sortedCourses.length
        ? sortedCourses.map(([c]) => c).slice(0, 4).join(", ")
        : "None yet";
    }
    if (statTopCourse) {
      statTopCourse.textContent = sortedCourses.length
        ? `${sortedCourses[0][0]} (${sortedCourses[0][1]})`
        : "—";
    }
    if (tableCountPill) {
      tableCountPill.textContent = `${visibleStudents.length} shown`;
    }

    // Update Circular Medallions (ALL + top 2 courses)
    const medAllCount = document.getElementById("med-count-all");
    if (medAllCount) medAllCount.textContent = String(totalCount);

    const slot1 = document.getElementById("med-slot-1");
    const slot2 = document.getElementById("med-slot-2");
    const topTwo = [
      sortedCourses[0] || ["BSIT", 0],
      sortedCourses[1] || ["BSCS", 0]
    ];

    [slot1, slot2].forEach((btn, idx) => {
      if (!btn) return;
      const [code, count] = topTwo[idx];
      btn.dataset.filter = code;
      const codeEl = btn.querySelector(".medallion-code");
      const countEl = btn.querySelector(".medallion-count");
      if (codeEl) codeEl.textContent = code.slice(0, 6);
      if (countEl) countEl.textContent = String(count);
    });

    highlightActiveMedallion(currentQuery);

    // Update Right Card 01: Course Mix Bars
    const courseBarsEl = document.getElementById("course-bars");
    if (courseBarsEl) {
      courseBarsEl.replaceChildren();
      if (sortedCourses.length === 0) {
        const empty = document.createElement("p");
        empty.className = "insight-empty";
        empty.textContent = "No records to display";
        courseBarsEl.appendChild(empty);
      } else {
        const maxCourseVal = sortedCourses[0][1] || 1;
        sortedCourses.slice(0, 4).forEach(([course, count]) => {
          const item = document.createElement("div");
          item.className = "bar-item";

          const row = document.createElement("div");
          row.className = "bar-row";

          const label = document.createElement("span");
          label.textContent = course;

          const val = document.createElement("span");
          val.textContent = String(count);

          row.appendChild(label);
          row.appendChild(val);

          const track = document.createElement("div");
          track.className = "bar-track";

          const fill = document.createElement("div");
          fill.className = "bar-fill";
          fill.style.width = `${Math.max(12, Math.round((count / maxCourseVal) * 100))}%`;

          track.appendChild(fill);
          item.appendChild(row);
          item.appendChild(track);
          courseBarsEl.appendChild(item);
        });
      }
    }

    // Update Right Card 02: Year Level Spread
    const yearBarsEl = document.getElementById("year-bars");
    if (yearBarsEl) {
      yearBarsEl.replaceChildren();
      const maxYearVal = Math.max(1, ...Object.values(yearCounts));

      for (let y = 1; y <= 5; y += 1) {
        const count = yearCounts[y] || 0;
        const col = document.createElement("div");
        col.className = "year-col";
        col.title = `Year ${y}: ${count} student${count === 1 ? "" : "s"}`;

        const wrap = document.createElement("div");
        wrap.className = "year-bar-wrap";

        const fill = document.createElement("div");
        fill.className = "year-bar-fill";
        fill.style.height = count > 0 ? `${Math.max(16, Math.round((count / maxYearVal) * 100))}%` : "4%";
        fill.style.opacity = count > 0 ? "1" : "0.25";

        const lbl = document.createElement("span");
        lbl.className = "year-col-label";
        lbl.textContent = `Y${y}`;

        wrap.appendChild(fill);
        col.appendChild(wrap);
        col.appendChild(lbl);
        yearBarsEl.appendChild(col);
      }
    }
  }

  function highlightActiveMedallion(query) {
    const normalized = query.trim().toUpperCase();
    document.querySelectorAll("#course-medallions .medallion").forEach((btn) => {
      const filter = (btn.dataset.filter || "").toUpperCase();
      const isMatch = normalized === "" ? filter === "" : filter === normalized;
      btn.classList.toggle("is-active", isMatch);
    });
  }

  function triggerRefresh(buttonEl) {
    if (buttonEl) {
      buttonEl.classList.remove("is-spinning");
      void buttonEl.offsetWidth;
      buttonEl.classList.add("is-spinning");
    }
    const searchInput = document.getElementById("search");
    const query = searchInput ? searchInput.value : "";
    isSearchDriven = query.trim() !== "";
    if (typeof renderTable === "function") {
      renderTable(query);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const searchInputEl = document.getElementById("search");
    if (searchInputEl) {
      searchInputEl.addEventListener("input", () => {
        isSearchDriven = true;
      });
    }

    // 1. Live form preview binding
    ["name", "course", "year"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateFormPreview);
    });

    const form = document.getElementById("student-form");
    if (form) {
      form.addEventListener("reset", function () {
        setTimeout(() => {
          updateFormPreview();
          syncEditModeUI(false);
        }, 0);
      });
    }

    // 2. Observe #cancel-btn hidden attribute for edit mode transitions
    const cancelBtn = document.getElementById("cancel-btn");
    if (cancelBtn) {
      const cancelObserver = new MutationObserver(() => {
        syncEditModeUI(true);
      });
      cancelObserver.observe(cancelBtn, { attributes: true, attributeFilter: ["hidden"] });
    }

    // 3. Observe #student-table tbody for live metric & chart updates
    const tbody = document.querySelector("#student-table tbody");
    if (tbody) {
      const tableObserver = new MutationObserver(() => {
        renderMetricsAndAnalytics();
      });
      tableObserver.observe(tbody, { childList: true });
    }

    // 4. Circular course medallion filters
    const medallionRail = document.getElementById("course-medallions");
    if (medallionRail) {
      medallionRail.addEventListener("click", (event) => {
        const btn = event.target.closest(".medallion");
        if (!btn) return;
        const filterVal = btn.dataset.filter || "";
        const searchInput = document.getElementById("search");
        if (searchInput) {
          isSearchDriven = true;
          searchInput.value = filterVal;
          searchInput.dispatchEvent(new Event("input", { bubbles: true }));
        }
        highlightActiveMedallion(filterVal);
      });
    }

    // 5. Right vertical icon rail actions
    document.querySelectorAll(".icon-rail .rail-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.action;
        if (action === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (action === "add") {
          const registry = document.getElementById("registry");
          if (registry) registry.scrollIntoView({ behavior: "smooth", block: "start" });
          const nameInput = document.getElementById("name");
          if (nameInput) setTimeout(() => nameInput.focus(), 250);
        } else if (action === "directory") {
          const dir = document.getElementById("directory");
          if (dir) dir.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (action === "search") {
          const dir = document.getElementById("directory");
          if (dir) dir.scrollIntoView({ behavior: "smooth", block: "start" });
          const searchInput = document.getElementById("search");
          if (searchInput) setTimeout(() => searchInput.focus(), 250);
        } else if (action === "refresh") {
          triggerRefresh(btn);
        }
      });
    });

    // 6. Top nav active highlight & quick refresh button
    const navLinks = document.querySelectorAll(".nav-links .nav-segment");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.forEach((l) => l.classList.remove("is-active"));
        link.classList.add("is-active");
      });
    });

    const topRefreshBtn = document.getElementById("quick-refresh-top");
    if (topRefreshBtn) {
      topRefreshBtn.addEventListener("click", () => triggerRefresh(topRefreshBtn));
    }

    const heroAddLink = document.getElementById("hero-add-link");
    if (heroAddLink) {
      heroAddLink.addEventListener("click", () => {
        const nameInput = document.getElementById("name");
        if (nameInput) setTimeout(() => nameInput.focus(), 300);
      });
    }

    updateFormPreview();
    syncEditModeUI(false);
  });
})();
