
let currentPlayer = "X";
let gameOver = false;

// Create the game board with 6 rows and 3 columns
let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];

// Get HTML elements
let columns = document.querySelectorAll(".column");
let message = document.getElementById("message");
let restartButton = document.getElementById("restart");


// When a player clicks a column
for (let col = 0; col < columns.length; col++) {

    columns[col].addEventListener("click", function () {

        if (gameOver) {
            return;
        }

        let cells = columns[col].querySelectorAll(".cell");

        // Find the lowest empty space
        for (let row = 5; row >= 0; row--) {

            if (board[row][col] === "") {

                // Place the player's symbol
                board[row][col] = currentPlayer;

                cells[row].textContent = currentPlayer;
                cells[row].classList.add(currentPlayer.toLowerCase());

                // Add falling animation
                cells[row].classList.add("falling");

                // Check if the player has won
                if (checkWinner()) {

                    if (currentPlayer === "X") {
                        message.innerHTML =
                            'Player <span class="winner-x">X</span> Wins! 🏆';
                    } else {
                        message.innerHTML =
                            'Player <span class="winner-o">O</span> Wins! 🏆';
                    }

                    gameOver = true;
                    return;
                }

                // Check if the board is full
                if (checkDraw()) {
                    message.textContent = "It's a Draw!";
                    gameOver = true;
                    return;
                }

                // Change the player
                if (currentPlayer === "X") {
                    currentPlayer = "O";
                } else {
                    currentPlayer = "X";
                }

                // Update the player message
                updateMessage();

                break;
            }
        }
    });
}


// Function to update the player message
function updateMessage() {

    if (currentPlayer === "X") {
        message.innerHTML =
            'Player <span class="winner-x">X</span>\'s turn';
    } else {
        message.innerHTML =
            'Player <span class="winner-o">O</span>\'s turn';
    }
}


// Function to check winning combinations
function checkWinner() {

    for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 3; c++) {

            let player = board[r][c];

            if (player === "") {
                continue;
            }

            // Check horizontal
            if (c <= 0 &&
                board[r][c + 1] === player &&
                board[r][c + 2] === player) {

                return true;
            }

            // Check vertical
            if (r <= 3 &&
                board[r + 1][c] === player &&
                board[r + 2][c] === player) {

                return true;
            }

            // Check diagonal down-right
            if (r <= 3 && c <= 0 &&
                board[r + 1][c + 1] === player &&
                board[r + 2][c + 2] === player) {

                return true;
            }

            // Check diagonal down-left
            if (r <= 3 && c >= 2 &&
                board[r + 1][c - 1] === player &&
                board[r + 2][c - 2] === player) {

                return true;
            }
        }
    }

    return false;
}


// Function to check if the board is full
function checkDraw() {

    for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 3; c++) {

            if (board[r][c] === "") {
                return false;
            }
        }
    }

    return true;
}


// Function to restart the game
function restartGame() {

    currentPlayer = "X";
    gameOver = false;

    // Clear the game board
    board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];

    // Remove all symbols and animation classes
    for (let col = 0; col < columns.length; col++) {

        let cells = columns[col].querySelectorAll(".cell");

        for (let row = 0; row < cells.length; row++) {

            cells[row].textContent = "";

            cells[row].classList.remove(
                "x",
                "o",
                "falling"
            );
        }
    }

    // Reset the player message
    updateMessage();
}


// Restart button click
restartButton.addEventListener("click", restartGame);
