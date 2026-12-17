const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const langToggle = document.getElementById("langToggle");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

let currentLanguage = "en";
langToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ur" : "en";
  document.documentElement.lang = currentLanguage;
  document.body.classList.toggle("urdu", currentLanguage === "ur");
  document.querySelectorAll("[data-en][data-ur]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });
  langToggle.textContent = currentLanguage === "en" ? "اردو" : "English";
});

document.getElementById("year").textContent = new Date().getFullYear();
