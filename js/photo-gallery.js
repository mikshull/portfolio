// Render and control the photography preview, modal gallery, and photo viewer.
const photoGalleryMount = document.querySelector("[data-photo-gallery]");

if (photoGalleryMount) {
  const photos = [
    { src: "img/gallery/20260602_193751.jpg", alt: "Valokuva 1", title: "Valokuva 1" },
    { src: "img/gallery/20261206_133433(2).jpg", alt: "Valokuva 2", title: "Valokuva 2" },
    { src: "img/gallery/20260307_215309.jpg", alt: "Valokuva 3", title: "Valokuva 3" },
    { src: "img/gallery/20260930_080313.jpg", alt: "Valokuva 4", title: "Valokuva 4" },
    { src: "img/gallery/IMG_1473.JPG", alt: "Valokuva 5", title: "Valokuva 5" },
    { src: "img/gallery/IMG_1513.JPG", alt: "Valokuva 6", title: "Valokuva 6" },
  ];

  const hobbiesSection = photoGalleryMount.closest(".hobbies");
  const photoGallery = document.createElement("dialog");
  const photoViewer = document.createElement("dialog");
  const photoViewerImage = document.createElement("img");
  const photoMissingMessage = document.createElement("p");

  photoGallery.className = "photo-gallery-dialog";
  photoGallery.id = "photo-gallery-dialog";
  photoGallery.setAttribute("aria-labelledby", "photo-gallery-title");

  photoViewer.className = "photo-viewer-dialog";
  photoViewer.setAttribute("aria-labelledby", "photo-viewer-title");

  const createHeader = (title, titleId, closeLabel) => {
    const header = document.createElement("div");
    const heading = document.createElement("h3");
    const closeButton = document.createElement("button");

    header.className = "photo-dialog-header";
    heading.textContent = title;
    heading.id = titleId;
    closeButton.className = "photo-dialog-close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", closeLabel);
    closeButton.textContent = "\u00d7";
    closeButton.addEventListener("click", () => {
      closeButton.closest("dialog").close();
    });

    header.append(heading, closeButton);
    return header;
  };

  const createThumbnail = (photo) => {
    const thumbnail = document.createElement("button");
    const image = document.createElement("img");

    thumbnail.className = "photo-thumbnail";
    thumbnail.type = "button";
    thumbnail.dataset.photoSrc = photo.src;
    thumbnail.dataset.placeholder = `Lisää ${photo.alt.toLowerCase()}`;
    thumbnail.setAttribute("aria-label", `Avaa ${photo.alt.toLowerCase()}`);
    image.src = photo.src;
    image.alt = photo.alt;

    image.addEventListener("error", () => {
      thumbnail.classList.add("is-missing");
    });

    thumbnail.addEventListener("click", () => {
      photoViewerImage.src = photo.src;
      photoViewerImage.alt = photo.alt;
      photoViewer.querySelector("#photo-viewer-title").textContent = photo.title;
      photoViewer.classList.remove("is-missing");
      photoMissingMessage.hidden = true;
      photoViewer.showModal();
    });

    thumbnail.append(image);
    return thumbnail;
  };

  const previewGrid = document.createElement("div");
  previewGrid.className = "photo-preview-grid";
  previewGrid.setAttribute("aria-label", "Valokuvia");
  const previewTrack = document.createElement("div");
  previewTrack.className = "photo-preview-track";

  const carouselPhotos = [...photos, ...photos.slice(0, 2)];
  const carouselItems = carouselPhotos.map(createThumbnail);
  carouselItems.forEach((item) => previewTrack.append(item));
  previewGrid.append(previewTrack);

  const setActiveItems = (activeIndex) => {
    carouselItems.forEach((item, index) => {
      const isActive = index >= activeIndex && index < activeIndex + 2;
      item.inert = !isActive;
      item.setAttribute("aria-hidden", String(!isActive));
    });
  };
  setActiveItems(0);

  const resetCarousel = () => {
    previewTrack.classList.add("is-resetting");
    previewTrack.style.transform = "translateX(0)";
    void previewTrack.offsetWidth;
    previewTrack.classList.remove("is-resetting");
    setActiveItems(0);
  };

  if (
    photos.length > 2 &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    let currentSlideIndex = 0;
    const getSlideStep = () => {
      const slideWidth = carouselItems[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(previewTrack).gap) || 0;
      return slideWidth + gap;
    };

    const positionCarousel = () => {
      previewTrack.classList.add("is-resetting");
      previewTrack.style.transform =
        `translateX(-${currentSlideIndex * getSlideStep()}px)`;
      void previewTrack.offsetWidth;
      previewTrack.classList.remove("is-resetting");
    };

    window.addEventListener("resize", positionCarousel);

    window.setInterval(() => {
      if (
        document.hidden ||
        photoGallery.open ||
        photoViewer.open ||
        previewGrid.matches(":hover") ||
        previewGrid.contains(document.activeElement)
      ) {
        return;
      }

      currentSlideIndex += 1;
      setActiveItems(currentSlideIndex);
      previewTrack.style.transform =
        `translateX(-${currentSlideIndex * getSlideStep()}px)`;

      if (currentSlideIndex === photos.length) {
        window.setTimeout(() => {
          resetCarousel();
          currentSlideIndex = 0;
        }, 550);
      }
    }, 6000);
  }

  const galleryButton = document.createElement("button");
  galleryButton.className = "button button-secondary photo-gallery-open";
  galleryButton.type = "button";
  galleryButton.setAttribute("aria-haspopup", "dialog");
  galleryButton.setAttribute("aria-controls", photoGallery.id);
  galleryButton.textContent = "Näytä kaikki kuvat";
  galleryButton.addEventListener("click", () => photoGallery.showModal());

  photoGalleryMount.append(previewGrid, galleryButton);

  const galleryGrid = document.createElement("div");
  galleryGrid.className = "photo-gallery-grid";
  photos.forEach((photo) => {
    galleryGrid.append(createThumbnail(photo));
  });
  photoGallery.append(
    createHeader("Valokuvaus", "photo-gallery-title", "Sulje kuvagalleria"),
    galleryGrid,
  );

  photoViewer.append(
    createHeader("Valokuva", "photo-viewer-title", "Sulje valokuva"),
  );
  photoViewerImage.className = "photo-viewer-image";
  photoViewerImage.alt = "";
  photoMissingMessage.className = "photo-missing-message";
  photoMissingMessage.hidden = true;
  photoViewerImage.addEventListener("error", () => {
    photoViewer.classList.add("is-missing");
    photoMissingMessage.textContent =
      `Lisää kuva tiedostoon ${photoViewerImage.src.split("/").slice(-2).join("/")}.`;
    photoMissingMessage.hidden = false;
  });
  photoViewer.append(photoViewerImage, photoMissingMessage);

  [photoGallery, photoViewer].forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  hobbiesSection.append(photoGallery, photoViewer);
}
