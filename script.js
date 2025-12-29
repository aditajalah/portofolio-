// ===== NAV ACTIVE =====
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

function setActiveLink() {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);


// ===== PROJECT SLIDER =====
const slides = document.querySelector(".project-slides");
const images = document.querySelectorAll(".project-slides img");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;

if (slides && images.length && prev && next) {

  function updateSlide() {
    const slideWidth = slides.clientWidth;
    slides.style.transform = `translateX(-${index * slideWidth}px)`;
  }

  next.addEventListener("click", () => {
    index = (index + 1) % images.length;
    updateSlide();
  });

  prev.addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    updateSlide();
  });

  window.addEventListener("resize", updateSlide);
}


// ===== LIGHTBOX / ZOOM + DRAG =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");

if (lightbox && lightboxImg) {
  let scale = 1; // zoom scale awal
  let posX = 0, posY = 0;
  let startX = 0, startY = 0;
  let isDragging = false;

  images.forEach(img => {
    img.style.cursor = "zoom-in";
    img.style.pointerEvents = "auto";

    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
      scale = 1;
      posX = 0;
      posY = 0;
      lightboxImg.style.transform = `scale(${scale}) translate(0px, 0px)`;
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      lightbox.style.display = "none";
    });
  }

  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) lightbox.style.display = "none";
  });

  // ===== ZOOM SCROLL / PINCH =====
  lightboxImg.addEventListener("wheel", e => {
    e.preventDefault();
    const prevScale = scale;
    scale += e.deltaY * -0.002;
    scale = Math.min(Math.max(1, scale), 3);

    // adjust posisi supaya tetap di tengah saat zoom
    const rect = lightboxImg.getBoundingClientRect();
    const offsetX = (e.clientX - rect.left - rect.width / 2) * (1 - scale / prevScale);
    const offsetY = (e.clientY - rect.top - rect.height / 2) * (1 - scale / prevScale);
    posX += offsetX;
    posY += offsetY;

    lightboxImg.style.transform = `scale(${scale}) translate(${posX}px, ${posY}px)`;
  });

  // ===== PINCH TOUCH =====
  let startDist = 0;
  lightboxImg.addEventListener("touchstart", e => {
    if (e.touches.length === 2) {
      startDist = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
    } else if (e.touches.length === 1 && scale > 1) {
      isDragging = true;
      startX = e.touches[0].clientX - posX;
      startY = e.touches[0].clientY - posY;
    }
  });

  lightboxImg.addEventListener("touchmove", e => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const newDist = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
      let pinchScale = scale * (newDist / startDist);
      pinchScale = Math.min(Math.max(1, pinchScale), 3);
      scale = pinchScale;
      lightboxImg.style.transform = `scale(${scale}) translate(${posX}px, ${posY}px)`;
      startDist = newDist;
    } else if (e.touches.length === 1 && scale > 1 && isDragging) {
      e.preventDefault();
      posX = e.touches[0].clientX - startX;
      posY = e.touches[0].clientY - startY;
      lightboxImg.style.transform = `scale(${scale}) translate(${posX}px, ${posY}px)`;
    }
  });

  lightboxImg.addEventListener("touchend", e => {
    if (scale < 1) scale = 1;
    if (scale > 3) scale = 3;
    isDragging = false;
  });

  // ===== DRAG DESKTOP =====
  lightboxImg.addEventListener("mousedown", e => {
    if (scale <= 1) return;
    e.preventDefault();
    isDragging = true;
    startX = e.clientX - posX;
    startY = e.clientY - posY;
    lightboxImg.style.cursor = "grabbing";
  });

  window.addEventListener("mousemove", e => {
    if (!isDragging) return;
    posX = e.clientX - startX;
    posY = e.clientY - startY;
    lightboxImg.style.transform = `scale(${scale}) translate(${posX}px, ${posY}px)`;
  });

  window.addEventListener("mouseup", () => {
    if (isDragging) lightboxImg.style.cursor = "grab";
    isDragging = false;
  });
}

function scrollToSection() {
  const projectSection = document.getElementById("projects");
  if (projectSection) {
    projectSection.scrollIntoView({ behavior: "smooth" });
  }
}
