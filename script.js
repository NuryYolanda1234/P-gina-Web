const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  }
});

document.querySelectorAll(".photo-frame img, .activity-image img").forEach((image) => {
  image.addEventListener("error", () => {
    image.parentElement.classList.add("image-fallback");
    image.alt = "Ilustración decorativa de una experiencia de aprendizaje";
  }, { once: true });
});

document.querySelectorAll(".age-filter").forEach((filter) => {
  filter.addEventListener("click", () => {
    const age = filter.dataset.age;
    document.querySelectorAll(".age-filter").forEach((button) => {
      const selected = button === filter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll(".activity-card").forEach((card) => {
      const ages = card.dataset.ages.split(" ");
      card.classList.toggle("is-hidden", age !== "all" && !ages.includes(age));
    });
  });
});

const shapeRounds = [
  { emoji: "🔺", color: "rojo" },
  { emoji: "🔵", color: "azul" },
  { emoji: "⭐", color: "amarillo" },
  { emoji: "🟢", color: "verde" }
];
let shapeRound = 0;
const shapeEmoji = document.querySelector("#shape-emoji");
const shapeInstruction = document.querySelector("#shape-instruction");
const sortingFeedback = document.querySelector("#sorting-feedback");
const sortingNext = document.querySelector("#sorting-next");
const sortingProgress = document.querySelector("#sorting-progress");
let sortingSolved = false;

function showShapeRound() {
  const round = shapeRounds[shapeRound];
  shapeEmoji.textContent = round.emoji;
  shapeInstruction.textContent = `Busca el color ${round.color}`;
  sortingFeedback.textContent = "Toca un círculo para empezar.";
  sortingProgress.style.width = `${((shapeRound + 1) / shapeRounds.length) * 100}%`;
  sortingSolved = false;
  sortingNext.disabled = true;
  document.querySelectorAll(".color-choice").forEach((choice) => choice.classList.remove("is-selected"));
}

document.querySelectorAll(".color-choice").forEach((choice) => {
  choice.addEventListener("click", () => {
    const correctColor = shapeRounds[shapeRound].color;
    document.querySelectorAll(".color-choice").forEach((item) => item.classList.remove("is-selected"));
    if (choice.dataset.color === correctColor) {
      choice.classList.add("is-selected");
      sortingFeedback.textContent = "¡Muy bien! Encontraste el color. 🌟";
      sortingSolved = true;
      sortingNext.disabled = false;
    } else {
      sortingFeedback.textContent = "¡Casi! Prueba con otro color. 😊";
      choice.classList.add("is-wrong");
      window.setTimeout(() => choice.classList.remove("is-wrong"), 450);
    }
  });
});

sortingNext.addEventListener("click", () => {
  if (!sortingSolved) return;
  shapeRound = (shapeRound + 1) % shapeRounds.length;
  showShapeRound();
});

const memoryCards = [...document.querySelectorAll(".memory-card")];
const memoryFeedback = document.querySelector("#memory-feedback");
let openedCards = [];
let matchedPairs = 0;
let lockBoard = false;

function resetMemoryGame() {
  openedCards = [];
  matchedPairs = 0;
  lockBoard = false;
  memoryFeedback.textContent = "Parejas encontradas: 0 de 3";
  memoryCards.sort(() => Math.random() - 0.5).forEach((card) => card.parentElement.appendChild(card));
  memoryCards.forEach((card) => {
    card.classList.remove("is-revealed", "is-matched");
    card.textContent = "❔";
    card.setAttribute("aria-label", `Tarjeta ${memoryCards.indexOf(card) + 1}, oculta`);
    card.disabled = false;
  });
}

memoryCards.forEach((card, index) => {
  card.addEventListener("click", () => {
    if (lockBoard || card.classList.contains("is-revealed") || card.classList.contains("is-matched")) return;
    const symbols = { sun: "☀️", flower: "🌼", star: "⭐" };
    card.textContent = symbols[card.dataset.pair];
    card.classList.add("is-revealed");
    const pairNames = { sun: "sol", flower: "flor", star: "estrella" };
    card.setAttribute("aria-label", `Tarjeta ${index + 1}, ${pairNames[card.dataset.pair]}`);
    openedCards.push(card);

    if (openedCards.length !== 2) return;
    const [first, second] = openedCards;
    if (first.dataset.pair === second.dataset.pair) {
      first.classList.add("is-matched");
      second.classList.add("is-matched");
      openedCards = [];
      matchedPairs += 1;
      memoryFeedback.textContent = matchedPairs === 3 ? "¡Encontraste todas las parejas! 🎉" : `¡Sí! Parejas encontradas: ${matchedPairs} de 3`;
      return;
    }

    lockBoard = true;
    memoryFeedback.textContent = "No son iguales. ¡Intenta otra vez!";
    window.setTimeout(() => {
      openedCards.forEach((opened) => {
        opened.classList.remove("is-revealed");
        opened.textContent = "❔";
        opened.setAttribute("aria-label", `Tarjeta ${memoryCards.indexOf(opened) + 1}, oculta`);
      });
      openedCards = [];
      lockBoard = false;
      memoryFeedback.textContent = `Parejas encontradas: ${matchedPairs} de 3`;
    }, 850);
  });
});

document.querySelector("#memory-reset").addEventListener("click", resetMemoryGame);

const countingRounds = [3, 2, 4];
let countingRound = 0;
const countingGame = document.querySelector(".counting-game");
const countingItems = countingGame?.querySelector("#counting-items");
const countingRoundLabel = countingGame?.querySelector("#counting-round");
const countingFeedback = countingGame?.querySelector("#counting-feedback");
const countingNext = countingGame?.querySelector("#counting-next");
const countingChoices = countingGame ? [...countingGame.querySelectorAll(".count-choice")] : [];
let countingSolved = false;

function showCountingRound() {
  const count = countingRounds[countingRound];
  countingItems.textContent = "🐞".repeat(count);
  countingRoundLabel.textContent = `${countingRound + 1} / ${countingRounds.length}`;
  countingFeedback.textContent = "¿Cuántos bichitos puedes contar?";
  countingSolved = false;
  countingNext.disabled = true;
  countingNext.textContent = countingRound === countingRounds.length - 1 ? "Terminar reto ✓" : "Siguiente reto →";
  countingChoices.forEach((choice) => {
    choice.disabled = false;
    choice.classList.remove("is-selected", "is-wrong");
  });
}

countingChoices.forEach((choice) => {
  choice.addEventListener("click", () => {
    if (countingSolved) return;
    const correctCount = countingRounds[countingRound];
    countingChoices.forEach((item) => item.classList.remove("is-selected", "is-wrong"));
    if (Number(choice.dataset.count) === correctCount) {
      choice.classList.add("is-selected");
      countingFeedback.textContent = "¡Excelente conteo! 🐞";
      countingSolved = true;
      countingNext.disabled = false;
      countingChoices.forEach((item) => item.disabled = true);
      choice.disabled = false;
      if (countingRound === countingRounds.length - 1) {
        countingFeedback.textContent = "¡Completaste el reto! 🎉";
      }
    } else {
      choice.classList.add("is-wrong");
      countingFeedback.textContent = "Cuenta despacito y vuelve a intentarlo.";
      window.setTimeout(() => choice.classList.remove("is-wrong"), 450);
    }
  });
});

countingNext.addEventListener("click", () => {
  if (!countingSolved) return;
  if (countingRound === countingRounds.length - 1) {
    countingRound = 0;
  } else {
    countingRound += 1;
  }
  showCountingRound();
});

showCountingRound();

const toast = document.querySelector("#toast");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

document.querySelector(".print-activity").addEventListener("click", () => {
  showToast("¡A crear! Dibuja en una hoja lo que más te gusta explorar.");
  window.setTimeout(() => window.print(), 450);
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
