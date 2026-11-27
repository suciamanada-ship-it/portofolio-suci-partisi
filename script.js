const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Tombol materi dapat diarahkan ke halaman/PDF materi masing-masing.
document.querySelectorAll("[data-material]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const number = link.dataset.material;
    alert(`Tambahkan tautan atau file untuk Materi ${number} pada index.html.`);
  });
});
