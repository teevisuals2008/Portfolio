const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".nav-dropdown-toggle").forEach((toggle) => {
  const dropdown = toggle.closest(".nav-dropdown");

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = dropdown.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".nav-dropdown.open").forEach((dropdown) => {
    dropdown.classList.remove("open");
    dropdown.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
  });
});

const projectGrid = document.getElementById("project-grid");
if (projectGrid && window.portfolioGroups) {
  window.portfolioGroups.forEach((group, index) => {
    const card = document.createElement("article");
    card.className = `project-card${index % 3 === 0 ? " project-wide" : ""}`;
    card.dataset.category = group.category;

    const link = document.createElement("a");
    link.className = "project-image";
    link.href = `project.html?group=${encodeURIComponent(group.id)}&title=${encodeURIComponent(group.title)}`;
    link.setAttribute("aria-label", `Open ${group.title} collection`);

    const image = document.createElement("img");
    image.src = encodeURI(group.files[0]);
    image.alt = `${group.title} — ${group.summary}`;
    link.appendChild(image);

    const arrow = document.createElement("span");
    arrow.className = "project-arrow";
    arrow.innerHTML = '<i class="fa-solid fa-arrow-up-right" aria-hidden="true"></i>';
    link.appendChild(arrow);

    const meta = document.createElement("div");
    meta.className = "project-meta";
    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = group.title;
    const summary = document.createElement("p");
    summary.textContent = group.summary;
    details.append(title, summary);

    const count = document.createElement("span");
    count.textContent = `${group.files.length} ${group.files.length === 1 ? "item" : "items"}`;
    meta.append(details, count);
    card.append(link, meta);
    projectGrid.appendChild(card);
  });
}

const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    filter.classList.add("active");
    filter.setAttribute("aria-selected", "true");
    const category = filter.dataset.filter;

    projects.forEach((project) => {
      project.classList.toggle(
        "is-hidden",
        category !== "all" && project.dataset.category !== category
      );
    });
  });
});
