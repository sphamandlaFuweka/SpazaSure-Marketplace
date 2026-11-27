const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const newsCards = Array.from(document.querySelectorAll(".news-card"));
const searchInput = document.getElementById("news-search");
const resultsCount = document.getElementById("news-results");
const emptyState = document.getElementById("news-empty");

let activeFilter = "all";

function updateNews() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  newsCards.forEach((card) => {
    const categories = card.dataset.categories.split(/\s+/);
    const matchesFilter = activeFilter === "all" || categories.includes(activeFilter);
    const matchesSearch = !query || card.dataset.search.includes(query);
    const isVisible = matchesFilter && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  resultsCount.textContent = `${visibleCount} ${visibleCount === 1 ? "story" : "stories"}`;
  emptyState.hidden = visibleCount > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    updateNews();
  });
});

searchInput.addEventListener("input", updateNews);
updateNews();
