const form = document.querySelector("#searchForm");
const toggle = document.querySelector("#searchToggle");
const input = document.querySelector("#searchInput");
const clear = document.querySelector("#clearButton");
const feedback = document.querySelector("#searchFeedback");

function openSearch() {
  form.classList.add("open");
  toggle.setAttribute("aria-expanded", "true");
  toggle.setAttribute("aria-label", "Close search");
  window.setTimeout(() => input.focus(), 260);
}

function closeSearch() {
  form.classList.remove("open", "has-value");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open search");
  input.value = "";
  feedback.textContent = "";
  feedback.classList.remove("visible");
  toggle.focus();
}

toggle.addEventListener("click", () => {
  if (form.classList.contains("open")) {
    if (input.value.trim()) {
      submitSearch();
    } else {
      closeSearch();
    }
  } else {
    openSearch();
  }
});

input.addEventListener("input", () => {
  form.classList.toggle("has-value", input.value.length > 0);
  feedback.classList.remove("visible");
});

clear.addEventListener("click", () => {
  input.value = "";
  form.classList.remove("has-value");
  feedback.textContent = "";
  input.focus();
});

function submitSearch() {
  const query = input.value.trim();
  if (!query) return;
  feedback.textContent = `Searching for “${query}”`;
  feedback.classList.add("visible");
}

form.addEventListener("submit", event => {
  event.preventDefault();
  submitSearch();
});

input.addEventListener("keydown", event => {
  if (event.key === "Escape") closeSearch();
});

document.addEventListener("click", event => {
  if (form.classList.contains("open") && !form.contains(event.target) && !input.value.trim()) {
    form.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open search");
  }
});
