const artworkCollections = [
  {
    era: "Renaissance Reveries",
    summary: "Soft chiaroscuro portraits exploring light, faith, and humanity.",
    highlight:
      "Oil masterpieces invite you to step closer and breathe in whispered stories.",
    tags: ["oil", "portraits", "chiaroscuro"],
    artworks: [
      {
        title: "Seraph's Lullaby",
        artist: "Lucia Montreau",
        year: 1512,
        medium: "Oil on wood",
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
        notes:
          "Montreau folds sacred iconography with intimate domesticity to hint at everyday divinity."
      },
      {
        title: "Florentine Dawn",
        artist: "Gianni Vassari",
        year: 1503,
        medium: "Tempera on panel",
        image:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
        notes:
          "Architectural perspectives guide the eye through a city awakening beneath rose-tinted skies."
      }
    ]
  },
  {
    era: "Abstract Currents",
    summary: "Chromatic storms that translate emotion into gradients and lines.",
    highlight:
      "Gestural strokes pulse alongside digital noise for synesthetic narratives.",
    tags: ["bold color", "expression", "motion"],
    artworks: [
      {
        title: "Static Bloom",
        artist: "Mara Q.",
        year: 1988,
        medium: "Acrylic & interference pigment",
        image:
          "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
        notes:
          "Layered pigment mimics glitch artifacts, reframing imperfection as beauty."
      },
      {
        title: "Vector Tide",
        artist: "Kenji Raku",
        year: 1997,
        medium: "Ink on vellum",
        image:
          "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
        notes:
          "Minimal lines obey their own gravity, suggesting topographies of memory."
      }
    ]
  },
  {
    era: "Neo-Modern Echoes",
    summary: "Mixed media interrogations of urban identity and future folklore.",
    highlight:
      "Projection-mapped textiles and recycled metals converge in kinetic optimism.",
    tags: ["mixed media", "sustainable", "future"],
    artworks: [
      {
        title: "Signal Bloom",
        artist: "Avery Sol",
        year: 2021,
        medium: "Reclaimed metal & LEDs",
        image:
          "https://images.unsplash.com/photo-1465311440653-ba9b1d68ab76?auto=format&fit=crop&w=900&q=80",
        notes:
          "Light pulses follow live city data, turning traffic into a breathing organism."
      },
      {
        title: "Patchwork Future",
        artist: "Naledi Khumalo",
        year: 2023,
        medium: "Textile collage",
        image:
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
        notes:
          "Hand-stitched circuits connect oral histories to speculative, afro-futurist worlds."
      }
    ]
  },
  {
    era: "Immersive Lightscapes",
    summary: "Site-specific light installations sculpted from mist and memory.",
    highlight:
      "Laser veils dance with responsive sound, mapping footsteps into luminous echoes.",
    tags: ["light art", "immersive", "sound"],
    artworks: [
      {
        title: "Horizon Pulse",
        artist: "Emi Takahara",
        year: 2017,
        medium: "Laser & atmospheric haze",
        image:
          "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
        notes: "A luminous corridor that shifts palette with each visitor’s heartbeat."
      },
      {
        title: "Echo Bloom",
        artist: "Studio Meridian",
        year: 2020,
        medium: "Lidar sculpture",
        image:
          "https://images.unsplash.com/photo-1500534310685-76e7d7824e04?auto=format&fit=crop&w=900&q=80",
        notes: "Translates whispers into cascading beams, making conversation visible."
      }
    ]
  },
  {
    era: "Digital Botanics",
    summary: "Algorithmic florals nourished by real-time environmental data.",
    highlight:
      "Screens bloom with speculative plant species that respond to global climate feeds.",
    tags: ["generative", "nature", "data art"],
    artworks: [
      {
        title: "Pulse Garden",
        artist: "Helena Zhou",
        year: 2019,
        medium: "Realtime WebGL garden",
        image:
          "https://images.unsplash.com/photo-1500534310683-99837dd4b507?auto=format&fit=crop&w=900&q=80",
        notes: "Transforms seismic data into blossoms, letting the earth paint in petals."
      },
      {
        title: "Photosynth Wave",
        artist: "Omar Valli",
        year: 2022,
        medium: "OLED mural",
        image:
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
        notes: "Displays carbon capture forecasts as slow-growing fronds of light."
      }
    ]
  }
];

const collectionsTrack = document.getElementById("collectionsTrack");
const focusGrid = document.getElementById("focusGrid");
const favoriteSelect = document.getElementById("favoriteSelect");
const progressIndicator = document.getElementById("progressIndicator");
const collectionLabel = document.getElementById("collectionLabel");
const collectionTags = document.getElementById("collectionTags");
const progressBar = document.querySelector(".progress");
const prevCollectionBtn = document.getElementById("prevCollection");
const nextCollectionBtn = document.getElementById("nextCollection");
const artModal = document.getElementById("artModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalMedium = document.getElementById("modalMedium");
const modalNotes = document.getElementById("modalNotes");
const closeModalBtn = document.getElementById("closeModal");
const thankYouModal = document.getElementById("thankYouModal");
const thankYouMessage = document.getElementById("thankYouMessage");
const closeThankYouModalBtn = document.getElementById("closeThankYouModal");
const confirmThankYouBtn = document.getElementById("confirmThankYou");
const thankYouToast = document.getElementById("thankYouToast");
const toastMessage = document.getElementById("toastMessage");
const shareTourBtn = document.getElementById("shareTour");
const restartTourBtn = document.getElementById("restartTour");
const startTourBtn = document.getElementById("startTour");
const toggleAudioBtn = document.getElementById("toggleAudio");
const ambientAudio = document.getElementById("ambientAudio");

let currentCollection = 0;

function renderCollections() {
  const fragment = document.createDocumentFragment();
  artworkCollections.forEach((collection, index) => {
    const card = document.createElement("article");
    card.className = "collection-card";
    card.dataset.index = index;
    card.innerHTML = `
      <div class="collection-card__copy">
        <p class="eyebrow">${collection.era}</p>
        <h3>${collection.summary}</h3>
        <p>${collection.highlight}</p>
        <div class="tag-row">
          ${collection.tags
            .map((tag) => `<span class="tag-pill">${tag}</span>`)
            .join("")}
        </div>
      </div>
      <div class="collection-card__artworks">
        ${collection.artworks
          .map(
            (art) => `
              <figure>
                <img src="${art.image}" alt="${art.title} by ${art.artist}" loading="lazy"/>
                <figcaption>${art.title} — ${art.artist}</figcaption>
              </figure>
            `
          )
          .join("")}
      </div>
    `;
    fragment.appendChild(card);
  });
  collectionsTrack.appendChild(fragment);
}

function renderFocusGrid() {
  const allArtworks = artworkCollections.flatMap((collection) =>
    collection.artworks.map((art) => ({
      ...art,
      era: collection.era
    }))
  );

  const fragment = document.createDocumentFragment();
  allArtworks.forEach((art) => {
    const card = document.createElement("article");
    card.className = "focus-card";
    card.tabIndex = 0;
    card.innerHTML = `
      <img src="${art.image}" alt="${art.title}" loading="lazy" />
      <h4>${art.title}</h4>
      <p>${art.artist} &middot; ${art.year}</p>
      <small>${art.era}</small>
    `;
    card.addEventListener("click", () => openModal(art));
    card.addEventListener("keypress", (event) => {
      if (event.key === "Enter") openModal(art);
    });
    fragment.appendChild(card);
  });
  focusGrid.appendChild(fragment);

  favoriteSelect.innerHTML = allArtworks
    .map((art) => `<option value="${art.title}">${art.title} — ${art.artist}</option>`)
    .join("");
}

function updateGalleryPosition() {
  const offset = -(currentCollection * 100);
  collectionsTrack.style.transform = `translateX(${offset}%)`;
  const ratio = (currentCollection + 1) / artworkCollections.length;
  progressIndicator.style.transform = `scaleX(${ratio})`;
  const ariaVal = currentCollection + 1;
  progressBar.setAttribute("aria-valuenow", ariaVal.toString());
  progressBar.setAttribute("aria-valuemax", artworkCollections.length.toString());
  updateGalleryMeta();
}

function updateGalleryMeta() {
  const active = artworkCollections[currentCollection];
  collectionLabel.textContent = `Collection ${currentCollection + 1} of ${artworkCollections.length} — ${active.era}`;
  collectionTags.innerHTML = active.tags
    .map((tag) => `<span class="tag-pill">${tag}</span>`)
    .join("");
}

function handleNav(direction) {
  const lastIndex = artworkCollections.length - 1;
  currentCollection = Math.min(Math.max(currentCollection + direction, 0), lastIndex);
  updateGalleryPosition();
}

function openModal(art) {
  modalImage.src = art.image;
  modalImage.alt = `${art.title} by ${art.artist}`;
  modalTitle.textContent = art.title;
  modalMeta.textContent = `${art.artist} · ${art.year}`;
  modalMedium.textContent = `Medium: ${art.medium}`;
  modalNotes.textContent = art.notes;
  artModal.classList.add("is-visible");
  artModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  artModal.classList.remove("is-visible");
  artModal.setAttribute("aria-hidden", "true");
}

function openThankYouModal(message) {
  thankYouMessage.textContent = message;
  thankYouModal.classList.add("is-visible");
  thankYouModal.setAttribute("aria-hidden", "false");
}

function closeThankYouModal() {
  thankYouModal.classList.remove("is-visible");
  thankYouModal.setAttribute("aria-hidden", "true");
}

function showToast(message) {
  toastMessage.textContent = message;
  thankYouToast.classList.add("is-visible");
  setTimeout(() => {
    thankYouToast.classList.remove("is-visible");
  }, 5000);
}

function validateForm({ name, email }) {
  if (!name.trim()) {
    return "Please enter your name.";
  }
  if (!email.includes("@") || !email.includes(".")) {
    return "Enter a valid email address.";
  }
  return null;
}

function handleFormSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const payload = Object.fromEntries(formData.entries());
  const error = validateForm(payload);
  if (error) {
    showToast(error);
    return;
  }

  const summary = `Thank you, ${payload.name}. You rated MuseoSpace ${payload.rating}/5 and loved ${payload.favorite}.`;
  openThankYouModal(summary);
  event.target.reset();
}

function fakeShare() {
  showToast("Shared! Copy link: museospace.gallery/tour");
}

function restartTour() {
  window.scrollTo({ top: 0, behavior: "smooth" });
  currentCollection = 0;
  updateGalleryPosition();
}

function handleStartTour() {
  document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
}

function toggleAudio() {
  if (ambientAudio.paused) {
    ambientAudio.play();
    toggleAudioBtn.textContent = "Pause Ambient Score";
    toggleAudioBtn.setAttribute("aria-pressed", "true");
  } else {
    ambientAudio.pause();
    toggleAudioBtn.textContent = "Play Ambient Score";
    toggleAudioBtn.setAttribute("aria-pressed", "false");
  }
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".collection-card, .focus-card, fieldset").forEach((el) => {
    observer.observe(el);
  });
}

renderCollections();
renderFocusGrid();
updateGalleryPosition();
initScrollAnimations();

prevCollectionBtn.addEventListener("click", () => handleNav(-1));
nextCollectionBtn.addEventListener("click", () => handleNav(1));
closeModalBtn.addEventListener("click", closeModal);
artModal.addEventListener("click", (event) => {
  if (event.target === artModal) closeModal();
});
closeThankYouModalBtn.addEventListener("click", closeThankYouModal);
confirmThankYouBtn.addEventListener("click", closeThankYouModal);
thankYouModal.addEventListener("click", (event) => {
  if (event.target === thankYouModal) closeThankYouModal();
});

document.getElementById("feedbackForm").addEventListener("submit", handleFormSubmit);
shareTourBtn.addEventListener("click", fakeShare);
restartTourBtn.addEventListener("click", restartTour);
startTourBtn.addEventListener("click", handleStartTour);
toggleAudioBtn.addEventListener("click", toggleAudio);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (artModal.classList.contains("is-visible")) {
      closeModal();
    }
    if (thankYouModal.classList.contains("is-visible")) {
      closeThankYouModal();
    }
  }
});