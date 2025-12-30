// import Swal from 'sweetalert2'
"use strict";

const html = {
  themeToggleButton: document.getElementById("theme-toggle-button"),
  header: document.querySelector("#header .container"),
  navLinks: document.querySelector("#navLinks"),
  navLinksAll: document.querySelectorAll("#navLinks a"),
  scrollBtn: document.getElementById("scroll-to-top"),
  linksSection: document.querySelectorAll("section[id]"),
  portfolioFilters: document.querySelectorAll("#portfolio button"),
  portfolioItems: document.querySelectorAll("#portfolio .portfolio-item"),
  allForm: document.getElementById("form"),
  form: document.querySelectorAll("#form input"),
  formButton: document.getElementById("formButton"),
  falseInfo: document.getElementById("falseInfo"),
  budgetSelect: document.querySelectorAll(
    ".custom-select-wrapper .custom-select"
  ),
  customOptionsBudget: document.querySelectorAll(
    "#budget-label .custom-options"
  ),
  settingsSidebar: document.getElementById("settings-sidebar"),
  settingsToggle: document.getElementById("settings-toggle"),
  closeSettings: document.getElementById("close-settings"),
  // font-option
  fontOption: document.querySelectorAll(".font-option"),
  resetSettings: document.getElementById("reset-settings"),
  // color theme
  themeColorsGrid: document.getElementById("theme-colors-grid"),
};
// font-option

// settings-toggle
html.settingsToggle.addEventListener("click", function (e) {
  e.stopPropagation();
  html.settingsSidebar.classList.remove("translate-x-full");
  this.style.right = "20rem";
});
// closeSettings
function closeSettings() {
  html.settingsSidebar.classList.add("translate-x-full");
  html.settingsToggle.style.right = "0";
}

html.closeSettings.addEventListener("click", function (e) {
  e.preventDefault();
  closeSettings();
});
html.settingsSidebar.addEventListener("click", (e) => e.stopPropagation());
document.addEventListener("click", function () {
  closeSettings();
});

// form select
html.budgetSelect.forEach((el) => {
  let option = el.nextElementSibling;
  let icon = el.firstElementChild;

  el.addEventListener("click", function (e) {
    e.stopPropagation();
    option.classList.toggle("hidden");
    if (!option.classList.contains("hidden")) {
      icon.nextElementSibling.classList.remove("fa-chevron-down");
      icon.nextElementSibling.classList.add("fa-chevron-up");
    } else {
      icon.nextElementSibling.classList.remove("fa-chevron-up");
      icon.nextElementSibling.classList.add("fa-chevron-down");
    }
  });

  option.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  document.addEventListener("click", function () {
    option.classList.add("hidden");
    if (!option.classList.contains("hidden")) {
      icon.nextElementSibling.classList.remove("fa-chevron-down");
      icon.nextElementSibling.classList.add("fa-chevron-up");
    } else {
      icon.nextElementSibling.classList.remove("fa-chevron-up");
      icon.nextElementSibling.classList.add("fa-chevron-down");
    }
  });

  const options = option.querySelectorAll(".custom-options .custom-option");
  options.forEach((opt) => {
    opt.addEventListener("click", function (e) {
      const value = this.getAttribute("data-value");
      icon.innerHTML = value;
      option.classList.add("hidden");
      icon.nextElementSibling.classList.remove("fa-chevron-up");
      icon.nextElementSibling.classList.add("fa-chevron-down");
    });
  });
});
// .........................................

// All theme Change
html.themeToggleButton.addEventListener("click", function () {
  const theme = document.documentElement.classList.contains("dark");
  if (theme) {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.classList.remove("light");
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }
});
// ........................................................................
// Mobile Menu
function mobileMenu() {
  const button = document.createElement("button");
  button.className =
    "mobile-menu-btn lg:hidden text-slate-900 dark:text-white text-2xl focus:outline-none";
  button.type = "button";
  button.ariaLabel = "فتح القائمه";
  button.innerHTML = `<i class="fa-solid fa-bars"></i>`;
  html.header.append(button);
  button.addEventListener("click", function () {
    button.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
    button.ariaLabel = "اغلاق القائمه";

    html.navLinks.classList.toggle("active");
    if (!html.navLinks.classList.contains("active")) {
      button.innerHTML = `<i class="fa-solid fa-bars"></i>`;
    button.ariaLabel = "فتح القائمه";

    }
  });
}
// ........................................................................
// Set Active Link
function setActiveLink() {
  const links = html.navLinksAll;
  links.forEach((link) => {
    link.addEventListener("click", function () {
      links.forEach((lnk) => lnk.classList.remove("active"));
      link.classList.add("active");
    });
  });
}
// ........................................................................
// scroll to top button
function scrollToTop() {
  if (window.scrollY > 300) {
    html.scrollBtn.classList.remove("opacity-0", "invisible");
    html.scrollBtn.classList.add("opacity-100", "visible");
  } else {
    html.scrollBtn.classList.remove("opacity-100", "visible");
    html.scrollBtn.classList.add("opacity-0", "invisible");
  }
}
html.scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
// ........................................................................
// active link on scroll
function activeLinkOnScroll() {
  const links = html.navLinksAll;
  const fromTop = window.scrollY;
  html.linksSection.forEach((section) => {
    if (
      section.offsetTop <= fromTop &&
      section.offsetTop + section.offsetHeight > fromTop
    ) {
      const id = section.getAttribute("id");
      links.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
}
// ........................................................................
// portfolio-filter
function portfolioFilter() {
  html.portfolioFilters.forEach((filter) => {
    filter.addEventListener("click", (e) => {
      const category = e.currentTarget.getAttribute("data-filter");

      html.portfolioFilters.forEach((btn) => {
        btn.classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
          "hover:shadow-lg",
          "hover:shadow-primary/50"
        );
      });

      // Add active class to the clicked button
      e.currentTarget.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "hover:shadow-lg",
        "hover:shadow-primary/50"
      );

      // Show/Hide portfolio items

      html.portfolioItems.forEach((item) => {
        if (
          category === "all" ||
          item.getAttribute("data-category") === category
        ) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
      localStorage.setItem("selectedPortfolioFilter", category);
    });
  });
}
// ........................................................................
// validate form
function validation() {
  const fromRegex = {
    name: /^[A-Za-z ]{2,50}$/,
    email: /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim,
    phone: /^(\+201|01|00201)[0-2,5]{1}[0-9]{8}/,
  };
  const mgs = {
    name: "الاسم الكامل يجب أن يحتوي على حروف ومسافات فقط (2-50 حرفًا).",
    email: "البريد الإلكتروني غير صالح. يرجى إدخال بريد إلكتروني صحيح.",
    phone:
      "رقم الهاتف غير صالح. يجب أن يبدأ بـ +201 أو 01 أو 00201 ويتبعه 9 أرقام.",
  };
  const errorMsg = document.createElement("span");
  (errorMsg.className = "error-message"), "text-red-500", "text-sm", "mt-1";
  let isValid = true;
  html.form.forEach((input) => {
    const errorMessageElement = input.nextElementSibling;
    // <span class="error-message text-red-500 text-sm mt-1"></span>

    if (fromRegex[input.id].test(input.value)) {
      errorMessageElement.textContent = "";
      errorMsg.textContent = "";
      input.classList.remove("border-red-500");
      input.classList.add("border-green-500");
    } else {
      errorMessageElement.textContent = mgs[input.id];
      input.classList.add("border-red-500");
      input.classList.remove("border-green-500");
      isValid = false;
    }
  });
  return isValid;
}
function validateForm() {
  if (validation()) {
    html.falseInfo.innerHTML = "";
    html.form.forEach((input) => {
      input.value = "";

      Swal.fire({
        title: "تم ارسال رسالتك بنجاح!",
        text: "شكرا لتواصلك, سيتم التواصل معك قريبا.",
        icon: "success",
        theme: `${localStorage.getItem("theme")}`,
        confirmButtonText: "حسنا",
        timer: 500,
      });
    });
  } else {
    html.falseInfo.innerHTML = "يرجى إدخال تفاصيل المشروع";
  }
}
html.formButton.addEventListener("click", validateForm);
// html.formButton.addEventListener("click", validateForm);
// ........................................................................

// DOMContentLoaded event

document.addEventListener("DOMContentLoaded", function () {
  //load color theme
  const savedThemeColor = JSON.parse(localStorage.getItem("theme-color"));
  if (savedThemeColor) {
    const { primary, secondary, accent, title } = savedThemeColor;

    document.documentElement.style = `--color-primary: ${primary}; --color-secondary: ${secondary}; --color-accent: ${accent};`;

    for (const btn of html.themeColorsGrid.children) {
      if (btn.title === title) {
        btn.classList.add(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "ring-offset-white",
          "dark:ring-offset-slate-900"
        );
      } else {
        btn.classList.remove(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "ring-offset-white",
          "dark:ring-offset-slate-900"
        );
      }
    }
  }
  // load font
  const savedFont = localStorage.getItem("font") || "tajawal";
  document.body.classList.remove(
    "font-tajawal",
    "font-cairo",
    "font-alexandria"
  );
  document.body.classList.add(`font-${savedFont}`);
  localStorage.setItem("font", savedFont);
  html.fontOption.forEach((font) => {
    const dataFont = font.getAttribute("data-font");

    if (dataFont === savedFont) {
      font.classList.add(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
        "dark:border-slate-700"
      );
      font.classList.remove("border-slate-200", "dark:border-slate-700");
    } else {
      font.classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800"
      );
      font.classList.add("border-slate-200", "dark:border-slate-700");
    }

    font.addEventListener("click", function () {
      fontForEach();
      document.body.classList.remove(
        "font-tajawal",
        "font-cairo",
        "font-alexandria"
      );
      document.body.classList.add(`font-${dataFont}`);
      this.classList.add(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
        "dark:border-slate-700"
      );
      this.classList.remove("border-slate-200", "dark:border-slate-700");

      localStorage.setItem("font", dataFont);
    });
  });

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    this.documentElement.classList.remove("light", "dark");
    this.documentElement.classList.add(savedTheme);
  } else {
    this.documentElement.classList.add("dark");
  }
  // Load saved portfolio filter from localStorage
  const savedFilter =
    localStorage.getItem("selectedPortfolioFilter") ||
    localStorage.setItem("selectedPortfolioFilter", "all");

  if (savedFilter) {
    html.portfolioFilters.forEach((filter) => {
      if (filter.getAttribute("data-filter") === savedFilter) {
        filter.classList.add(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
          "hover:shadow-lg",
          "hover:shadow-primary/50"
        );
        html.portfolioItems.forEach((item) => {
          if (
            savedFilter === "all" ||
            item.getAttribute("data-category") === savedFilter
          ) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });
      }
    });
  }
  // ........................................................
  mobileMenu();
  // ........................................................
  setActiveLink();
  // ........................................................
  window.addEventListener("scroll", scrollToTop);
  // ........................................................
  window.addEventListener("scroll", activeLinkOnScroll);
  // ........................................................
  portfolioFilter();
  // ........................................................
});
html.resetSettings.addEventListener("click", function () {
  localStorage.setItem("font", "tajawal");

  const s = document.getElementById("mainFont");
  document.body.classList.remove(
    "font-tajawal",
    "font-cairo",
    "font-alexandria"
  );

  function fontForEach() {
    html.fontOption.forEach((font) => {
      font.classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
        "dark:border-slate-700"
      );
      font.classList.add("border-slate-200", "dark:border-slate-700");
    });
  }
  // html.fontOption.forEach((font) => {
  //   font.classList.remove(
  //     "active",
  //     "border-primary",
  //     "bg-slate-50",
  //     "dark:bg-slate-800",
  //     "dark:border-slate-700"
  //   );
  //   font.classList.add("border-slate-200", "dark:border-slate-700");
  // });

  fontForEach();
  s.classList.add(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
    "dark:border-slate-700"
  );
  s.classList.remove("border-slate-200", "dark:border-slate-700");

  document.body.classList.add(`font-tajawal`);

  const defaultTheme = {
    title: "Purple Blue",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#a855f7",
  };

  localStorage.setItem("theme-color", JSON.stringify(defaultTheme));
  const buttons = html.themeColorsGrid.children;
  for (const btn of buttons) {
    btn.classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900"
    );
    const savedThemeColor = JSON.parse(localStorage.getItem("theme-color"));

    if (btn.getAttribute("title") === savedThemeColor.title) {
      btn.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900"
      );
      document.documentElement.style = `--color-primary: ${savedThemeColor.primary}; --color-secondary: ${savedThemeColor.secondary}; --color-accent: ${savedThemeColor.accent};`;
    }
  }
});

// theme color
function ie() {
  const colors = [
    {
      title: "Purple Blue",
      primary: "#6366f1",
      secondary: "#8b5cf6",
      accent: "#a855f7",
    },
    {
      title: "Pink Orange",
      primary: "#ec4899",
      secondary: "#f97316",
      accent: "#fb923c",
    },
    {
      title: "Green Emerald",
      primary: "#10b981",
      secondary: "#059669",
      accent: "#34d399",
    },
    {
      title: "Blue Cyan",
      primary: "#3b82f6",
      secondary: "#06b6d4",
      accent: "#22d3ee",
    },
    {
      title: "Red Rose",
      primary: "#ef4444",
      secondary: "#f43f5e",
      accent: "#fb7185",
    },
    {
      title: "Amber Orange",
      primary: "#f59e0b",
      secondary: "#ea580c",
      accent: "#fbbf24",
    },
  ];

  colors.forEach((theme) => {
    const gt = document.createElement("button");
    gt.classList.add(
      "w-12",
      "h-12",
      "rounded-full",
      "cursor-pointer",
      "transition-transform",
      "hover:scale-110",
      "border-2",
      "border-slate-200",
      "dark:border-slate-700",
      "hover:border-primary",
      "shadow-sm"
    );
    // style="background: linear-gradient(135deg, rgb(236, 72, 153), rgb(249, 115, 22));"
    gt.style.background = `linear-gradient(${theme.primary}, ${theme.secondary}`;
    gt.setAttribute("title", theme.title);
    gt.setAttribute("data-primary", theme.primary);
    gt.setAttribute("data-secondary", theme.secondary);
    gt.setAttribute("data-accent", theme.accent);
    html.themeColorsGrid.appendChild(gt);
  });

  let sa = html.themeColorsGrid.children;

  for (const btn of sa) {
    btn.addEventListener("click", function () {
      const title = btn.getAttribute("title");
      const primary = btn.getAttribute("data-primary");
      const secondary = btn.getAttribute("data-secondary");
      const accent = btn.getAttribute("data-accent");
      document.documentElement.style = `--color-primary: ${primary}; --color-secondary: ${secondary}; --color-accent: ${accent};`;
      for (const element of sa) {
        element.classList.remove(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "ring-offset-white",
          "dark:ring-offset-slate-900"
        );
      }
      btn.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900"
      );
      localStorage.setItem(
        "theme-color",
        JSON.stringify({ title, primary, secondary, accent })
      );
    });
  }
}

ie();

function fontForEach() {
  html.fontOption.forEach((font) => {
    font.classList.remove(
      "active",
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800",
      "dark:border-slate-700"
    );
    font.classList.add("border-slate-200", "dark:border-slate-700");
  });
}
