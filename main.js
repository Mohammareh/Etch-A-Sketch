const board = document.getElementById("board");
document.createElement("div");
const black = document.getElementById("black");
const white = document.getElementById("white");
const clear = document.getElementById("clear");
const random = document.getElementById("random");
const change = document.getElementById("change");
const textBox = document.getElementById("text-box");

// board.style.gridTemplateColumns = "re"

let paintSize = 32;
textBox.value = paintSize;

change.addEventListener("click", boardMaking);

let mouseIsDown = false;

document.addEventListener("mousedown", () => (mouseIsDown = true));
document.addEventListener("mouseup", () => (mouseIsDown = false));

let boardColor = "white";

function boardMaking() {
  board.innerHTML = "";
  black.removeEventListener("click", lineIsBlack);
  white.removeEventListener("click", lineIsWhite);
  random.removeEventListener("click", lineIsRandom);
  clear.removeEventListener("click", clearTheBoard);

  paintSize = textBox.value;

  let sizeCalc = 320 / paintSize;
  board.style.gridTemplate = `repeat(${paintSize}, ${sizeCalc}px) / repeat(${paintSize}, ${sizeCalc}px)`;
  console.log(board.style.gridTemplate);
  console.log(sizeCalc);

  for (let i = 0; i < paintSize * paintSize; i++) {
    let newDiv = document.createElement("div");
    newDiv.id = `newDiv${i}`;
    board.appendChild(newDiv);
    newDiv.style.backgroundColor = boardColor;

    clearTheBoard();
    // clear button clicked and switch color
    function clearTheBoard() {
      newDiv.style.backgroundColor = boardColor;
    }
    clear.addEventListener("click", clearTheBoard);

    // white button clicked and switch color
    function lineIsWhite() {
      newDiv.addEventListener("mousedown", () => {
        newDiv.style.backgroundColor = "white";
      });
      newDiv.addEventListener("mouseover", () => {
        if (mouseIsDown) {
          newDiv.style.backgroundColor = "white";
        }
      });
    }
    white.addEventListener("click", lineIsWhite);
    // random button clicked and switch color
    function lineIsRandom() {
      let randomNumber = [
        Math.floor(Math.random() * 255),
        Math.floor(Math.random() * 255),
        Math.floor(Math.random() * 255),
      ];
      newDiv.addEventListener("mousedown", () => {
        newDiv.style.backgroundColor = `rgb(${randomNumber[0]}, ${randomNumber[1]}, ${randomNumber[2]})`;
      });
      newDiv.addEventListener("mouseover", () => {
        if (mouseIsDown) {
          newDiv.style.backgroundColor = `rgb(${randomNumber[0]}, ${randomNumber[1]}, ${randomNumber[2]})`;
        }
      });
    }
    random.addEventListener("click", lineIsRandom);

    // black button clicked and switch color
    function lineIsBlack() {
      newDiv.addEventListener("mousedown", () => {
        newDiv.style.backgroundColor = "black";
      });
      newDiv.addEventListener("mouseover", () => {
        if (mouseIsDown) {
          newDiv.style.backgroundColor = "black";
        }
      });
    }
    black.addEventListener("click", lineIsBlack);
    lineIsBlack();
  }
}
boardMaking();
