// 1. Active Link on Scroll (ScrollSpy)
var sections = document.querySelectorAll("section[id]");
var navLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavLink() {
  var scrollY = window.scrollY;

  for (var i = 0; i < sections.length; i++) {
    var section = sections[i];
    var sectionTop = section.offsetTop - 150;
    var sectionHeight = section.offsetHeight;
    var sectionId = section.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active");
        if (navLinks[j].getAttribute("href") === "#" + sectionId) {
          navLinks[j].classList.add("active");
        }
      }
    }
  }
}

window.addEventListener("scroll", updateActiveNavLink);

// 2. Dark & Light Theme Switch
var htmlElement = document.documentElement;
var themeToggleBtn = document.getElementById("theme-toggle-button");

var savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  htmlElement.classList.remove("dark");
  if (themeToggleBtn) themeToggleBtn.setAttribute("aria-pressed", "false");
} else {
  htmlElement.classList.add("dark");
  if (themeToggleBtn) themeToggleBtn.setAttribute("aria-pressed", "true");
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", function () {
    if (htmlElement.classList.contains("dark")) {
      htmlElement.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
      themeToggleBtn.setAttribute("aria-pressed", "false");
    } else {
      htmlElement.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
      themeToggleBtn.setAttribute("aria-pressed", "true");
    }
  });
}

// 3. Portfolio Tabs & Filter (Pure JavaScript)
var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

var activeBtnClasses = [
  "active",
  "bg-linear-to-r",
  "from-primary",
  "to-secondary",
  "text-white",
  "hover:shadow-lg",
  "hover:shadow-primary/50"
];

var inactiveBtnClasses = [
  "bg-white",
  "dark:bg-slate-800",
  "text-slate-600",
  "dark:text-slate-300",
  "hover:bg-slate-100",
  "dark:hover:bg-slate-700",
  "border",
  "border-slate-300",
  "dark:border-slate-700"
];

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    var selectedFilter = this.getAttribute("data-filter");

    // Reset all buttons
    for (var j = 0; j < filterButtons.length; j++) {
      var btn = filterButtons[j];
      btn.setAttribute("aria-pressed", "false");
      for (var k = 0; k < activeBtnClasses.length; k++) {
        btn.classList.remove(activeBtnClasses[k]);
      }
      for (var m = 0; m < inactiveBtnClasses.length; m++) {
        btn.classList.add(inactiveBtnClasses[m]);
      }
    }

    // Activate clicked button
    this.setAttribute("aria-pressed", "true");
    for (var m = 0; m < inactiveBtnClasses.length; m++) {
      this.classList.remove(inactiveBtnClasses[m]);
    }
    for (var k = 0; k < activeBtnClasses.length; k++) {
      this.classList.add(activeBtnClasses[k]);
    }

    // Filter portfolio items
    for (var n = 0; n < portfolioItems.length; n++) {
      var item = portfolioItems[n];
      var itemCategory = item.getAttribute("data-category");

      if (selectedFilter === "all" || itemCategory === selectedFilter) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    }
  });
}

// 4. Testimonials Carousel (Pure JavaScript - RTL)
var carouselTrack = document.getElementById("testimonials-carousel");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var nextTestimonialBtn = document.getElementById("next-testimonial");
var prevTestimonialBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var currentSlideIndex = 0;

function getVisibleCardsCount() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function updateCarousel() {
  if (!carouselTrack || testimonialCards.length === 0) return;

  var visibleCards = getVisibleCardsCount();
  var maxIndex = testimonialCards.length - visibleCards;

  if (currentSlideIndex > maxIndex) currentSlideIndex = 0;
  if (currentSlideIndex < 0) currentSlideIndex = maxIndex;

  // In RTL layout, shifting track to the right (+%) reveals next cards on the left
  var shiftPercentage = currentSlideIndex * (100 / visibleCards);
  carouselTrack.style.transform = "translateX(" + shiftPercentage + "%)";

  // Update indicators
  for (var i = 0; i < indicators.length; i++) {
    var indicatorIndex = parseInt(indicators[i].getAttribute("data-index"), 10);
    if (indicatorIndex === currentSlideIndex) {
      indicators[i].classList.add("bg-accent", "scale-125");
      indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "true");
    } else {
      indicators[i].classList.remove("bg-accent", "scale-125");
      indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "false");
    }
  }
}

if (nextTestimonialBtn) {
  nextTestimonialBtn.addEventListener("click", function () {
    currentSlideIndex++;
    updateCarousel();
  });
}

if (prevTestimonialBtn) {
  prevTestimonialBtn.addEventListener("click", function () {
    currentSlideIndex--;
    updateCarousel();
  });
}

for (var i = 0; i < indicators.length; i++) {
  indicators[i].addEventListener("click", function () {
    currentSlideIndex = parseInt(this.getAttribute("data-index"), 10);
    updateCarousel();
  });
}

window.addEventListener("resize", updateCarousel);

// 5. Customization Sidebar (Gear Icon, Colors & Fonts)
var settingsToggleBtn = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsBtn = document.getElementById("close-settings");
var resetSettingsBtn = document.getElementById("reset-settings");
var fontOptions = document.querySelectorAll(".font-option");
var colorsGrid = document.getElementById("theme-colors-grid");

var themePalettes = [
  { name: "purple-blue", primary: "#8b5cf6", secondary: "#3b82f6", accent: "#a855f7" },
  { name: "pink-orange", primary: "#ec4899", secondary: "#f97316", accent: "#fb7185" },
  { name: "green-emerald", primary: "#22c55e", secondary: "#10b981", accent: "#34d399" },
  { name: "blue-cyan", primary: "#3b82f6", secondary: "#06b6d4", accent: "#38bdf8" },
  { name: "red-rose", primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
  { name: "amber-orange", primary: "#f59e0b", secondary: "#f97316", accent: "#fbbf24" }
];

function openSidebar() {
  if (!settingsSidebar || !settingsToggleBtn) return;
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");
  settingsToggleBtn.setAttribute("aria-expanded", "true");
  settingsToggleBtn.style.right = "20rem";
}

function closeSidebar() {
  if (!settingsSidebar || !settingsToggleBtn) return;
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");
  settingsToggleBtn.setAttribute("aria-expanded", "false");
  settingsToggleBtn.style.right = "0";
}

if (settingsToggleBtn) {
  settingsToggleBtn.addEventListener("click", function () {
    var isClosed = settingsSidebar.classList.contains("translate-x-full");
    if (isClosed) {
      openSidebar();
    } else {
      closeSidebar();
    }
  });
}

if (closeSettingsBtn) {
  closeSettingsBtn.addEventListener("click", closeSidebar);
}

// Apply Font Function
function applyFont(fontName) {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add("font-" + fontName);
  localStorage.setItem("portfolio-font", fontName);

  for (var i = 0; i < fontOptions.length; i++) {
    var option = fontOptions[i];
    if (option.getAttribute("data-font") === fontName) {
      option.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800/50");
      option.classList.remove("border-slate-200", "dark:border-slate-700");
      option.setAttribute("aria-checked", "true");
    } else {
      option.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800/50");
      option.classList.add("border-slate-200", "dark:border-slate-700");
      option.setAttribute("aria-checked", "false");
    }
  }
}

for (var i = 0; i < fontOptions.length; i++) {
  fontOptions[i].addEventListener("click", function () {
    var selectedFont = this.getAttribute("data-font");
    applyFont(selectedFont);
  });
}

// Apply Color Palette Function
function applyColorPalette(palette) {
  document.documentElement.style.setProperty("--color-primary", palette.primary);
  document.documentElement.style.setProperty("--color-secondary", palette.secondary);
  document.documentElement.style.setProperty("--color-accent", palette.accent);
  localStorage.setItem("portfolio-palette", JSON.stringify(palette));

  var colorBtns = document.querySelectorAll(".theme-color-btn");
  for (var i = 0; i < colorBtns.length; i++) {
    if (colorBtns[i].getAttribute("data-color-name") === palette.name) {
      colorBtns[i].classList.add("ring-2", "ring-offset-2", "ring-primary", "dark:ring-offset-slate-900", "scale-105");
    } else {
      colorBtns[i].classList.remove("ring-2", "ring-offset-2", "ring-primary", "dark:ring-offset-slate-900", "scale-105");
    }
  }
}

// Populate Color Swatches (6 Circular Buttons)
if (colorsGrid) {
  colorsGrid.innerHTML = "";
  for (var i = 0; i < themePalettes.length; i++) {
    (function (palette) {
      var colorBtn = document.createElement("button");
      colorBtn.type = "button";
      colorBtn.className =
        "theme-color-btn w-12 h-12 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer border-2 border-slate-300 dark:border-slate-700 shadow-md mx-auto";
      colorBtn.style.background =
        "linear-gradient(135deg, " + palette.primary + ", " + palette.secondary + ")";
      colorBtn.setAttribute("data-color-name", palette.name);
      colorBtn.setAttribute("aria-label", "لون الثيم " + palette.name);

      colorBtn.addEventListener("click", function () {
        applyColorPalette(palette);
      });

      colorsGrid.appendChild(colorBtn);
    })(themePalettes[i]);
  }
}

// Load Saved Settings on Startup
var savedFont = localStorage.getItem("portfolio-font");
if (savedFont) {
  applyFont(savedFont);
} else {
  applyFont("tajawal");
}

var savedPaletteStr = localStorage.getItem("portfolio-palette");
if (savedPaletteStr) {
  try {
    var parsedPalette = JSON.parse(savedPaletteStr);
    applyColorPalette(parsedPalette);
  } catch (e) {
    applyColorPalette(themePalettes[0]);
  }
} else {
  applyColorPalette(themePalettes[0]);
}

// Reset Settings Button
if (resetSettingsBtn) {
  resetSettingsBtn.addEventListener("click", function () {
    applyFont("tajawal");
    applyColorPalette(themePalettes[0]);
  });
}

// 6. Scroll to Top Button
var scrollToTopBtn = document.getElementById("scroll-to-top");

function toggleScrollToTopBtn() {
  if (!scrollToTopBtn) return;
  if (window.scrollY > 400) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
    scrollToTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollToTopBtn.classList.add("opacity-0", "invisible");
    scrollToTopBtn.classList.remove("opacity-100", "visible");
  }
}

window.addEventListener("scroll", toggleScrollToTopBtn);

if (scrollToTopBtn) {
  scrollToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// 7. Custom Select Dropdowns in Contact Form
var customSelects = document.querySelectorAll(".custom-select-wrapper");

for (var i = 0; i < customSelects.length; i++) {
  (function (wrapper) {
    var trigger = wrapper.querySelector(".custom-select");
    var optionsList = wrapper.querySelector(".custom-options");
    var selectedText = wrapper.querySelector(".selected-text");
    var options = wrapper.querySelectorAll(".custom-option");

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      var isHidden = optionsList.classList.contains("hidden");
      optionsList.classList.toggle("hidden");
      trigger.setAttribute("aria-expanded", isHidden ? "true" : "false");
    });

    for (var j = 0; j < options.length; j++) {
      options[j].addEventListener("click", function () {
        selectedText.textContent = this.getAttribute("data-value");
        selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
        optionsList.classList.add("hidden");
        trigger.setAttribute("aria-expanded", "false");
      });
    }

    document.addEventListener("click", function () {
      optionsList.classList.add("hidden");
      trigger.setAttribute("aria-expanded", "false");
    });
  })(customSelects[i]);
}
