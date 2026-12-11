const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-year]").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

const curiosityChoices = document.querySelectorAll("[data-curiosity]");
const curiosityCount = document.querySelector("[data-curiosity-count]");
const curiosityResult = document.querySelector(".result-text");

const fieldNotes = {
  build: "You learn by making. Try turning one small idea into something you can hold, test, and improve.",
  solve: "You enjoy the puzzle. Break a big problem into smaller questions, then test one answer at a time.",
  share: "You make learning a team effort. Explaining an idea can help someone else discover their own."
};

if (curiosityChoices.length && curiosityCount && curiosityResult) {
  const discoveredNotes = new Set();

  curiosityChoices.forEach((choice) => {
    choice.addEventListener("click", () => {
      const selectedNote = choice.dataset.curiosity;
      curiosityChoices.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === choice));
      });

      curiosityResult.textContent = fieldNotes[selectedNote];
      discoveredNotes.add(selectedNote);
      curiosityCount.textContent = String(discoveredNotes.size);
    });
  });
}
