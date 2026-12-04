const params = new URLSearchParams(window.location.search);
const group = params.get("group");
const title = params.get("title") || "Project";

const catalogs = {
  "ad-gacuti": { prefix: "Ad photos Gacuti", count: 10, ext: "jpg" },
  "design-posters": { prefix: "Design Posters", count: 7, ext: "jpg" },
  "menus": { prefix: "Menus", count: 2, ext: "jpg" },
  "music-cover-art": { prefix: "Music Cover art", count: 2, ext: "jpg" },
  "partners-logos": { prefix: "Partners Logos", count: 7, ext: "jpg", hasPng: true },
  "partners-welcome": { prefix: "Partners welcome Aboard", count: 4, ext: "jpg" },
  "posters": { prefix: "Poster", count: 5, ext: "jpg" }
};

document.getElementById("project-title").textContent = title;
document.title = `${title} — Tee Visuals`;

const gallery = document.getElementById("gallery");
const catalog = catalogs[group];

if (catalog) {
  for (let index = 1; index <= catalog.count; index++) {
    let filename;
    if (catalog.hasPng && index === 1) {
      filename = `${catalog.prefix} (1).png`;
    } else {
      filename = `${catalog.prefix} (${index}).${catalog.ext}`;
    }
    const button = document.createElement("button");
    button.className = "gallery-item";
    button.type = "button";
    button.setAttribute("aria-label", `Enlarge ${title} image ${index}`);
    button.innerHTML = `<img src="${encodeURI(filename)}" alt="${title} ${index}">`;
    gallery.appendChild(button);
  }
}

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");

gallery.addEventListener("click", (event) => {
  const item = event.target.closest(".gallery-item");
  if (!item) return;
  lightboxImage.src = item.querySelector("img").src;
  lightboxImage.alt = item.querySelector("img").alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target === lightboxImage) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});
