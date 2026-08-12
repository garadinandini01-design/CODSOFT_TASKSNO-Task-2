const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let board = ["", "", "", "", "", "", "", ""];
let gameOver = false;

const HUMAN = "X";
const AI = "O";

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Player clicks a cell
cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        // Don't allow clicking an occupied cell
        if (board[index] !== "" || gameOver) {
            return;
        }

        // Player makes a move
        makeMove(index, HUMAN);

        // Check if player won/draw
        if (checkGameStatus()) {
            return;
        }

        // AI's turn
        statusText.textContent = "AI is thinking...";

        setTimeout(() => {

            if (gameOver) {
                return;
            }

            const aiMoveIndex = findBestMove();

            if (aiMoveIndex !== -1) {
                makeMove(aiMoveIndex, AI);
            }

            checkGameStatus();

        }, 500);
    });
});


// Put X or O on the board
function makeMove(index, player) {

    board[index] = player;

    cells[index].textContent = player;

    cells[index].disabled = true;

    cells[index].classList.add(player.toLowerCase());
}


// Find the best move for AI
function findBestMove() {

    // 1. Try to win
    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {

            board[i] = AI;

            if (checkWinner(AI)) {
                board[i] = "";
                return i;
            }

            board[i] = "";
        }
    }


    // 2. Block the player
    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {

            board[i] = HUMAN;

            if (checkWinner(HUMAN)) {
                board[i] = "";
                return i;
            }

            board[i] = "";
        }
    }


    // 3. Take the center
    if (board[4] === "") {
        return 4;
    }


    // 4. Take a corner
    const corners = [0, 2, 6, 8];

    for (let i = 0; i < corners.length; i++) {

        if (board[corners[i]] === "") {
            return corners[i];
        }
    }


    // 5. Take any remaining cell
    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {
            return i;
        }
    }

    return -1;
}


// Check if a player has won
function checkWinner(player) {

    return winningCombinations.some((combination) => {

        return combination.every((index) => {
            return board[index] === player;
        });

    });
}


// Check win or draw
function checkGameStatus() {

    if (checkWinner(HUMAN)) {

        statusText.textContent = "🎉 You Win!";

        gameOver = true;

        disableBoard();

        return true;
    }


    if (checkWinner(AI)) {

        statusText.textContent = "🤖 AI Wins!";

        gameOver = true;

        disableBoard();

        return true;
    }


    // Check draw
    if (!board.includes("")) {

        statusText.textContent = "🤝 It's a Draw!";

        gameOver = true;

        disableBoard();

        return true;
    }


    statusText.textContent = "Your turn!";

    return false;
}


// Disable all cells
function disableBoard() {

    cells.forEach((cell) => {
        cell.disabled = true;
    });
}


// Restart game
function restartGame() {

    board = ["", "", "", "", "", "", "", "",""];

    gameOver = false;

    cells.forEach((cell) => {

        cell.textContent = "";

        cell.disabled = false;

        cell.classList.remove("x", "o");

    });

    statusText.textContent = "Your turn!";
}


restartBtn.addEventListener("click", restartGame);