(function () {
  "use strict";

  const $ = (sel, ctx = document) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from((ctx || document).querySelectorAll(sel));

  /* Render projects with description, tech, keyFeatures, responsibilities */
  function renderProjects(projects = []) {
    const container = $(".projects-grid");
    if (!container) return;
    container.innerHTML = "";

    projects.forEach((p, projIdx) => {
      const card = document.createElement("article");
      card.className = "project-card";

      // left (details)
      const left = document.createElement("div");
      left.className = "project-details";

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = p.title || "";

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = p.description || "";

      const tech = document.createElement("div");
      tech.className = "project-tech";
      if (Array.isArray(p.tech)) {
        tech.innerHTML = "<strong>Tech:</strong> " + p.tech.join(" • ");
      } else {
        tech.textContent = p.tech || "";
      }

      // two column lists (Key Features / Responsibilities)
      const columns = document.createElement("div");
      columns.className = "project-columns";

      // Key Features column
      const col1 = document.createElement("div");
      const subtitle1 = document.createElement("div");
      subtitle1.className = "project-subtitle";
      subtitle1.textContent = "Key Features";
      const list1 = document.createElement("ul");
      list1.className = "project-list";
      if (Array.isArray(p.keyFeatures) && p.keyFeatures.length) {
        p.keyFeatures.forEach(item => {
          const li = document.createElement("li");
          li.textContent = item;
          list1.appendChild(li);
        });
      } else {
        const li = document.createElement("li");
        li.textContent = "—";
        list1.appendChild(li);
      }
      const s1wrap = document.createElement("div");
      s1wrap.className = "col-scroll";
      s1wrap.appendChild(list1);
      col1.appendChild(subtitle1);
      col1.appendChild(s1wrap);

      // Responsibilities column
      const col2 = document.createElement("div");
      const subtitle2 = document.createElement("div");
      subtitle2.className = "project-subtitle";
      subtitle2.textContent = "My Responsibilities";
      const list2 = document.createElement("ul");
      list2.className = "project-list";
      if (Array.isArray(p.responsibilities) && p.responsibilities.length) {
        p.responsibilities.forEach(item => {
          const li = document.createElement("li");
          li.textContent = item;
          list2.appendChild(li);
        });
      } else {
        const li = document.createElement("li");
        li.textContent = "—";
        list2.appendChild(li);
      }
      const s2wrap = document.createElement("div");
      s2wrap.className = "col-scroll";
      s2wrap.appendChild(list2);
      col2.appendChild(subtitle2);
      col2.appendChild(s2wrap);

      columns.appendChild(col1);
      columns.appendChild(col2);

      left.appendChild(title);
      left.appendChild(desc);
      left.appendChild(tech);
      left.appendChild(columns);

      // right (thumbs)
      const right = document.createElement("div");
      right.className = "project-thumbs";

      const thumbGrid = document.createElement("div");
      thumbGrid.className = "thumb-grid";

      const imgs = Array.isArray(p.images) ? p.images : (p.image ? [p.image] : []);
      imgs.forEach((src, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("data-project", projIdx);
        btn.setAttribute("data-index", i);

        const img = document.createElement("img");
        img.src = src;
        img.alt = (p.title || "Project") + " " + (i + 1);
        img.loading = "lazy";
        img.addEventListener("error", () => { img.style.display = "none"; });

        btn.appendChild(img);
        thumbGrid.appendChild(btn);
      });

      right.appendChild(thumbGrid);

      card.appendChild(left);
      card.appendChild(right);
      container.appendChild(card);
    });
  }

  /* Render experience, skills, contact */
  function renderExperience(list = []) {
    const box = $(".timeline");
    if (!box) return;
    box.innerHTML = list.map(e => `
      <div class="timeline-item">
        <div class="timeline-marker"></div>
        <div>
          <h3>${escapeHtml(e.title)}</h3>
          <div class="timeline-date">${escapeHtml(e.range || "")}</div>
          <p>${escapeHtml(e.description || "")}</p>
        </div>
      </div>
    `).join("");
  }

  function renderSkills(list){
  $(".skills-grid").innerHTML =
    list.map(s => `
      <div class="skill">
        ${s.icon ? `<img src="${s.icon}" class="skill-icon">` : ""}
        ${s.name}
      </div>
    `).join("");
}

  function renderContact(c = {}) {
    const el = $(".contact-grid");
    if (!el) return;
    el.innerHTML = `
      <div class="contact-card"><h3>Email</h3><p><a href="mailto:${escapeHtml(c.email || "")}">${escapeHtml(c.email || "")}</a></p></div>
      <div class="contact-card"><h3>Phone</h3><p>${escapeHtml(c.phone || "")}</p></div>
      <div class="contact-card"><h3>Profiles</h3>
        <p>${c.github ? `<a href="${escapeHtml(c.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}</p>
        <p>${c.linkedin ? `<a href="${escapeHtml(c.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : ""}</p>
      </div>
    `;
  }

  /* lightbox: open when thumbnail clicked (delegation) */
  let currentProject = 0, currentIndex = 0;
  function openLightbox(projectIdx, idx) {
    const proj = window.PORTFOLIO && window.PORTFOLIO.projects && window.PORTFOLIO.projects[projectIdx];
    if (!proj) return;
    currentProject = projectIdx;
    currentIndex = idx;
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lb-image");
    const lbCap = document.getElementById("lb-caption");
    lbImg.src = proj.images && proj.images[idx] ? proj.images[idx] : "";
    lbCap.textContent = proj.title || "";
    if (lb) lb.setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) lb.setAttribute("aria-hidden", "true");
  }
  function nextLightbox() {
    const proj = window.PORTFOLIO.projects[currentProject];
    if (!proj) return;
    currentIndex = (currentIndex + 1) % proj.images.length;
    document.getElementById("lb-image").src = proj.images[currentIndex];
  }
  function prevLightbox() {
    const proj = window.PORTFOLIO.projects[currentProject];
    if (!proj) return;
    currentIndex = (currentIndex - 1 + proj.images.length) % proj.images.length;
    document.getElementById("lb-image").src = proj.images[currentIndex];
  }

  /* utility */
  function escapeHtml(s) {
    if (s == null) return "";
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  /* smooth nav */
  function enableNav() {
    $$(".nav-links a").forEach(a => {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        const href = this.getAttribute("href");
        if (!href) return;
        const target = document.querySelector(href);
        const nav = document.querySelector(".navbar");
        const navH = nav ? nav.getBoundingClientRect().height : 0;
        if (target) {
          window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - navH - 8), behavior: "smooth" });
        }
      });
    });
  }

  /* attach events (delegation) */
  document.addEventListener("click", (e) => {
    const t = e.target;
    // thumbnail click
    if (t && t.closest && t.closest(".thumb-grid button")) {
      const btn = t.closest("button");
      const proj = Number(btn.getAttribute("data-project") || btn.dataset.project || 0);
      const idx = Number(btn.getAttribute("data-index") || btn.dataset.index || 0);
      openLightbox(proj, idx);
      return;
    }
    // lightbox controls
    if (t && t.id === "lb-close") closeLightbox();
    if (t && t.id === "lb-next") nextLightbox();
    if (t && t.id === "lb-prev") prevLightbox();
  });

  // keyboard support for lightbox
  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    if (!lb || lb.getAttribute("aria-hidden") === "true") return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextLightbox();
    if (e.key === "ArrowLeft") prevLightbox();
  });

  /* initialize */
  function init() {
    const data = window.PORTFOLIO || {};
    renderProjects(data.projects || []);
    renderExperience(data.experience || []);
    renderSkills(data.skills || []);
    renderContact(data.contact || {});
    enableNav();

    // set data-project attributes for thumbnails (so lightbox knows project index)
    // (we set this when rendering; if you render later, re-run renderProjects)

    // remove loader on window load
    window.addEventListener("load", () => {
      setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) {
          loader.style.opacity = "0";
          setTimeout(() => loader.remove(), 260);
        }
      }, 200);
    });

    // set year if element exists
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  // run init on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
