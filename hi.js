const board = document.querySelector("#chessboard");

if (board) {
  const position = [
    ["r", "n", "b", "q", "k", "b", "n", "r"],
    ["p", "p", "p", "p", "p", "p", "p", "p"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["P", "P", "P", "P", "P", "P", "P", "P"],
    ["R", "N", "B", "Q", "K", "B", "N", "R"],
  ];
  const pieces = {
    K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
    k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
  };

  position.forEach((row, rowIndex) => {
    row.forEach((piece, columnIndex) => {
      const square = document.createElement("div");
      square.className = `square ${(rowIndex + columnIndex) % 2 === 0 ? "light" : "dark"}`;

      if (piece) {
        const glyph = document.createElement("span");
        glyph.className = `piece ${piece === piece.toUpperCase() ? "white" : "black"}`;
        glyph.textContent = pieces[piece];
        square.append(glyph);
      }

      board.append(square);
    });
  });
}

const flipButton = document.querySelector(".flip-board");
flipButton?.addEventListener("click", () => {
  const flipped = flipButton.getAttribute("aria-pressed") !== "true";
  flipButton.setAttribute("aria-pressed", String(flipped));
  board?.classList.toggle("is-flipped", flipped);
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

function setMenuOpen(isOpen) {
  menuButton?.setAttribute("aria-expanded", String(isOpen));
  navigation?.classList.toggle("is-open", isOpen);
}

menuButton?.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});