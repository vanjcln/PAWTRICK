const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const data = new FormData(this);
  const owner = data.get("owner").trim();
  const dog = data.get("dog").trim();
  const program = data.get("program");
  const message = data.get("message").trim();
  const text = `Halo PAWTRICK Academy! Saya ${owner}. Saya ingin konsultasi untuk anjing saya, ${dog}. Program yang diminati: ${program}.${message ? ` Kebutuhan: ${message}` : ""} Mohon informasi lebih lanjut ya.`;
  // Ganti nomor di bawah dengan nomor WhatsApp bisnis PAWTRICK (format internasional tanpa +).
  const whatsappNumber = "6281234567890";
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
