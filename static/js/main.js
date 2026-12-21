// static/js/main.js
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link, .mobile-cta");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  // 1. Sticky Header Elevation
  const handleScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", handleScrollHeader, { passive: true });
  handleScrollHeader();

  // 2. Mobile Navigation Drawer
  const setMenuState = (isOpen) => {
    if (!mobileBtn || !mobileDrawer) return;
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileDrawer.classList.toggle("open", isOpen);
  };

  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
      const currentlyOpen = mobileBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  // 3. Scroll Reveal Animations (Safe + Instant Above-the-Fold Reveal)
  const revealElements = document.querySelectorAll(".reveal");
  document.documentElement.classList.add("reveal-ready");

  const revealInView = () => {
    const triggerBottom = window.innerHeight * 0.96;
    revealElements.forEach((el) => {
      if (el.classList.contains("visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add("visible");
      }
    });
  };

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
    requestAnimationFrame(revealInView);
    window.addEventListener("scroll", revealInView, { passive: true });
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // 4. Active Nav Spy
  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  // 5. Contact Form Submission (Flask /api/contact)
  if (contactForm && formStatus && submitBtn) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      formStatus.textContent = "";
      formStatus.className = "form-status";

      const formData = new FormData(contactForm);
      const payload = {
        name: formData.get("name")?.toString().trim(),
        email: formData.get("email")?.toString().trim(),
        project_type: formData.get("project_type")?.toString().trim(),
        message: formData.get("message")?.toString().trim(),
      };

      if (!payload.name || !payload.email || !payload.message) {
        formStatus.textContent = "Please fill in your name, email, and message.";
        formStatus.classList.add("error");
        return;
      }

      submitBtn.disabled = true;
      const originalLabel = submitBtn.innerHTML;
      submitBtn.textContent = "Sending...";

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await res.json();

        if (!res.ok || !result.ok) {
          throw new Error(result.error || "Something went wrong. Please try again.");
        }

        formStatus.textContent = result.message;
        formStatus.classList.add("success");
        contactForm.reset();
      } catch (err) {
        formStatus.textContent = err.message;
        formStatus.classList.add("error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }
    });
  }

  // 6. 3D Profile Photo Card Stack (Press/Fling to Back + Auto)
  const stackEl = document.getElementById("profileCardStack");
  const counterEl = document.getElementById("stackCounter");
  const prevBtn = document.getElementById("stackPrevBtn");
  const nextBtn = document.getElementById("stackNextBtn");
  const autoBtn = document.getElementById("stackAutoBtn");

  if (stackEl) {
    let cards = Array.from(stackEl.querySelectorAll(".stack-card"));
    let isAnimating = false;
    let isAuto = false;
    let autoTimer = null;
    let currentStep = 0;

    let draggingCard = null;
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let deltaY = 0;

    const pad2 = (n) => String(n).padStart(2, "0");

    const syncIndices = () => {
      cards = Array.from(stackEl.querySelectorAll(".stack-card"));
      cards.forEach((card, idx) => {
        card.dataset.stackIndex = String(idx);
      });
      if (counterEl && cards.length) {
        const displayIndex = (currentStep % cards.length) + 1;
        counterEl.textContent = `${pad2(displayIndex)} / ${pad2(cards.length)}`;
      }
    };

    const stopAuto = () => {
      clearInterval(autoTimer);
      autoTimer = null;
    };

    const startAuto = () => {
      stopAuto();
      if (!isAuto || cards.length < 2) return;
      autoTimer = setInterval(() => {
        if (!draggingCard && !document.hidden) {
          sendFrontToBack();
        }
      }, 3500);
    };

    const pauseAutoTemporarily = () => {
      if (!isAuto) return;
      stopAuto();
      startAuto();
    };

    const sendFrontToBack = (flingX = 150, flingY = -20) => {
      if (isAnimating || cards.length < 2) return;
      isAnimating = true;

      const front = cards[0];
      const exitX = Math.abs(flingX) > 35 ? flingX * 1.9 : 185;
      const exitY = flingY * 1.4 - 18;
      const exitRot = exitX > 0 ? 14 : -14;

      front.classList.remove("is-dragging");
      front.classList.add("is-sending-back");
      front.style.transform = `translate3d(${exitX}px, ${exitY}px, 40px) rotate(${exitRot}deg) scale(0.92)`;
      front.style.opacity = "0";

      setTimeout(() => {
        front.classList.remove("is-sending-back");
        front.style.transform = "";
        front.style.opacity = "";

        stackEl.appendChild(front);
        currentStep = (currentStep + 1) % cards.length;
        syncIndices();

        setTimeout(() => {
          isAnimating = false;
        }, 280);
      }, 260);
    };

    const bringBackToFront = () => {
      if (isAnimating || cards.length < 2) return;
      isAnimating = true;

      const back = cards[cards.length - 1];
      stackEl.insertBefore(back, cards[0]);
      back.style.transition = "none";
      back.style.transform = "translate3d(-150px, -20px, 20px) rotate(-10deg) scale(0.92)";
      back.style.opacity = "0";
      back.dataset.stackIndex = "0";

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          back.style.transition = "";
          back.style.transform = "";
          back.style.opacity = "";
          currentStep = (currentStep - 1 + cards.length) % cards.length;
          syncIndices();
          setTimeout(() => {
            isAnimating = false;
          }, 380);
        });
      });
    };

    stackEl.addEventListener("pointerdown", (e) => {
      if (isAnimating || cards.length < 2) return;
      const front = cards[0];
      if (!front || !front.contains(e.target)) return;

      draggingCard = front;
      startX = e.clientX;
      startY = e.clientY;
      deltaX = 0;
      deltaY = 0;
      draggingCard.classList.add("is-dragging");
      draggingCard.setPointerCapture(e.pointerId);
      pauseAutoTemporarily();
    });

    stackEl.addEventListener("pointermove", (e) => {
      if (!draggingCard) return;
      deltaX = e.clientX - startX;
      deltaY = e.clientY - startY;
      const tilt = Math.max(-16, Math.min(16, deltaX * 0.065));
      draggingCard.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 16px) rotate(${tilt}deg)`;
    });

    const releasePointer = () => {
      if (!draggingCard) return;
      const card = draggingCard;
      draggingCard = null;
      card.classList.remove("is-dragging");

      const distance = Math.hypot(deltaX, deltaY);
      if (distance < 8) {
        card.style.transform = "";
        sendFrontToBack(170, -18);
      } else if (distance > 75) {
        sendFrontToBack(deltaX, deltaY);
      } else {
        card.style.transform = "";
      }
    };

    stackEl.addEventListener("pointerup", releasePointer);
    stackEl.addEventListener("pointercancel", releasePointer);

    stackEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        sendFrontToBack();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        bringBackToFront();
      }
    });

    nextBtn?.addEventListener("click", () => {
      pauseAutoTemporarily();
      sendFrontToBack();
    });

    prevBtn?.addEventListener("click", () => {
      pauseAutoTemporarily();
      bringBackToFront();
    });

    autoBtn?.addEventListener("click", () => {
      isAuto = !isAuto;
      autoBtn.classList.toggle("active", isAuto);
      autoBtn.setAttribute("aria-pressed", String(isAuto));
      if (isAuto) startAuto();
      else stopAuto();
    });

    stackEl.addEventListener("mouseenter", () => {
      if (isAuto) stopAuto();
    });
    stackEl.addEventListener("mouseleave", () => {
      if (isAuto) startAuto();
    });

    syncIndices();

    // 7. Custom Photo Uploader & Manager Modal
    const modal = document.getElementById("photoManagerModal");
    const openModalBtn = document.getElementById("openPhotoManagerBtn");
    const closeModalBtn = document.getElementById("closePhotoModalBtn");
    const closeBackdrop = document.getElementById("closePhotoModalBackdrop");
    const uploadForm = document.getElementById("photoUploadForm");
    const fileInput = document.getElementById("photoFileInput");
    const dropzone = document.getElementById("photoDropzone");
    const selectedFilesText = document.getElementById("selectedFilesText");
    const uploadStatus = document.getElementById("photoUploadStatus");
    const uploadBtn = document.getElementById("uploadPhotosBtn");
    const savedListEl = document.getElementById("savedPhotosList");

    const renderSavedPhotosList = () => {
      if (!savedListEl) return;
      const currentCards = Array.from(stackEl.querySelectorAll(".stack-card"));
      savedListEl.innerHTML = currentCards
        .map((card) => {
          const id = card.dataset.photoId;
          const img = card.querySelector("img");
          const caption = card.querySelector(".stack-caption strong")?.textContent || "Photo";
          const thumbHtml = img
            ? `<img src="${img.getAttribute("src")}" alt="" class="saved-photo-thumb" />`
            : `<div class="saved-photo-thumb"></div>`;

          return `
            <div class="saved-photo-row">
              <div class="saved-photo-meta">
                ${thumbHtml}
                <span>${caption}</span>
              </div>
              <button type="button" class="delete-photo-btn" data-delete-id="${id}">Remove</button>
            </div>
          `;
        })
        .join("");
    };

    const rebuildStackFromServer = (photos) => {
      stackEl.innerHTML = photos
        .map((photo, idx) => {
          const mediaHtml = photo.src
            ? `<img src="/static/${photo.src}" alt="${photo.caption}" draggable="false" />`
            : `<div class="stack-placeholder">
                 <span class="stack-placeholder-badge">MC</span>
                 <strong>${photo.caption}</strong>
                 <small>Tap "+ Add Photos" below to upload your own photos</small>
               </div>`;

          return `
            <figure class="stack-card" data-photo-id="${photo.id}" data-stack-index="${idx}">
              ${mediaHtml}
              <figcaption class="stack-caption">
                <span class="stack-tag">${photo.tag || "Photo"}</span>
                <strong>${photo.caption}</strong>
              </figcaption>
            </figure>
          `;
        })
        .join("");

      currentStep = 0;
      syncIndices();
      renderSavedPhotosList();
      if (isAuto) startAuto();
    };

    const toggleModal = (show) => {
      if (!modal) return;
      modal.classList.toggle("open", show);
      modal.setAttribute("aria-hidden", String(!show));
      if (show) renderSavedPhotosList();
    };

    openModalBtn?.addEventListener("click", () => toggleModal(true));
    closeModalBtn?.addEventListener("click", () => toggleModal(false));
    closeBackdrop?.addEventListener("click", () => toggleModal(false));

    fileInput?.addEventListener("change", () => {
      const count = fileInput.files?.length || 0;
      if (selectedFilesText) {
        selectedFilesText.textContent = count
          ? `${count} photo${count > 1 ? "s" : ""} selected`
          : "PNG, JPG, WEBP or GIF (multiple allowed)";
      }
    });

    dropzone?.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
    dropzone?.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone?.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (fileInput && e.dataTransfer?.files?.length) {
        fileInput.files = e.dataTransfer.files;
        fileInput.dispatchEvent(new Event("change"));
      }
    });

    uploadForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!fileInput?.files?.length) {
        uploadStatus.textContent = "Please choose one or more photos first.";
        uploadStatus.className = "form-status error";
        return;
      }

      uploadBtn.disabled = true;
      uploadBtn.textContent = "Uploading...";
      uploadStatus.textContent = "";

      try {
        const fd = new FormData(uploadForm);
        const res = await fetch("/api/profile-photos", { method: "POST", body: fd });
        const dataRes = await res.json();
        if (!res.ok || !dataRes.ok) throw new Error(dataRes.error || "Upload failed.");

        rebuildStackFromServer(dataRes.photos);
        uploadForm.reset();
        if (selectedFilesText) {
          selectedFilesText.textContent = "PNG, JPG, WEBP or GIF (multiple allowed)";
        }
        uploadStatus.textContent = "Photos added to your 3D stack!";
        uploadStatus.className = "form-status success";
      } catch (err) {
        uploadStatus.textContent = err.message;
        uploadStatus.className = "form-status error";
      } finally {
        uploadBtn.disabled = false;
        uploadBtn.textContent = "Upload to 3D Stack";
      }
    });

    savedListEl?.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-delete-id]");
      if (!btn) return;
      const photoId = btn.dataset.deleteId;
      btn.disabled = true;
      btn.textContent = "...";

      try {
        const res = await fetch(`/api/profile-photos/${photoId}`, { method: "DELETE" });
        const dataRes = await res.json();
        if (res.ok && dataRes.ok) {
          rebuildStackFromServer(dataRes.photos);
        }
      } catch {
        btn.disabled = false;
        btn.textContent = "Remove";
      }
    });
  }
});