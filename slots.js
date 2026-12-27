(() => {
  const cards = [...document.querySelectorAll(".game-grid .game-card")];
  const filterButtons = [...document.querySelectorAll(".slots-filter-button")];
  const searchButton = document.querySelector(".slots-search-button");
  const searchPanel = document.querySelector(".slots-search-panel");
  const searchInput = document.getElementById("slots-search-input");
  const resultCount = document.querySelector(".slots-catalog-meta .slots-result-count");
  const emptyState = document.querySelector(".slots-empty-state");
  const liveJpButton = document.querySelector(".slots-live-jp");
  const popularGames = new Set([
    "mahjong ways",
    "mahjong 2 ways",
    "mahjong 3 ways",
    "gates of olympus",
    "sweet bonanza",
    "lucky neko",
    "double fortune",
    "starlight princess"
  ]);
  const freeSpinGames = new Set([
    "gates of olympus",
    "gates of olympus super",
    "sweet bonanza",
    "sweet bonanza 2500",
    "sweet bonanza xmas",
    "starlight princess",
    "starlight princess 1000",
    "queen of bounty",
    "the dog house"
  ]);
  const classicGames = new Set([
    "5 lions",
    "crazy 777",
    "super ace",
    "double fortune",
    "fruit party",
    "golden joker"
  ]);

  cards.forEach((card, index) => {
    const name = card.querySelector("h3")?.textContent.trim() || "";
    const normalizedName = name.toLowerCase();
    const percentage = Math.round((60 + Math.random() * 39) * 10) / 10;
    const percentageText = Number.isInteger(percentage) ? `${percentage}` : percentage.toFixed(1);
    const display = card.querySelector(".game-percentage");
    const fill = card.querySelector(".percentage-fill");
    const value = card.querySelector(".percentage-value");

    card.dataset.gameName = normalizedName;
    card.dataset.rtp = String(percentage);
    card.dataset.new = String(index < 12);
    card.dataset.popular = String(popularGames.has(normalizedName));
    card.dataset.freeSpin = String(freeSpinGames.has(normalizedName));
    card.dataset.classic = String(classicGames.has(normalizedName));

    if (display && fill && value) {
      display.classList.add(percentage > 80 ? "rtp-high" : "rtp-medium");
      display.setAttribute("aria-label", `Persentase simulasi ${percentageText} persen`);
      fill.style.width = `${percentage}%`;
      value.textContent = `${percentageText}%`;
    }
  });

  let activeFilter = "all";

  function updateVisibleGames() {
    const query = searchInput?.value.trim().toLocaleLowerCase("id") || "";
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesSearch = !query || card.dataset.gameName.includes(query);
      const matchesFilter = (() => {
        switch (activeFilter) {
          case "live-rtp":
            return Number(card.dataset.rtp) >= 80;
          case "new":
            return card.dataset.new === "true";
          case "popular":
            return card.dataset.popular === "true";
          case "freespin":
            return card.dataset.freeSpin === "true";
          case "classic":
            return card.dataset.classic === "true";
          default:
            return true;
        }
      })();
      const visible = matchesSearch && matchesFilter;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (resultCount) {
      resultCount.textContent = `${visibleCount} game${visibleCount === 1 ? "" : "s"} tersedia`;
    }
    if (emptyState) emptyState.hidden = visibleCount > 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      const label = button.textContent.trim().toLowerCase();
      activeFilter = label === "live rtp"
        ? "live-rtp"
        : label === "new"
          ? "new"
          : label === "popular"
            ? "popular"
            : label.includes("freespin")
              ? "freespin"
              : label === "classic slot"
                ? "classic"
                : "all";
      updateVisibleGames();
    });
  });

  searchButton?.addEventListener("click", () => {
    if (!searchPanel || !searchInput) return;
    searchPanel.hidden = !searchPanel.hidden;
    if (!searchPanel.hidden) searchInput.focus();
    else {
      searchInput.value = "";
      updateVisibleGames();
    }
  });

  searchInput?.addEventListener("input", updateVisibleGames);

  liveJpButton?.addEventListener("click", () => {
    const active = liveJpButton.classList.toggle("active");
    liveJpButton.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll(".game-image-trigger").forEach((trigger) => {
    let hidePlayTimer;
    const card = trigger.closest(".game-card");
    const gameName = card?.querySelector("h3")?.textContent.trim() || "game";

    trigger.addEventListener("click", () => {
      if (!card) return;
      window.clearTimeout(hidePlayTimer);
      card.classList.add("play-visible");
      trigger.setAttribute("aria-pressed", "true");
      hidePlayTimer = window.setTimeout(() => {
        card.classList.remove("play-visible");
        trigger.setAttribute("aria-pressed", "false");
      }, 1000);
    });
  });

  updateVisibleGames();
})();
