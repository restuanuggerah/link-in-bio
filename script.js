const root = document.documentElement;
const toggle = document.getElementById("themeToggle");

function updateLabel() {
  const isDark = root.dataset.theme === "dark";
  toggle.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
}

toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
  updateLabel();
});

// Ikuti tema sistem selama pengguna belum memilih sendiri
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) {
    root.dataset.theme = e.matches ? "dark" : "light";
    updateLabel();
  }
});

updateLabel();
document.getElementById("year").textContent = new Date().getFullYear();
