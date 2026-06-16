var htmlTag = document.getElementById("htmlTag");
var themeToggleButton = document.getElementById("theme-toggle-button");
var sections = document.querySelectorAll("section");
var navLinks = document.querySelectorAll(".nav-links a");
var portfolioGrid = document.querySelectorAll(".portfolio-item");
var portfolioFilters = document.querySelectorAll(".portfolio-filter");
var testimonialsCarousel = document.getElementById("testimonials-carousel");
var nextTestimonial = document.getElementById("next-testimonial");
var prevTestimonial = document.getElementById("prev-testimonial");
var cards = document.querySelectorAll(".testimonial-card");
var currentIndex = 0;
var indicators = document.querySelectorAll(".carousel-indicator");
var visibleCards = 3;
var maxIndex = cards.length - visibleCards ;
var scrollToTop = document.getElementById("scroll-to-top");
var gearIcon = document.getElementById("settings-toggle");
var sidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var resetSettings = document.getElementById("reset-settings");
var themeColorsGrid = document.getElementById("theme-colors-grid");
var fontOptions = document.querySelectorAll(".font-option");

if (localStorage.getItem("theme") === "light") {
  htmlTag.classList.remove("dark");
} else {
  htmlTag.classList.add("dark");
}

themeToggleButton.addEventListener("click", function () {
  htmlTag.classList.toggle("dark");
  if (htmlTag.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

function onScroll() {
  var scrollPosition = window.scrollY;
  for (let i = 0; i < navLinks.length; i++) {
    var currentLink = navLinks[i].getAttribute("href");
    var section = document.querySelector(currentLink);
    if (!section) continue;
    var top = section.offsetTop - 200;
    var bottom = top + section.offsetHeight;

    if (scrollPosition >= top && scrollPosition < bottom) {
      for (let j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active");
      }
      navLinks[i].classList.add("active");
    }
  }
}

window.addEventListener("scroll", function () {
  onScroll();
});

for (let i = 0; i < portfolioFilters.length; i++) {
  portfolioFilters[i].addEventListener("click", function () {
    for (let j = 0; j < portfolioFilters.length; j++) {
      portfolioFilters[j].classList.remove("active");
    }
    portfolioFilters[i].classList.add("active");

    var filter = portfolioFilters[i].getAttribute("data-filter");

    for (let k = 0; k < portfolioGrid.length; k++) {
      var category = portfolioGrid[k].getAttribute("data-category");
      if (filter === "all" || filter === category) {
        portfolioGrid[k].classList.remove("hidden");
        portfolioGrid[k].classList.remove("animate");
        portfolioGrid[k].offsetWidth;
        portfolioGrid[k].classList.add("animate");
      } else {
        portfolioGrid[k].classList.add("hidden");
        portfolioGrid[k].classList.remove("animate");
      }
    }
  });
}

nextTestimonial.addEventListener("click", function () {
  changeCard(1);
});
prevTestimonial.addEventListener("click", function () {
  changeCard(-1);
});
function sliderCards() {
  testimonialsCarousel.style.transform =
    "translateX(" + currentIndex * 33.33 + "%)";
  for (let i = 0; i < indicators.length; i++) {
    indicators[i].classList.remove("bg-slate-400");
    indicators[i].classList.remove("bg-accent");
    if (i === currentIndex) {
      indicators[i].style.backgroundColor = "var(--color-primary)";
      indicators[i].classList.remove("bg-slate-400");
      indicators[i].classList.add("indicator-selected");
    } else {
      indicators[i].style.backgroundColor = "";
      indicators[i].classList.remove("indicator-selected");
    }
  }
}

for (let i = 0; i < indicators.length; i++) {
  indicators[i].addEventListener("click", function () {
    currentIndex = i;
    sliderCards();
  });
}
sliderCards();
function changeCard(num) {
  currentIndex += num;

  if (currentIndex > maxIndex) {
    currentIndex = 0;
  } else if (currentIndex < 0) {
    currentIndex = maxIndex;
  }
  sliderCards();
}

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollToTop.classList.remove("opacity-0", "invisible");
    scrollToTop.classList.add("opacity-100", "visible");
  } else {
    scrollToTop.classList.add("opacity-0", "invisible");
    scrollToTop.classList.remove("opacity-100", "visible");
  }
});
scrollToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0 });
});

gearIcon.addEventListener("click", function () {
  sidebar.classList.remove("translate-x-full");
});

closeSettings.addEventListener("click", function () {
  sidebar.classList.add("translate-x-full");
});

var fontsList = {
  alexandria: "'Alexandria', sans-serif",
  tajawal: "'Tajawal', sans-serif",
  cairo: "'Cairo', sans-serif",
};
for (let i = 0; i < fontOptions.length; i++) {
  let font = fontOptions[i];
  font.addEventListener("click", function () {
    var data = font.getAttribute("data-font");
    document.body.style.fontFamily = fontsList[data];
    localStorage.setItem("font", data);
  });
}

var savedFont = localStorage.getItem("font");

if (savedFont) {
  document.body.style.fontFamily = fontsList[savedFont];
}

var colors = [
  { primary: "#a855f7", secondary: "#3b82f6" },
  { primary: "#ec4899", secondary: "#f97316" },
  { primary: "#22c55e", secondary: "#10b981" },
  { primary: "#3b82f6", secondary: "#06b6d4" },
  { primary: "#ef4444", secondary: "#f43f5e" },
  { primary: "#f59e0b", secondary: "#f97316" },
];
var colorsList = "";
for (let i = 0; i < colors.length; i++) {
  var color = colors[i];

  colorsList += `
    <div class="circle-dv" style="--clr: ${colors[i].primary};">
        <button type="button"
            class="color-circle"
            style="background-image: linear-gradient(to right, ${colors[i].primary}, ${colors[i].secondary})"
            data-primary="${colors[i].primary}"
            data-secondary="${colors[i].secondary}">
        </button>
    </div>`;
}
themeColorsGrid.innerHTML = colorsList;

var colorCircles = document.querySelectorAll(".color-circle");
for (let i = 0; i < colorCircles.length; i++) {
  colorCircles[i].addEventListener("click", function () {
    for (let j = 0; j < colorCircles.length; j++) {
      colorCircles[j].parentElement.classList.remove("selected");
    }

    colorCircles[i].parentElement.classList.add("selected");

    var primary = colorCircles[i].getAttribute("data-primary");
    var secondary = colorCircles[i].getAttribute("data-secondary");
    htmlTag.style.setProperty("--color-primary", primary);
    htmlTag.style.setProperty("--color-secondary", secondary);
    htmlTag.style.setProperty("--color-accent", secondary);
    localStorage.setItem("primaryColor", primary);
    localStorage.setItem("secondaryColor", secondary);
  });
}

var savedPrimary = localStorage.getItem("primaryColor");
var savedSecondary = localStorage.getItem("secondaryColor");

if (savedPrimary && savedSecondary) {
  htmlTag.style.setProperty("--color-primary", savedPrimary);
  htmlTag.style.setProperty("--color-secondary", savedSecondary);
  htmlTag.style.setProperty("--color-accent", savedSecondary);
}

resetSettings.addEventListener("click", function () {
  for (let j = 0; j < colorCircles.length; j++) {
    colorCircles[j].parentElement.classList.remove("selected");
  }

  document.body.style.fontFamily = "";
  htmlTag.style.removeProperty("--color-primary");
  htmlTag.style.removeProperty("--color-secondary");
  htmlTag.style.removeProperty("--color-accent");
  localStorage.removeItem("primaryColor");
  localStorage.removeItem("secondaryColor");
  localStorage.removeItem("font");
});
