document.querySelectorAll(".event-card-details").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    panel.hidden = isExpanded;
    button.setAttribute("aria-expanded", String(!isExpanded));
    button.textContent = isExpanded ? "Rincian" : "Tutup";
  });
});

const eventCards = [...document.querySelectorAll(".event-card")];
const eventFilterButtons = [...document.querySelectorAll("[data-event-filter]")];
const eventEmptyState = document.querySelector(".event-empty-state");

eventFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.eventFilter;
    let visibleCardCount = 0;

    eventFilterButtons.forEach((filterButton) => {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    });

    eventCards.forEach((card) => {
      const isVisible = selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.hidden = !isVisible;
      if (isVisible) visibleCardCount += 1;
    });

    eventEmptyState.hidden = visibleCardCount > 0;
  });
});