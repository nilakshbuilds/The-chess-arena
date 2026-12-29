
// 1. Select the main arena screen
const arenaScreen = document.querySelector(".arena-screen");

// 2. Select the PLAY and BACK buttons
const playButton = document.getElementById("play-button");
const backButton = document.getElementById("back-button");
const whiteChoice=document.getElementById("white-choice");
const blackChoice=document.getElementById("black-choice");

let playerSide=null;

whiteChoice.addEventListener("click", () => {
    playerSide = "white";
    whiteChoice.classList.add("selected");
blackChoice.classList.remove("selected");
});
blackChoice.addEventListener("click", () => {
    playerSide = "black";
    blackChoice.classList.add("selected");
whiteChoice.classList.remove("selected");
});
const difficultyButtons = document.querySelectorAll(".difficulty-card");

let selectedDifficulty = null;
difficultyButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedDifficulty = button.textContent;

        difficultyButtons.forEach((btn) => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");
    });
});
// 3. What happens when PLAY is clicked
playButton.addEventListener("click", () => {
  arenaScreen.classList.add("is-playing");
});

// 4. What happens when BACK is clicked
backButton.addEventListener("click", () => {
  arenaScreen.classList.remove("is-playing");
});

const gameScreen = document.getElementById("game-screen")
const superstarScreen = document.getElementById("superstar-screen");
const nextButton = document.getElementById("start-match");
nextButton.addEventListener("click", () => {

    if (playerSide === null) {
        alert("Please select White or Black first!");
        return;
    }

    if (selectedDifficulty === null) {
        alert("Please select a difficulty first!");
        return;
    }

    gameScreen.style.display = "none";
    superstarScreen.style.display = "block";
});
const backToConfigButton = document.getElementById("back-to-config");
backToConfigButton.addEventListener("click",()=>{
   superstarScreen.style.display = "none";
    gameScreen.style.display = "flex";
});
const selectButtons = document.querySelectorAll(".select-superstar");
console.log(selectButtons.length);
let selectedCount = 0;
const selectedCountDisplay = document.getElementById("selected-count");
const confirmButton = document.getElementById("confirm-superstars");
const selectionMessage = document.getElementById("selection-message");
const arenaStage = document.querySelector(".arena-stage");
const chessGame = document.getElementById("chess-game");
const chessboard = document.getElementById("chessboard");
const gameStatus=document.getElementById("game-status");
const game = new Chess();

const pieceSymbols = {
    w: {
        p: "♙",
        r: "♖",
        n: "♘",
        b: "♗",
        q: "♕",
        k: "♔"
    },
    b: {
        p: "♟",
        r: "♜",
        n: "♞",
        b: "♝",
        q: "♛",
        k: "♚"
    }
};
function renderBoard() {
    const position = game.board();
    chessboard.innerHTML = "";

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square  = document.createElement("div")
square.classList.add("square");
square.dataset.row =row;
square.dataset.col=col;
square.dataset.square = getSquareName(row, col);
if((row+col)%2===0){
    square.classList.add("light");

}else{
    square.classList.add("dark");
}
const piece =position[row][col];
if(piece!==null){
    square.textContent= pieceSymbols[piece.color][piece.type];
    square.classList.add(
        piece.color==="w"?"white-piece":"black-piece");
    
}
chessboard.appendChild(square);
        }
    }
}
renderBoard()
function computerMove() {
    if (game.game_over()) {
    return;
}
    console.log("Computer move function called");

    const moves = game.moves();
    if (moves.length === 0) {
    return;
}


    console.log("Available moves:", moves);

    const randomIndex = Math.floor(Math.random() * moves.length);

    const computerMove = moves[randomIndex];
    console.log("Computer chose:",computerMove);

    game.move(computerMove);
    renderBoard();
    updateGameStatus();
}
function updateGameStatus() {

    if (game.in_checkmate()) {
        gameStatus.textContent =
            game.turn() === "w"
            ? "Checkmate! Black wins!"
            : "Checkmate! White wins!";
    }
    else if (game.in_stalemate()) {
        gameStatus.textContent = "Draw! Stalemate.";
    }
    else if (game.in_draw()) {
        gameStatus.textContent = "Draw!";
    }
    else if (game.in_check()) {
        gameStatus.textContent =
            game.turn() === "w" ? "White is in check!" : "Black is in check!";
    }
    else {
        gameStatus.textContent =
            game.turn() === "w" ? "White's turn" : "Black's turn";
    }
}

function getSquareName(row, col) {
    const files = "abcdefgh";
    const rank = 8 - row;

    return files[col] + rank;
}
// Store the black back-row pieces




let selectedPiece = null;
let selectedSquare = null;
function highlightLegalMoves(squareName) {
    // 1. Redraw board to clear any old highlights
    renderBoard();

    // 2. Highlight the square you clicked
    const selectedEl = chessboard.querySelector(`[data-square="${squareName}"]`);
    if (selectedEl) {
        selectedEl.classList.add("selected-square");
    }

    // 3. Get move objects with `verbose: true` so we can use `move.to`
    const legalMoves = game.moves({ square: squareName, verbose: true });

    legalMoves.forEach((move) => {
        const targetEl = chessboard.querySelector(`[data-square="${move.to}"]`);
        if (targetEl) {
            targetEl.classList.add("legal-move");
        }
    });
}
chessboard.addEventListener("click", (event) => {

    const square = event.target.closest(".square");

    if (square === null) {
        return;
    }
    if (game.game_over()) {
    return;
}

    const row = Number(square.dataset.row);
    const col = Number(square.dataset.col);

    const clickedPiece = game.board()[row][col];
    if (game.turn() !== (playerSide === "white" ? "w" : "b")) {
    return;
}
    const targetSquare = getSquareName(row, col);

    // 1. If a piece is already selected
    if (selectedPiece !== null) {

        // Clicking the same square cancels selection
        if (selectedPiece === targetSquare) {
            selectedPiece = null;
            selectedSquare = null;
            renderBoard();
            return;
        }

        // Clicking another friendly piece changes selection
        if (
            clickedPiece !== null &&
            clickedPiece.color === (playerSide === "white" ? "w" : "b")
        ) {
            selectedPiece = targetSquare;
            selectedSquare = square;
            highlightLegalMoves(selectedPiece);
            return;
        }
        // Otherwise, attempt the chess move
        const move = game.move({
            from: selectedPiece,
            to: targetSquare
        });
       
        selectedPiece = null;
        selectedSquare = null;
        if (move) {
    renderBoard();
    updateGameStatus();
    computerMove();
} else {
    renderBoard();
}

return;

       
    }

    // 2. If no piece is selected, select a friendly piece
    if (clickedPiece === null) {
        return;
    }

    if (clickedPiece.color !== (playerSide === "white" ? "w" : "b")) {
        return;
    }

   selectedPiece = targetSquare;
    selectedSquare = square;
    highlightLegalMoves(selectedPiece);

});

let selectedSuperstars =[
];
selectButtons.forEach((button) => {
 button.addEventListener("click", () => {

        const superstarCard = button.closest(".superstar-card")
        const superstarName = superstarCard.querySelector("h3").textContent
if (selectedSuperstars.includes(superstarName)) {
    const superstarIndex = selectedSuperstars.indexOf(superstarName);
    selectedSuperstars.splice(superstarIndex, 1);
    superstarCard.classList.remove("selected");
    button.textContent = "SELECT";
    selectedCount--;
    selectedCountDisplay.textContent = selectedCount;
} else {
  if (selectedCount < 3) {
     selectedSuperstars.push(superstarName);
     superstarCard.classList.add("selected");
     button.textContent = "SELECTED";

    selectedCount++;

    selectedCountDisplay.textContent = selectedCount;
}
else {
    console.log("You can select only 3 superstars!");
}}
 selectionMessage.textContent = "";   });
});
confirmButton.addEventListener("click",()=>{
if(selectedCount===3)
{selectionMessage.textContent = "";
  superstarScreen.style.display = "none";
chessGame.style.display = "block";
if (playerSide === "black") {
    computerMove();
} else {
    updateGameStatus();
}
}

else {

       selectionMessage.textContent = "Please select exactly 3 superstars!";

    }

});

