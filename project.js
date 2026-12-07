const params = new URLSearchParams(window.location.search);
const group = params.get("group");
const title = params.get("title") || "Project";

document.getElementById("project-title").textContent = title;
document.title = `${title} — Tee Visuals`;

const gallery = document.getElementById("gallery");
const catalog = window.portfolioGroups.find((item) => item.id === group);

let collectionIndex = 0;
let collectionStage;

function openLightbox(image) {
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function renderCollectionCarousel() {
  const total = catalog.files.length;
  const offsets = total === 1 ? [0] : total >= 5 ? [-2, -1, 0, 1, 2] : [-1, 0, 1];
  collectionStage.replaceChildren();

  for (const offset of offsets) {
    const index = (collectionIndex + offset + total) % total;
    const button = document.createElement("button");
    button.className = `collection-slide${offset === 0 ? " is-current" : ""}`;
    button.type = "button";
    button.dataset.offset = String(offset);
    button.dataset.index = String(index);
    button.setAttribute(
      "aria-label",
      offset === 0
        ? `Open ${catalog.title} photo ${index + 1} of ${total}`
        : `Go to ${catalog.title} photo ${index + 1} of ${total}`
    );

    const image = document.createElement("img");
    image.src = encodeURI(catalog.files[index]);
    image.alt = `${catalog.title}, photo ${index + 1} of ${total}`;
    image.loading = Math.abs(offset) <= 1 ? "eager" : "lazy";
    image.decoding = "async";
    button.appendChild(image);

    const caption = document.createElement("span");
    caption.className = "collection-card-caption";
    caption.textContent = `${String(index + 1).padStart(2, "0")} / ${total}`;
    button.appendChild(caption);

    if (offset === 0) {
      const badge = document.createElement("span");
      badge.className = "collection-card-badge";
      badge.textContent = catalog.title;
      button.appendChild(badge);
    }

    collectionStage.appendChild(button);
  }

  const activeImage = catalog.files[collectionIndex];
  gallery.querySelector(".collection-showcase-backdrop").style.backgroundImage =
    `url("${encodeURI(activeImage)}")`;
  gallery.querySelector(".collection-counter").textContent =
    `${String(collectionIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

function moveCollection(direction) {
  collectionIndex = (collectionIndex + direction + catalog.files.length) % catalog.files.length;
  renderCollectionCarousel();

  if (lightbox.classList.contains("open")) {
    const activeSlide = collectionStage.querySelector(".is-current img");
    openLightbox(activeSlide);
  }
}

if (catalog) {
  gallery.className = "collection-gallery";

  const showcase = document.createElement("div");
  showcase.className = "collection-showcase";

  const backdrop = document.createElement("div");
  backdrop.className = "collection-showcase-backdrop";
  backdrop.setAttribute("aria-hidden", "true");

  collectionStage = document.createElement("div");
  collectionStage.className = "collection-stage";
  collectionStage.setAttribute("role", "region");
  collectionStage.setAttribute("aria-roledescription", "carousel");
  collectionStage.setAttribute("aria-label", `${catalog.title} photo carousel`);

  const controls = document.createElement("div");
  controls.className = "collection-controls";

  const previous = document.createElement("button");
  previous.className = "collection-control";
  previous.type = "button";
  previous.setAttribute("aria-label", "Previous image");
  previous.innerHTML = '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>';

  const counter = document.createElement("span");
  counter.className = "collection-counter";
  counter.setAttribute("aria-live", "polite");

  const next = document.createElement("button");
  next.className = "collection-control";
  next.type = "button";
  next.setAttribute("aria-label", "Next image");
  next.innerHTML = '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';

  controls.append(previous, counter, next);
  showcase.append(backdrop, collectionStage, controls);
  gallery.appendChild(showcase);

  previous.addEventListener("click", () => moveCollection(-1));
  next.addEventListener("click", () => moveCollection(1));
  renderCollectionCarousel();
} else {
  const message = document.createElement("p");
  message.className = "gallery-empty";
  message.textContent = "This collection could not be found. Return to the portfolio to choose another collection.";
  gallery.appendChild(message);
}

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");

gallery.addEventListener("click", (event) => {
  const collectionSlide = event.target.closest(".collection-slide");
  if (collectionSlide) {
    const index = Number(collectionSlide.dataset.index);
    if (index !== collectionIndex) {
      collectionIndex = index;
      renderCollectionCarousel();
      return;
    }
    openLightbox(collectionSlide.querySelector("img"));
    return;
  }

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
  if (
    catalog &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !["INPUT", "TEXTAREA"].includes(event.target.tagName)
  ) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveCollection(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveCollection(1);
    }
  }
});
