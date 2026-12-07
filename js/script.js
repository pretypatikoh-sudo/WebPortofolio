// ===== Tahun otomatis di footer =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Tandai menu sesuai section yang sedang dilihat =====
const links = document.querySelectorAll("#navbar .nav-link");
const sections = document.querySelectorAll("main section");

function setActiveLink() {
  let current = sections[0].id;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section.id;
  });
  // Di paling bawah halaman, aktifkan menu terakhir
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
    current = sections[sections.length - 1].id;
  }
  links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", setActiveLink, { passive: true });
setActiveLink();

// ===== Tutup menu HP setelah link diklik =====
const menu = document.getElementById("menu");
links.forEach((link) => link.addEventListener("click", () => {
  if (menu.classList.contains("show") && window.bootstrap) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
}));

// ===== Tombol salin email =====
document.getElementById("copyEmail").addEventListener("click", async () => {
  const email = document.getElementById("emailText").textContent.trim();
  const status = document.getElementById("copyStatus");
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = "Email berhasil disalin!";
  } catch (error) {
    status.textContent = "Gagal menyalin. Silakan salin manual: " + email;
  }
});

// ===== Animasi muncul saat di-scroll =====
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".card-soft").forEach((card) => {
    card.classList.add("reveal");
    observer.observe(card);
  });
}
