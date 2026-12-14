/* ============================================================
   EDIT THESE THREE LINES — they update every page on the site
   ============================================================ */
const PHONE = "+18317068451";            // your text number (digits only, with +1)
const EMAIL = "jacksmithmedia@gmail.com"; // your business email
const INSTAGRAM = "831jacksmith";      // Instagram handle, no @
const YOUTUBE = "jack_smithmedia";       // YouTube handle, no @
/* ============================================================ */

const prettyPhone = PHONE.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, "($1) $2-$3");

// Text buttons: open Messages with a message already written
document.querySelectorAll("[data-text]").forEach(a => {
  const body = a.dataset.text || "Hey Jack, I'm interested in booking a shoot.";
  a.href = `sms:${PHONE}?&body=${encodeURIComponent(body)}`;
});
document.querySelectorAll("[data-phone]").forEach(el => { el.textContent = prettyPhone; el.href = `sms:${PHONE}`; });
document.querySelectorAll("[data-email]").forEach(el => { el.textContent = EMAIL; el.href = `mailto:${EMAIL}`; });
document.querySelectorAll("[data-insta]").forEach(el => { el.textContent = "@" + INSTAGRAM; el.href = `https://instagram.com/${INSTAGRAM}`; });
document.querySelectorAll("[data-youtube]").forEach(el => { el.textContent = "YouTube"; el.href = `https://youtube.com/@${YOUTUBE}`; });
document.querySelectorAll("[data-insta-btn]").forEach(el => { el.href = `https://instagram.com/${INSTAGRAM}`; });
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

// Photos that aren't on the site yet hide themselves instead of showing a broken box
document.querySelectorAll("img[data-ph]").forEach(img => {
  const hide = () => (img.closest(".g, .frame, .warm") || img).classList.add("missing");
  if (img.complete && img.naturalWidth === 0) hide(); else img.addEventListener("error", hide);
});

// Nav gets a background once you scroll
const nav = document.querySelector(".nav");
const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Mobile menu
const tog = document.querySelector(".nav-toggle");
if (tog) tog.addEventListener("click", () => document.body.classList.toggle("menu-open"));

// Fade-in on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
