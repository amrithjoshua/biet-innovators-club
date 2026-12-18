// main.js: the behaviour shared by all pages.

// 1. MOBILE MENU: show or hide the menu when the button is clicked
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");          // add or remove the class "open"
  menuToggle.setAttribute("aria-expanded", String(isOpen)); // tells screen readers the state
});

// 2. FOOTER YEAR: write the current year so it never goes out of date
document.getElementById("year").textContent = new Date().getFullYear();

// 3. PROJECT FILTER (only runs on the Projects page)
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter; // reads data-filter from the HTML, e.g. "AI"

    // highlight the clicked button
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    // show cards that match, hide the rest
    projectCards.forEach(function (card) {
      const matches = chosen === "all" || card.dataset.category === chosen;
      card.classList.toggle("hidden", !matches);
    });
  });
});
