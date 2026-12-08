
/* =====================================================
   THE MEDIA LENS
   Complete Website JavaScript
   ===================================================== */


/* =====================================================
   1. SCROLL PROGRESS
   ===================================================== */

const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
  if (!scrollProgress) return;

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

  scrollProgress.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();


/* =====================================================
   2. MOBILE NAVIGATION
   ===================================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}


/* =====================================================
   3. ACTIVE NAVIGATION LINK
   ===================================================== */

const navigationLinks = document.querySelectorAll(".nav a");

const navigationSections = [
  document.getElementById("home"),
  document.getElementById("wings"),
  document.getElementById("curator"),
  document.getElementById("credits")
].filter(Boolean);

function updateActiveNavigation() {
  let currentSection = "home";

  navigationSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 180) {
      currentSection = section.id;
    }
  });

  navigationLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );
  });
}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();


/* =====================================================
   4. CONTRAST TOGGLE
   ===================================================== */

const contrastToggle = document.getElementById("contrastToggle");

if (contrastToggle) {
  contrastToggle.addEventListener("click", () => {
    const enabled = document.body.classList.toggle("high-contrast");

    contrastToggle.setAttribute(
      "aria-pressed",
      String(enabled)
    );
  });
}


/* =====================================================
   5. SEARCH DRAWER
   ===================================================== */

const searchOpen = document.getElementById("searchOpen");
const searchDrawer = document.getElementById("searchDrawer");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

if (searchOpen && searchDrawer && searchInput && searchResults) {

  searchOpen.addEventListener("click", () => {
    searchDrawer.hidden = !searchDrawer.hidden;

    if (!searchDrawer.hidden) {
      searchInput.focus();
    } else {
      searchInput.value = "";
      searchResults.innerHTML = "";
    }
  });

  const searchableSections = [
    {
      title: "Home",
      id: "home",
      description: "Welcome to The Media Lens."
    },
    {
      title: "Exhibitions",
      id: "wings",
      description: "Explore the four exhibition wings."
    },
    {
      title: "Curator's Statement",
      id: "curator",
      description: "Read the curator's perspective."
    },
    {
      title: "Media Evolution",
      id: "wing1",
      description: "Explore the history of communication."
    },
    {
      title: "Media Around Us",
      id: "wing2",
      description: "Explore the photography exhibition."
    },
    {
      title: "Information Literacy",
      id: "wing3",
      description: "Learn how to verify information."
    },
    {
      title: "Responsible Media Use",
      id: "wing4",
      description: "Listen to the responsible media exhibit."
    },
    {
      title: "References and Credits",
      id: "credits",
      description: "View sources and acknowledgements."
    }
  ];

  function displaySearchResults(query) {
    searchResults.innerHTML = "";

    if (!query.trim()) return;

    const results = searchableSections.filter((section) =>
      section.title.toLowerCase().includes(query.toLowerCase()) ||
      section.description.toLowerCase().includes(query.toLowerCase())
    );

    if (results.length === 0) {
      searchResults.textContent = "No matching exhibitions found.";
      return;
    }

    results.forEach((result) => {
      const link = document.createElement("a");

      link.href = `#${result.id}`;
      link.className = "search-result";

      const title = document.createElement("strong");
      title.textContent = result.title;

      const description = document.createElement("span");
      description.textContent = result.description;

      link.append(title, description);

      link.addEventListener("click", () => {
        searchDrawer.hidden = true;
        searchInput.value = "";
        searchResults.innerHTML = "";
      });

      searchResults.appendChild(link);
    });
  }

  searchInput.addEventListener("input", () => {
    displaySearchResults(searchInput.value);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !searchDrawer.hidden) {
      searchDrawer.hidden = true;
      searchInput.value = "";
      searchResults.innerHTML = "";
    }
  });
}


/* =====================================================
   6. MEDIA EVOLUTION ERA TABS
   ===================================================== */

const eraTabs = document.querySelectorAll(".era-tab");
const eraPanel = document.getElementById("eraPanel");

const eraContent = {
  pre: {
    year: "BEFORE 1700s",
    title: "Stories carried by hand.",
    description:
      "Before machines transformed communication, people shared knowledge through oral traditions, cave paintings, symbols, handwritten manuscripts, and early printed works. Information travelled slowly and was often preserved by communities and scribes.",
    tags: "ORAL TRADITION · SYMBOLS · MANUSCRIPTS",
    symbol: "✧"
  },

  industrial: {
    year: "1700s – 1930s",
    title: "Information reaches the masses.",
    description:
      "The Industrial Age introduced machines that made communication and information production faster. The printing press, newspapers, books, photography, and early recording technologies helped information reach larger audiences.",
    tags: "PRINTING PRESS · NEWSPAPERS · PHOTOGRAPHY",
    symbol: "▤"
  },

  electronic: {
    year: "1930s – 1980s",
    title: "The world begins to broadcast.",
    description:
      "Electronic technologies changed how people received information. Radio, television, film, and telephone systems allowed news, entertainment, and messages to travel across greater distances and reach audiences almost instantly.",
    tags: "RADIO · TELEVISION · TELEPHONE",
    symbol: "◉"
  },

  digital: {
    year: "1990s – PRESENT",
    title: "Information connects everyone.",
    description:
      "The Information Age is shaped by computers, the internet, smartphones, and social media. People can now create, access, and share information globally, although misinformation and unequal digital access remain important challenges.",
    tags: "INTERNET · SMARTPHONES · SOCIAL MEDIA",
    symbol: "⌘"
  }
};

eraTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedEra = tab.dataset.era;
    const content = eraContent[selectedEra];

    if (!content || !eraPanel) return;

    eraTabs.forEach((item) => {
      item.classList.remove("selected");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("selected");
    tab.setAttribute("aria-selected", "true");

    eraPanel.innerHTML = `
      <div class="era-year">${content.year}</div>
      <div>
        <h3>${content.title}</h3>
        <p>${content.description}</p>
        <span class="era-tags">${content.tags}</span>
      </div>
      <div class="era-symbol">${content.symbol}</div>
    `;
  });
});


/* =====================================================
   7. INFORMATION VERIFICATION CHECKLIST
   ===================================================== */

const verificationTool = document.querySelector(".verification-tool");
const verificationCheckboxes = document.querySelectorAll(
  ".verification-tool input[type='checkbox']"
);
const checkStatus = document.getElementById("checkStatus");

function updateChecklist() {
  if (!checkStatus) return;

  const total = verificationCheckboxes.length;

  const completed = Array.from(verificationCheckboxes).filter(
    (checkbox) => checkbox.checked
  ).length;

  if (completed === 0) {
    checkStatus.textContent =
      "Tick each item as you review a claim.";
  } else if (completed === total) {
    checkStatus.textContent =
      "All checks completed. You are ready to make a more informed decision.";
  } else {
    checkStatus.textContent =
      `${completed} of ${total} checks completed. Keep reviewing the information.`;
  }
}

verificationCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", updateChecklist);
});



/* =====================================================
   THE MEDIA LENS
   PHOTOGRAPHY EXHIBITION LIGHTBOX
   Displays ONLY the actual photo description
   ===================================================== */

const photoFrames = document.querySelectorAll(".photo-frame");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");


/* OPEN ENLARGED PHOTOGRAPH */

function openLightbox(frame) {

  const image = frame.querySelector("img");

  // Get the actual description, not the category or title
  const description = frame.querySelector("figcaption p");

  if (!image || !description || !lightbox) {
    return;
  }

  // Display the selected photograph
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt || "Expanded exhibition photograph";

  // Display ONLY the actual description
  lightboxCaption.textContent = description.textContent.trim();

  // Open the enlarged view
  lightbox.hidden = false;

  // Prevent background scrolling
  document.body.style.overflow = "hidden";

  if (lightboxClose) {
    lightboxClose.focus();
  }
}


/* CLOSE ENLARGED PHOTOGRAPH */

function closeLightbox() {

  if (!lightbox) return;

  lightbox.hidden = true;

  lightboxImage.removeAttribute("src");
  lightboxCaption.textContent = "";

  document.body.style.overflow = "";
}


/* CLICK PHOTOGRAPH TO ENLARGE */

photoFrames.forEach((frame) => {

  frame.addEventListener("click", () => {
    openLightbox(frame);
  });

  frame.setAttribute("tabindex", "0");
  frame.setAttribute("role", "button");

  frame.addEventListener("keydown", (event) => {

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(frame);
    }

  });

});


/* CLOSE BUTTON */

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}


/* CLICK OUTSIDE THE PANEL TO CLOSE */

if (lightbox) {

  lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });

}


/* ESCAPE KEY TO CLOSE */

document.addEventListener("keydown", (event) => {

  if (
    event.key === "Escape" &&
    lightbox &&
    !lightbox.hidden
  ) {
    closeLightbox();
  }

});

/* =====================================================
   9. SMOOTH SCROLLING
   ===================================================== */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


/* =====================================================
   10. INITIALIZE WEBSITE
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  updateScrollProgress();
  updateActiveNavigation();
  updateChecklist();
});
