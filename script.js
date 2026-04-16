const appState = {
  personalized: true,
  locationShared: true,
  weeklySpend: [
    { day: "M", amount: 9.8 },
    { day: "T", amount: 12.4 },
    { day: "W", amount: 7.65 },
    { day: "T", amount: 11.9 },
    { day: "F", amount: 14.2 },
    { day: "S", amount: 10.4 },
    { day: "S", amount: 11.99 }
  ],
  vendors: [
    {
      id: "harvest-bowl",
      name: "Harvest Bowl Co.",
      type: "On-campus",
      crowd: "Light crowd",
      crowdLevel: "Light",
      meta: "Warm grain bowls, salad bar, and quick protein add-ons",
      tags: ["Vegetarian-friendly", "High protein", "Under 5 min"],
      personalizedReason: "Recommended because it matches your protein goal and has a short line before lunch rush.",
      nonPersonalizedReason: null,
      distance: "4 min walk",
      rating: 4.7,
      personalizedOrder: 1,
      nonPersonalizedOrder: 4
    },
    {
      id: "street-wok",
      name: "Street Wok Express",
      type: "On-campus",
      crowd: "Busy now",
      crowdLevel: "Busy",
      meta: "Rice bowls and noodle plates with customizable vegetables",
      tags: ["Comfort food", "Vegetable-forward", "Late lunch"],
      personalizedReason: "Suggested because you usually choose filling meals on heavier class days.",
      nonPersonalizedReason: null,
      distance: "6 min walk",
      rating: 4.4,
      personalizedOrder: 2,
      nonPersonalizedOrder: 5
    },
    {
      id: "juniper-deli",
      name: "Juniper Deli Market",
      type: "Off-campus partner",
      crowd: "Moderate",
      crowdLevel: "Moderate",
      meta: "Sandwiches, soups, and lighter grab-and-go meals",
      tags: ["Dining dollars accepted", "Nut-aware", "Quick stop"],
      personalizedReason: "Recommended for a lower-spend meal that keeps you on pace for the day.",
      nonPersonalizedReason: null,
      distance: "9 min shuttle",
      rating: 4.6,
      personalizedOrder: 3,
      nonPersonalizedOrder: 6
    },
    {
      id: "cedar-flame",
      name: "Cedar Flame Grill",
      type: "Off-campus partner",
      crowd: "Light crowd",
      crowdLevel: "Light",
      meta: "Mediterranean plates, wraps, and customizable sides",
      tags: ["Fresh options", "Balanced plate", "Top reviewed"],
      personalizedReason: "Suggested because it aligns with your recent healthier choices and strong student reviews.",
      nonPersonalizedReason: null,
      distance: "11 min walk",
      rating: 4.8,
      personalizedOrder: 4,
      nonPersonalizedOrder: 7
    },
    {
      id: "north-quad-noodle",
      name: "North Quad Noodle Bar",
      type: "On-campus",
      crowd: "Moderate",
      crowdLevel: "Moderate",
      meta: "Custom noodle bowls with broth options, greens, and protein boosts",
      tags: ["Build-your-own", "Protein add-ons", "Open late"],
      personalizedReason: "Suggested for your post-evening-class routine when you need a filling meal with quick customization.",
      nonPersonalizedReason: null,
      distance: "5 min walk",
      rating: 4.5,
      personalizedOrder: 5,
      nonPersonalizedOrder: 1
    },
    {
      id: "maple-street-taqueria",
      name: "Maple Street Taqueria",
      type: "Off-campus partner",
      crowd: "Light crowd",
      crowdLevel: "Light",
      meta: "Street-style tacos, rice bowls, and fast counter pickup",
      tags: ["High value", "Dining dollars accepted", "Fast pickup"],
      personalizedReason: "Recommended as a budget-friendly pick that still fits your higher-protein targets.",
      nonPersonalizedReason: null,
      distance: "10 min walk",
      rating: 4.7,
      personalizedOrder: 6,
      nonPersonalizedOrder: 2
    },
    {
      id: "green-fork-kitchen",
      name: "Green Fork Kitchen",
      type: "Off-campus partner",
      crowd: "Busy now",
      crowdLevel: "Busy",
      meta: "Seasonal bowls, wraps, and grain plates with fresh ingredient swaps",
      tags: ["Vegetarian-friendly", "Fresh options", "Meal prep style"],
      personalizedReason: "Suggested because your recent choices favor lighter meals with balanced ingredients.",
      nonPersonalizedReason: null,
      distance: "8 min shuttle",
      rating: 4.3,
      personalizedOrder: 7,
      nonPersonalizedOrder: 3
    }
  ]
};

const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("backdrop");
const menuButton = document.getElementById("menuButton");
const personalizeToggle = document.getElementById("personalizeToggle");
const locationToggle = document.getElementById("locationToggle");
const vendorViewport = document.getElementById("vendorViewport");
const vendorGrid = document.getElementById("vendorGrid");
const vendorPrevButton = document.getElementById("vendorPrev");
const vendorNextButton = document.getElementById("vendorNext");
const weeklyChart = document.getElementById("weeklyChart");
const vendorSubtitle = document.getElementById("vendorSubtitle");
const VENDOR_SCROLL_FALLBACK = 320;
let vendorIndex = 0;

function renderChart() {
  if (!weeklyChart) {
    return;
  }

  const maxAmount = Math.max(...appState.weeklySpend.map((entry) => entry.amount));

  weeklyChart.innerHTML = appState.weeklySpend
    .map((entry) => {
      const height = Math.max(20, Math.round((entry.amount / maxAmount) * 100));

      return `
        <div class="chart-bar">
          <div class="chart-bar__value">$${entry.amount.toFixed(2)}</div>
          <div class="chart-bar__track">
            <div class="chart-bar__fill" style="height:${height}%"></div>
          </div>
          <div class="chart-bar__label">${entry.day}</div>
        </div>
      `;
    })
    .join("");
}

function vendorReasonText(vendor) {
  if (appState.personalized) {
    return vendor.personalizedReason;
  }

  return vendor.nonPersonalizedReason;
}

function getOrderedVendors() {
  const orderKey = appState.personalized ? "personalizedOrder" : "nonPersonalizedOrder";

  return [...appState.vendors].sort((vendorA, vendorB) => vendorA[orderKey] - vendorB[orderKey]);
}

function renderVendors() {
  if (!vendorGrid || !vendorSubtitle) {
    return;
  }

  vendorGrid.innerHTML = getOrderedVendors()
    .map((vendor) => {
      const reason = vendorReasonText(vendor);
      const locationText = appState.locationShared
        ? vendor.distance
        : "Enable location for time estimates";

      return `
        <article class="vendor-card" data-crowd="${vendor.crowdLevel}" role="listitem">
          <div class="vendor-topline">
            <span class="vendor-type">${vendor.type}</span>
            <span class="vendor-crowd">${vendor.crowd}</span>
          </div>
          <h3>${vendor.name}</h3>
          <p class="vendor-meta">${vendor.meta}</p>
          <div class="tag-row">
            ${vendor.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
          <p class="vendor-reason"${reason ? "" : " hidden"}>${reason ?? ""}</p>
          <div class="vendor-footer">
            <span>${locationText}</span>
            <span class="vendor-rating">&#9733; ${vendor.rating.toFixed(1)}/5</span>
          </div>
        </article>
      `;
    })
    .join("");

  if (appState.personalized) {
    vendorSubtitle.textContent = "Personalized picks based on your food goals and recent choices.";
  } else if (appState.locationShared) {
    vendorSubtitle.textContent = "Browsing mode shows strong options based on crowd level, distance, and student ratings.";
  } else {
    vendorSubtitle.textContent = "Browsing mode shows strong options based on crowd level and student ratings.";
  }

  syncVendorCarousel("none");
}

function getVendorCarouselMetrics() {
  if (!vendorGrid || !vendorViewport) {
    return { maxIndex: 0, step: VENDOR_SCROLL_FALLBACK };
  }

  const firstCard = vendorGrid.querySelector(".vendor-card");

  if (!firstCard) {
    return { maxIndex: 0, step: VENDOR_SCROLL_FALLBACK };
  }

  const gridStyles = window.getComputedStyle(vendorGrid);
  const gap = Number.parseFloat(gridStyles.columnGap || gridStyles.gap || "0") || 0;
  const step = Math.round(firstCard.getBoundingClientRect().width + gap);
  const visibleCards = Math.max(1, Math.floor((vendorViewport.clientWidth + gap) / step));
  const maxIndex = Math.max(0, vendorGrid.children.length - visibleCards);

  return { maxIndex, step };
}

function syncVendorCarousel(mode = "smooth") {
  if (!vendorGrid) {
    return;
  }

  const { maxIndex, step } = getVendorCarouselMetrics();
  vendorIndex = Math.min(Math.max(0, vendorIndex), maxIndex);
  vendorGrid.style.transition = mode === "none" ? "none" : "transform 280ms ease";
  vendorGrid.style.transform = `translateX(${-vendorIndex * step}px)`;

  if (vendorPrevButton) {
    vendorPrevButton.disabled = vendorIndex === 0;
  }

  if (vendorNextButton) {
    vendorNextButton.disabled = vendorIndex >= maxIndex;
  }
}

function moveVendorCarousel(direction) {
  const { maxIndex } = getVendorCarouselMetrics();
  vendorIndex = Math.min(maxIndex, Math.max(0, vendorIndex + direction));
  syncVendorCarousel();
}

function setPersonalizationState() {
  if (personalizeToggle) {
    personalizeToggle.classList.toggle("is-off", !appState.personalized);
    personalizeToggle.setAttribute("aria-pressed", String(appState.personalized));
    personalizeToggle.textContent = appState.personalized
      ? "Disable Personalization"
      : "Enable Personalization";
  }

  document.body.classList.toggle("personalization-off", !appState.personalized);
  renderVendors();
}

function setLocationState() {
  if (locationToggle) {
    locationToggle.classList.toggle("is-off", !appState.locationShared);
    locationToggle.setAttribute("aria-pressed", String(appState.locationShared));
    locationToggle.textContent = appState.locationShared
      ? "Disable Location"
      : "Enable Location";
  }

  renderVendors();
}

function openSidebar() {
  if (!sidebar || !backdrop) {
    return;
  }

  sidebar.classList.add("is-open");
  sidebar.setAttribute("aria-hidden", "false");
  backdrop.hidden = false;
  document.body.classList.add("sidebar-open");
}

function closeSidebar() {
  if (!sidebar || !backdrop) {
    return;
  }

  sidebar.classList.remove("is-open");
  sidebar.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
  document.body.classList.remove("sidebar-open");
}

if (menuButton) {
  menuButton.addEventListener("click", () => {
    if (sidebar && sidebar.classList.contains("is-open")) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });
}

if (backdrop) {
  backdrop.addEventListener("click", closeSidebar);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSidebar();
  }
});

if (personalizeToggle) {
  personalizeToggle.addEventListener("click", () => {
    appState.personalized = !appState.personalized;
    setPersonalizationState();
  });
}

if (locationToggle) {
  locationToggle.addEventListener("click", () => {
    appState.locationShared = !appState.locationShared;
    setLocationState();
  });
}

if (sidebar) {
  sidebar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });
}

if (vendorPrevButton) {
  vendorPrevButton.addEventListener("click", () => moveVendorCarousel(-1));
}

if (vendorNextButton) {
  vendorNextButton.addEventListener("click", () => moveVendorCarousel(1));
}

if (vendorViewport) {
  window.addEventListener("resize", () => {
    syncVendorCarousel("none");
  });
}

renderChart();
setPersonalizationState();
setLocationState();
