document.addEventListener("DOMContentLoaded", () => {
  /* ================= 1. MENÚ MÓVIL ================= */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav__link");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("active");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Cerrar menú al hacer clic en cualquier enlace
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ================= 2. ENLACE ACTIVO AL HACER SCROLL ================= */
  const sections = document.querySelectorAll("main section[id]");

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const targetLink = document.querySelector(`.nav__menu a[href="#${id}"]`);

      if (targetLink) {
        if (scrollPos >= top && scrollPos < top + height) {
          targetLink.classList.add("active");
        } else {
          targetLink.classList.remove("active");
        }
      }
    });
  };

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  /* ================= 3. FILTRO DE TRABAJOS ================= */
  const filterButtons = document.querySelectorAll("#work-filters .filter-btn");
  const workCards = document.querySelectorAll("#works-grid .work__card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Actualizar botón activo
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      // Mostrar u ocultar tarjetas según categoría
      workCards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = filter === "todos" || category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  /* ================= 4. VISOR DE FOTOS (LIGHTBOX) ================= */
  const galleryItems = document.querySelectorAll(".gallery__item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  const openLightbox = (src, alt, caption) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || alt || "";
    }
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector(".gallery__img");
      const captionEl = item.querySelector(".gallery__caption");
      if (img) {
        openLightbox(
          img.src,
          img.alt,
          captionEl ? captionEl.textContent : img.alt
        );
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    // Cerrar al hacer clic fuera de la imagen
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Cerrar con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox?.classList.contains("active")) {
      closeLightbox();
    }
  });

  /* ================= 5. BUSCADOR DE DOCUMENTOS ================= */
  const docSearch = document.getElementById("doc-search");
  const docItems = document.querySelectorAll("#docs-list .doc__item");
  const docsEmpty = document.getElementById("docs-empty");

  // Quita tildes/acentos para facilitar la búsqueda
  const normalizeText = (text) =>
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  if (docSearch) {
    docSearch.addEventListener("input", () => {
      const query = normalizeText(docSearch.value.trim());
      let visibleCount = 0;

      docItems.forEach((item) => {
        const title = item.querySelector(".doc__title")?.textContent || "";
        const meta = item.querySelector(".doc__meta")?.textContent || "";
        const fullText = normalizeText(`${title} ${meta}`);

        const matches = fullText.includes(query);
        item.hidden = !matches;

        if (matches) visibleCount++;
      });

      if (docsEmpty) {
        docsEmpty.hidden = visibleCount > 0;
      }
    });
  }

  /* ================= 6. AÑO ACTUAL EN EL FOOTER ================= */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});