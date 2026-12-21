"use strict";

const language = document.documentElement.lang;

for (const link of document.querySelectorAll("[data-language]")) {
  link.addEventListener("click", () => {
    try {
      localStorage.setItem("valiev.siteLanguage", link.dataset.language);
    } catch {}
  });
}

const cover = document.querySelector("[data-photo-cover]");
const photos = Array.isArray(window.valievPhotos) ? window.valievPhotos : [];

if (cover && photos.length) {
  const photosScript = document.querySelector("[data-photos-script]");
  const grid = document.querySelector("[data-photo-grid]");
  const russian = language === "ru";
  photos.forEach((photo, index) => {
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = new URL(photo.src, photosScript.src).href;
    image.alt = (russian ? photo.altRu : photo.altEn) || "";
    image.decoding = "async";
    if (index > 0) image.loading = "lazy";
    figure.append(image);

    const caption = russian ? photo.captionRu : photo.captionEn;
    if (caption) {
      const label = document.createElement("figcaption");
      label.textContent = caption;
      figure.append(label);
    }
    (index === 0 ? cover : grid).append(figure);
  });
  document.querySelector("[data-photo-empty]").hidden = true;
  cover.hidden = false;
  grid.hidden = photos.length === 1;
}
