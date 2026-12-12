const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll("[data-app]").forEach((button) => {
  button.addEventListener("click", () => {
    showToast(button.dataset.app + " will be connected here.");
  });
});

document.getElementById("projectsButton").addEventListener("click", () => {
  showToast("Projects will be built into the NaRye Studios shell next.");
});

document.getElementById("menuButton").addEventListener("click", () => {
  showToast("Studio settings and navigation will live here.");
});
