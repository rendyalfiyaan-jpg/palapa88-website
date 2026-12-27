(() => {
  const menuButton = document.querySelector('.bottom-navigation-item[aria-label="Menu"]');
  const menuScreen = document.getElementById("menu-screen");

  function syncMenuScreen() {
    const isMenuOpen = window.location.hash === "#menu";
    if (!menuScreen) return;

    menuScreen.hidden = !isMenuOpen;
    const promoScreen = document.getElementById("promo-screen");
    if (isMenuOpen && promoScreen) {
      promoScreen.hidden = true;
    }
    if (isMenuOpen && !menuScreen.getAttribute("src")) {
      menuScreen.src = "menu/?v=deposit-account-1";
    }
  }

  menuButton?.addEventListener("click", (event) => {
    event.preventDefault();
    if (window.location.hash !== "#menu") {
      window.history.pushState(null, "", "#menu");
    }
    syncMenuScreen();
  });

  window.addEventListener("popstate", syncMenuScreen);
  window.addEventListener("hashchange", syncMenuScreen);
  syncMenuScreen();

  const promoScreen = document.getElementById("promo-screen");
  const promoButton = document.querySelector('.bottom-navigation-item[aria-label="Promosi"]');
  const navigationItems = [...document.querySelectorAll(".bottom-navigation-item")];

  function syncPromoScreen() {
    const isPromoOpen = window.location.hash === "#promosi";
    if (promoScreen) {
      promoScreen.hidden = !isPromoOpen;
      if (isPromoOpen && !promoScreen.getAttribute("src")) {
        promoScreen.src = "promosi/";
      }
    }

    navigationItems.forEach((item) => {
      const isActive = item === promoButton && isPromoOpen;
      item.classList.toggle("active", isActive);
      if (isActive) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });

    if (isPromoOpen && menuScreen) {
      menuScreen.hidden = true;
    }
  }

  promoButton?.addEventListener("click", (event) => {
    event.preventDefault();
    if (window.location.hash !== "#promosi") {
      window.history.pushState(null, "", "#promosi");
    }
    syncPromoScreen();
  });

  const gamesButton = document.querySelector('.bottom-navigation-item[aria-label="Games"]');
  gamesButton?.addEventListener("click", (event) => {
    event.preventDefault();
    if (window.location.hash !== "#home") {
      window.history.pushState(null, "", "#home");
    }
    if (promoScreen) promoScreen.hidden = true;
    if (menuScreen) menuScreen.hidden = true;
    document.body.classList.remove("slots-view", "all-games-empty");
    const homeHeader = document.getElementById("home-header");
    const slotsHeader = document.getElementById("slots-header");
    const filterNav = document.querySelector(".slots-filter-nav");
    const slotsToolbar = document.querySelector(".slots-toolbar");
    const allGamesEmptyScreen = document.getElementById("all-games-empty-screen");
    if (homeHeader) homeHeader.hidden = false;
    if (slotsHeader) slotsHeader.hidden = true;
    if (filterNav) filterNav.hidden = true;
    if (slotsToolbar) slotsToolbar.hidden = true;
    if (allGamesEmptyScreen) allGamesEmptyScreen.hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigationItems.forEach((item) => {
      const isActive = item === gamesButton;
      item.classList.toggle("active", isActive);
      if (isActive) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  });

  window.addEventListener("popstate", syncPromoScreen);
  window.addEventListener("hashchange", syncPromoScreen);
  syncPromoScreen();

  const slides = [...document.querySelectorAll(".banner-slide")];
  const indicators = [...document.querySelectorAll(".banner-indicator")];
  let currentSlide = 0;
  let slideTimer;

  function showSlide(index) {
    if (!slides.length || !indicators.length) return;

    slides[currentSlide]?.classList.remove("active");
    indicators[currentSlide]?.classList.remove("active");
    indicators[currentSlide]?.setAttribute("aria-pressed", "false");

    currentSlide = index;
    slides[currentSlide]?.classList.add("active");
    indicators[currentSlide]?.classList.add("active");
    indicators[currentSlide]?.setAttribute("aria-pressed", "true");
  }

  function startSlideTimer() {
    if (slides.length < 2) return;

    window.clearInterval(slideTimer);
    slideTimer = window.setInterval(() => {
      showSlide((currentSlide + 1) % slides.length);
    }, 4000);
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      showSlide(index);
      startSlideTimer();
    });
  });

  const authScreen = document.getElementById("auth-screen");
  const authUsernameInput = authScreen?.querySelector('input[name="username"]');
  const authPasswordInput = authScreen?.querySelector(".auth-password");
  const authDemoMessage = authScreen?.querySelector(".auth-demo-message");
  const authTitle = document.getElementById("auth-title");
  const authSubmit = document.getElementById("auth-submit");
  let authMode = "login";

  function setAuthMode(mode) {
    authMode = mode;
    const isRegister = mode === "register";
    if (authTitle) authTitle.textContent = isRegister ? "Buat akun baru" : "Selamat datang kembali";
    if (authSubmit) authSubmit.textContent = isRegister ? "Daftar" : "Masuk";
    if (authDemoMessage) authDemoMessage.hidden = true;
  }

  function closeAuthScreen() {
    if (!authScreen) return;
    authScreen.hidden = true;
    document.body.classList.remove("auth-open");
    authScreen.querySelector(".auth-form")?.reset();
    setAuthMode("login");
    if (authPasswordInput) authPasswordInput.type = "password";
    authScreen.querySelector(".auth-password-toggle")?.setAttribute("aria-pressed", "false");
    if (authDemoMessage) authDemoMessage.hidden = true;
  }

  authScreen?.querySelector(".auth-close")?.addEventListener("click", closeAuthScreen);
  authScreen?.querySelector(".auth-password-toggle")?.addEventListener("click", (event) => {
    if (!authPasswordInput) return;
    const showPassword = authPasswordInput.type === "password";
    authPasswordInput.type = showPassword ? "text" : "password";
    event.currentTarget.setAttribute("aria-pressed", String(showPassword));
    event.currentTarget.setAttribute(
      "aria-label",
      showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
    );
  });

  authScreen?.querySelector(".auth-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (authDemoMessage) authDemoMessage.hidden = false;
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && authScreen && !authScreen.hidden) {
      closeAuthScreen();
    }
  });

  document.querySelectorAll("button.category-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("button.category-button").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
    });
  });

  const filterNav = document.querySelector(".slots-filter-nav");
  const slotsToolbar = document.querySelector(".slots-toolbar");
  const filterButtons = [...document.querySelectorAll(".slots-filter-button")];

  function activateFilter(button) {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => activateFilter(button));
  });

  const roundTabs = [...document.querySelectorAll("[data-round-mode]")];
  const roundsPanel = document.getElementById("rounds-panel");
  const roundsBody = roundsPanel?.querySelector("tbody");
  const roundRows = roundsBody ? [...roundsBody.querySelectorAll("tr")] : [];
  const recentRoundsTable = roundsPanel?.querySelector(".recent-rounds-table");
  const dailyLeaderboard = roundsPanel?.querySelector(".daily-leaderboard");
  const leaderboardUpdated = document.getElementById("leaderboard-updated");
  const recentRoundsStatus = document.getElementById("recent-rounds-status");

  function refreshRecentRounds() {
    const recentRows = recentRoundsTable
      ? [...recentRoundsTable.querySelectorAll("tbody tr")]
      : [];
    if (!recentRows.length) return;

    const gameNames = [...new Set(recentRows.map(
      (row) => row.querySelector(".round-game .round-truncate")?.textContent.trim()
    ).filter(Boolean))];
    const playerNames = recentRows.map(
      (row) => row.querySelector(".round-player .round-truncate")?.textContent.trim()
    ).filter(Boolean);
    const amounts = recentRows.map(
      (row) => row.querySelector(".round-amount")?.textContent.trim()
    ).filter(Boolean);
    const amountValues = amounts.map((amount) => Number(amount.replace(/[^\d]/g, "")));
    let refreshCount = 0;

    window.setInterval(() => {
      refreshCount += 1;
      recentRows.forEach((row, index) => {
        const gameName = gameNames[(index + refreshCount) % gameNames.length];
        const playerName = playerNames[(index + refreshCount) % playerNames.length];
        const amountIndex = (index + refreshCount) % amounts.length;
        const gameElement = row.querySelector(".round-game .round-truncate");
        const playerElement = row.querySelector(".round-player .round-truncate");
        const amountElement = row.querySelector(".round-amount");

        if (gameElement) gameElement.textContent = gameName;
        if (playerElement) playerElement.textContent = playerName;
        if (amountElement) amountElement.textContent = amounts[amountIndex];
        row.dataset.amount = String(amountValues[amountIndex]);
      });
    }, 1000);
  }

  refreshRecentRounds();

  roundTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (!roundsPanel || !roundsBody) return;

      const isLargestMode = tab.dataset.roundMode === "largest";
      roundTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      if (recentRoundsTable) recentRoundsTable.hidden = isLargestMode;
      if (dailyLeaderboard) dailyLeaderboard.hidden = !isLargestMode;
      if (recentRoundsStatus) recentRoundsStatus.hidden = isLargestMode;
      if (leaderboardUpdated) {
        leaderboardUpdated.hidden = !isLargestMode;
        if (isLargestMode) {
          const updatedAt = new Intl.DateTimeFormat("id-ID", {
            dateStyle: "short",
            timeStyle: "medium"
          }).format(new Date());
          leaderboardUpdated.textContent = `Waktu Pembaruan: ${updatedAt}`;
        }
      }
      roundsPanel.hidden = false;

      const scrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
      tab.closest(".bottom-columns")?.scrollIntoView({
        behavior: scrollBehavior,
        block: "start"
      });
    });
  });

  const allGamesEmptyButton = document.querySelector(".rtp-all-games-button");
  const homeHeader = document.getElementById("home-header");
  const slotsHeader = document.getElementById("slots-header");
  const slotsBackLink = slotsHeader?.querySelector(".blank-slots-link");
  const allGamesEmptyScreen = document.getElementById("all-games-empty-screen");

  function showSlotsPage(show, updateHistory = true) {
    if (!homeHeader || !slotsHeader) return;

    homeHeader.hidden = show;
    slotsHeader.hidden = !show;
    if (filterNav) filterNav.hidden = !show;
    if (slotsToolbar) slotsToolbar.hidden = !show;
    document.body.classList.toggle("slots-view", show);

    const targetHash = show ? "#slots" : "#home";
    if (updateHistory && window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }

    window.scrollTo(0, 0);
  }

  function syncRouteView() {
    const currentHash = window.location.hash;
    const isEmptyPage = currentHash === "#all";
    document.body.classList.toggle("all-games-empty", isEmptyPage);
    if (allGamesEmptyScreen) allGamesEmptyScreen.hidden = !isEmptyPage;
    showSlotsPage(currentHash === "#slots", false);
    const navigationItems = [...document.querySelectorAll(".bottom-navigation-item")];
    const gamesButton = document.querySelector('.bottom-navigation-item[aria-label="Games"]');
    const promoButton = document.querySelector('.bottom-navigation-item[aria-label="Promosi"]');
    const isHomePage = currentHash === "" || currentHash === "#home";
    navigationItems.forEach((item) => {
      const isActive = (item === gamesButton && isHomePage) ||
        (item === promoButton && currentHash === "#promosi");
      item.classList.toggle("active", isActive);
      if (isActive) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  }


  allGamesEmptyButton?.addEventListener("click", () => {
    if (window.location.hash !== "#all") {
      window.history.pushState(null, "", "#all");
    }
    syncRouteView();
  });

  slotsBackLink?.addEventListener("click", (event) => {
    event.preventDefault();
    document.body.classList.remove("all-games-empty");
    if (allGamesEmptyScreen) allGamesEmptyScreen.hidden = true;
    showSlotsPage(false);
  });

  window.addEventListener("popstate", syncRouteView);
  window.addEventListener("hashchange", syncRouteView);
  syncRouteView();

  document.querySelectorAll(".game-image-trigger").forEach((trigger) => {
    let hidePlayTimer;
    const card = trigger.closest(".game-card");
    const gameName = card?.querySelector("h3")?.textContent.trim() || "game";

    trigger.addEventListener("click", () => {
      if (!card) return;

      window.clearTimeout(hidePlayTimer);
      card.classList.add("play-visible");
      trigger.setAttribute("aria-pressed", "true");
      trigger.setAttribute("aria-label", `Tombol Play untuk ${gameName}`);

      hidePlayTimer = window.setTimeout(() => {
        card.classList.remove("play-visible");
        trigger.setAttribute("aria-pressed", "false");
        trigger.setAttribute("aria-label", `Tampilkan tombol Play untuk ${gameName}`);
      }, 1000);
    });
  });

  function updateGamePercentages() {
    const refreshInterval = 2 * 60 * 60 * 1000;
    const storageKey = "palapa88-game-percentages";
    const cards = [...document.querySelectorAll(".game-card")];
    if (!cards.length) return;

    let savedData;
    try {
      savedData = JSON.parse(localStorage.getItem(storageKey));
    } catch (error) {
      savedData = null;
    }

    const dataIsValid = savedData &&
      Array.isArray(savedData.values) &&
      savedData.values.length === cards.length &&
      Number.isFinite(savedData.changedAt) &&
      savedData.changedAt <= Date.now() &&
      Date.now() - savedData.changedAt < refreshInterval &&
      savedData.values.every((value) => Number.isFinite(value) && value >= 60 && value <= 99.3);

    if (!dataIsValid) {
      savedData = {
        changedAt: Date.now(),
        values: cards.map(() => Math.floor(Math.random() * 394 + 600) / 10)
      };
    }

    cards.forEach((card, index) => {
      const percentage = savedData.values[index];
      const display = card.querySelector(".game-percentage");
      const valueElement = display?.querySelector(".percentage-value");
      const fillElement = display?.querySelector(".percentage-fill");
      if (!display || !valueElement || !fillElement) return;

      const formattedPercentage = Number.isInteger(percentage)
        ? percentage
        : percentage.toFixed(1);
      valueElement.textContent = `${formattedPercentage}%`;
      fillElement.style.width = `${percentage}%`;
      display.classList.remove("rtp-low", "rtp-medium", "rtp-high");
      display.classList.add(
        percentage < 50 ? "rtp-low" : percentage <= 80 ? "rtp-medium" : "rtp-high"
      );
      display.setAttribute("aria-label", `Persentase simulasi ${formattedPercentage} persen`);
    });

    try {
      localStorage.setItem(storageKey, JSON.stringify(savedData));
    } catch (error) {
      // Persentase tetap tampil meski penyimpanan browser tidak tersedia.
    }

    window.setTimeout(
      updateGamePercentages,
      Math.max(1000, savedData.changedAt + refreshInterval - Date.now())
    );
  }

  updateGamePercentages();
  startSlideTimer();
})();
