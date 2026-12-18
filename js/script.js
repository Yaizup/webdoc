const stepButtons = [...document.querySelectorAll(".step-button")];
const stepDetail = document.querySelector(".step-detail");
const articleTabs = [...document.querySelectorAll(".article-tab")];
const articleContent = document.querySelector(".registration-content");
const portraitContent = document.querySelector(".portrait-content");
const dialog = document.querySelector(".lightbox");
const photoCaptions = [...document.querySelectorAll(".gallery figcaption")];
const gallerySlides = [...document.querySelectorAll(".gallery-slide")];
const galleryThumbs = [...document.querySelectorAll(".gallery-thumb")];
const currentPhoto = document.querySelector(".current-photo");
const members = ["Jesselin Yema, étudiant en 2e année de BUT MMI, IUT de l’Université Gustave Eiffel · 17 décembre 2026", "Nathan Chupin", "[Prénom Nom 3]", "[Prénom Nom 4]"];
const mobileNavigation = document.querySelector("details[data-mobile-navigation]");

if (mobileNavigation) {
  const mobileViewport = window.matchMedia("(max-width: 760px)");
  const updateMobileNavigation = () => {
    mobileNavigation.open = !mobileViewport.matches;
  };

  updateMobileNavigation();
  mobileViewport.addEventListener("change", updateMobileNavigation);
}

const articleTitles = [
  "Comment s’inscrire en tant que demandeur d’aide",
  "Yassine, bénévole aux Restos du Cœur : « On crée du lien humain »",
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
  const lightboxImage = dialog.querySelector(".lightbox-image");
  let activePhotoIndex = 0;

  function showPhoto(index) {
    const selectedIndex = (index + gallerySlides.length) % gallerySlides.length;
    activePhotoIndex = selectedIndex;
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

  function showLightbox(index) {
    showPhoto(index);
    const image = gallerySlides[activePhotoIndex].querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    dialog.querySelector(".lightbox-caption").textContent = photoCaptions[activePhotoIndex].textContent;
    if (!dialog.open) dialog.showModal();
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
      showLightbox(Number(button.dataset.photo));
    });
  });

  dialog.querySelector(".lightbox-previous").addEventListener("click", () => showLightbox(activePhotoIndex - 1));
  dialog.querySelector(".lightbox-next").addEventListener("click", () => showLightbox(activePhotoIndex + 1));
  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showLightbox(activePhotoIndex - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showLightbox(activePhotoIndex + 1);
    }
  });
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
  function selectArticle(index) {
    const isPortrait = index === 1;
    portraitContent.hidden = !isPortrait;
    articleContent.hidden = isPortrait;
    articleTabs.forEach((item, itemIndex) => {
      const selected = itemIndex === index;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    if (!isPortrait) {
      articleContent.querySelector(".author").textContent = `Par ${members[index]}`;
      articleContent.querySelector("h3").textContent = articleTitles[index];
    }
  }

  articleTabs.forEach((button) => {
    button.addEventListener("click", () => {
      selectArticle(Number(button.dataset.article));
    });
  });

  const requestedArticle = new URLSearchParams(window.location.search).get("article");
  const requestedTab = articleTabs.find((button) => button.dataset.article === requestedArticle);
  if (requestedTab) selectArticle(Number(requestedArticle));
}
