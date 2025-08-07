let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let gameArea = document.querySelector("#game-area");
let turnDisplay = document.querySelector("#turn-display");

let player1Input = document.querySelector("#player1");
let player2Input = document.querySelector("#player2");
let startGameBtn = document.querySelector("#start-game-btn");
let nameInputContainer = document.querySelector("#name-input-container");


let player1 = "";
let player2 = "";

let turnO = true; 
let count = 0;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

startGameBtn.addEventListener("click", () => {
  player1 = player1Input.value.trim() || "Player 1";
  player2 = player2Input.value.trim() || "Player 2";

  nameInputContainer.classList.add("hide");
  gameArea.classList.remove("hide");
  turnDisplay.classList.remove("hide");

  updateTurnDisplay();
});

const updateTurnDisplay = () => {
  turnDisplay.innerText = turnO ? `${player1}'s Turn (O)` : `${player2}'s Turn (X)`;
};

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
  updateTurnDisplay();
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText !== "") return;

    if (turnO) {
      box.innerText = "O";
    } else {
      box.innerText = "X";
    }
    box.disabled = true;
    count++;

    let isWinner = checkWinner();

    if (!isWinner) {
      if (count === 9) {
        gameDraw();
      } else {
        turnO = !turnO;
        updateTurnDisplay();
      }
    }
  });
});

const gameDraw = () => {
  msg.innerText = `It's a Draw! 🫱🏼‍🫲🏼`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  const winnerName = winner === "O" ? player1 : player2;
  msg.innerText = `Congratulations, ${winnerName}! You won. 🥳✨🎊`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    let val1 = boxes[a].innerText;
    let val2 = boxes[b].innerText;
    let val3 = boxes[c].innerText;

    if (val1 !== "" && val1 === val2 && val2 === val3) {
      showWinner(val1);
      return true;
    }
  }
  return false;
};
resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", () => {
  resetGame();

  gameArea.classList.add("hide");
  msgContainer.classList.add("hide");
  turnDisplay.classList.add("hide");

  nameInputContainer.classList.remove("hide");

  player1Input.value = "";
  player2Input.value = "";
});