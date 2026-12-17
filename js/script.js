const stepButtons = [...document.querySelectorAll(".step-button")];
const stepDetail = document.querySelector(".step-detail");
const articleTabs = [...document.querySelectorAll(".article-tab")];
const articleContent = document.querySelector(".article-content");
const dialog = document.querySelector(".lightbox");
const photoCaptions = [...document.querySelectorAll(".gallery figcaption")];
const gallerySlides = [...document.querySelectorAll(".gallery-slide")];
const galleryThumbs = [...document.querySelectorAll(".gallery-thumb")];
const currentPhoto = document.querySelector(".current-photo");
const members = ["Jesselin Yema", "[Prénom Nom 2]", "[Prénom Nom 3]", "[Prénom Nom 4]"];
const articleTitles = [
  "Comment s’inscrire pour demander une aide alimentaire ?",
  "[Titre du portrait d’un bénévole]",
  "[Titre de l’entretien]",
  "[Titre du 4e angle]",
];
const stepDescriptions = [
  "Dons des particuliers, collectes en magasin, partenaires. [à compléter avec votre tournage]",
  "Les denrées sont triées, contrôlées et stockées par les bénévoles. [à compléter]",
  "Chaque personne s’inscrit en présentant ses ressources et ses dépenses. [à vérifier avec le centre]",
  "Les denrées sont remises aux personnes inscrites. [à compléter]",
];
const stepTitles = ["Collecte", "Tri et stockage", "Inscription et accueil", "Distribution"];

if (gallerySlides.length && currentPhoto) {
  function showPhoto(index) {
    const selectedIndex = (index + gallerySlides.length) % gallerySlides.length;
    gallerySlides.forEach((slide, slideIndex) => {
      const selected = slideIndex === selectedIndex;
      slide.hidden = !selected;
      slide.classList.toggle("is-active", selected);
    });
    galleryThumbs.forEach((thumb, thumbIndex) => {
      const selected = thumbIndex === selectedIndex;
      thumb.classList.toggle("is-active", selected);
      if (selected) {
        thumb.setAttribute("aria-current", "true");
      } else {
        thumb.removeAttribute("aria-current");
      }
    });
    currentPhoto.textContent = String(selectedIndex + 1);
  }

  document.querySelector(".gallery-previous").addEventListener("click", () => {
    const activeIndex = gallerySlides.findIndex((slide) => !slide.hidden);
    showPhoto(activeIndex - 1);
  });
  document.querySelector(".gallery-next").addEventListener("click", () => {
    const activeIndex = gallerySlides.findIndex((slide) => !slide.hidden);
    showPhoto(activeIndex + 1);
  });
  galleryThumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => showPhoto(Number(thumb.dataset.goTo)));
  });

  document.querySelectorAll(".photo-button").forEach((button) => {
    button.addEventListener("click", () => {
      const caption = photoCaptions[Number(button.dataset.photo)].textContent;
      dialog.querySelector(".lightbox-caption").textContent = caption;
      dialog.showModal();
    });
  });

  dialog.querySelector(".close-button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

if (stepButtons.length && stepDetail) {
  stepButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.step);
      stepButtons.forEach((item, itemIndex) => {
        const selected = itemIndex === index;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", String(selected));
      });
      stepDetail.querySelector("h3").textContent = stepTitles[index];
      stepDetail.querySelector("p").textContent = stepDescriptions[index];
    });
  });
}

if (articleTabs.length && articleContent) {
  articleTabs.forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.article);
      articleTabs.forEach((item, itemIndex) => {
        const selected = itemIndex === index;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", String(selected));
      });
      articleContent.querySelector(".author").textContent = `Par ${members[index]}`;
      articleContent.querySelector("h3").textContent = articleTitles[index];
    });
  });
}
