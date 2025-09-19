// Get all the HTML elements we need to work with
const statusDisplay = document.querySelector('.status-text');
const restartButton = document.querySelector('.restart-btn');
const cells = document.querySelectorAll('.cell');

// Game variables to keep track of the game's state
let gameActive = true;
let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];

// Messages to show to the player
const winningMessage = () => `Player ${currentPlayer} has won! 🎉`;
const drawMessage = () => `It's a draw! 🤝`;
const currentPlayerTurn = () => `It's ${currentPlayer}'s turn`;

// All possible winning combinations on the board
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// --- FUNCTIONS ---

// Function to handle a cell being clicked
function handleCellClick(clickedCellEvent) {
    const clickedCell = clickedCellEvent.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

    // If the cell is already played or the game is over, do nothing
    if (gameState[clickedCellIndex] !== "" || !gameActive) {
        return;
    }

    // Process the move
    handleCellPlayed(clickedCell, clickedCellIndex);
    handleResultValidation();
}

// Function to update the game state and UI
function handleCellPlayed(clickedCell, clickedCellIndex) {
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.innerHTML = currentPlayer;
    // Add a class for styling X or O differently
    clickedCell.classList.add(currentPlayer.toLowerCase());
}

// Function to check if there's a winner or a draw
function handleResultValidation() {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];

        if (a === '' || b === '' || c === '') {
            continue; // If any cell in the condition is empty, skip it
        }
        if (a === b && b === c) {
            roundWon = true; // We have a winner!
            break;
        }
    }

    if (roundWon) {
        statusDisplay.innerHTML = winningMessage();
        gameActive = false;
        return;
    }

    // Check for a draw (if all cells are filled)
    let roundDraw = !gameState.includes("");
    if (roundDraw) {
        statusDisplay.innerHTML = drawMessage();
        gameActive = false;
        return;
    }

    // If we are here, the game is not over yet, so switch players
    handlePlayerChange();
}

// Function to switch the current player
function handlePlayerChange() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDisplay.innerHTML = currentPlayerTurn();
}

// Function to restart the game
function handleRestartGame() {
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusDisplay.innerHTML = currentPlayerTurn();
    cells.forEach(cell => {
        cell.innerHTML = "";
        cell.classList.remove('x', 'o'); // Remove styling classes
    });
}

// --- EVENT LISTENERS ---

// Add a click listener to every cell
cells.forEach(cell => cell.addEventListener('click', handleCellClick));

// Add a click listener to the restart button
restartButton.addEventListener('click', handleRestartGame);

// Set the initial message when the page loads
statusDisplay.innerHTML = currentPlayerTurn();
