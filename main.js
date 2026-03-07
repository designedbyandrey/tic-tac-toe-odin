// 1. Create board
// 2. create players
// Register player move
// Switch turn

// Gameboard factory
const gameBoard = (() => {

    const rows = 3
    const columns = 3
    const board = []

    for (let i = 0; i < rows; i++ ) {
        board[i] = [];
        for (let j = 0; j < columns; j++) {
            board[i].push(null)
        }
    }

    const getBoard = () => board

    const placeMark = (row, col, mark) => {
      if (board[row][col] !== null) {
        return false
      } board[row][col] = mark
        return true

    }

    const reset = () => {
        for (let i = 0; i < rows; i++ ) {
            board[i] = [];
            for (let j = 0; j < columns; j++) {
            board[i].push(null)
            }
        }
    }

    return {
        getBoard,
        placeMark,
        reset
    }
})()


// Player factory
function player(name, marker) {
    return {
        name, marker
    }
}

// Game controller
const gameController = (() => {

const players = [
  player("Player One", "X"), 
  player("Player Two", "O")
];

let activePlayer = players[0]
const getActivePlayer = () => activePlayer;
let gameState = "playing"
let getGameState = () => gameState

const switchPlayerTurn = () => {
    if (activePlayer == players[0]) {
        activePlayer = players[1]
    } else activePlayer = players[0]
}

const playRound = (row, col) => {
    if (gameState == "win" || gameState == "draw") {
        console.log("over");
        return
    }

    if (!gameBoard.placeMark(row, col, activePlayer.marker)) {
        console.log("Invalid move idiot")
        return;
    }

    if (checkWin()) {
        gameState = 'win'
        return
    } 

    if (checkDraw()) {
        gameState = 'draw'
        return
    }

    switchPlayerTurn() 

}

const checkWin = () => {
    const board = gameBoard.getBoard();

    for(let i = 0; i < board.length; i++) {
        if(board[i].every(cell => cell === activePlayer.marker)) {
            return true
        };
    }

    for (let j = 0; j < board.length; j++) {
        if (board[0][j] == activePlayer.marker && board[1][j] == activePlayer.marker && board[2][j] == activePlayer.marker) {
            return true
        }
      }

    if ((board[0][0] == activePlayer.marker && board[1][1] == activePlayer.marker && board[2][2] == activePlayer.marker) || (board[0][2] == activePlayer.marker && board[1][1] == activePlayer.marker && board[2][0] == activePlayer.marker)) {
        return true
    }
    
    return false
};

const checkDraw = () => {
    const board = gameBoard.getBoard();  
    if (board.flat().every(item => item !== null)) {
        return true;
    }
    return false;
}

const resetGame = () => {
    gameState = "playing";
    activePlayer = players[0];
    gameBoard.reset()
}

return {
    playRound,
    resetGame,
    getActivePlayer,
    getGameState,
}

})()


const gameDraw = (() => {

    const gridParent = document.querySelector(".grid_wrapper")
    const playerTurnDiv = document.querySelector(".player_turn")

    for (let i = 0; i < 9; i++) {
        const gridItem = document.createElement('div');
        gridItem.className = "grid_item"
        gridItem.setAttribute("data-row", Math.floor(i / 3))
        gridItem.setAttribute("data-col", i % 3)
        gridParent.appendChild(gridItem)
        gridItem.addEventListener("click", () => { 
            gameController.playRound(parseInt(gridItem.getAttribute("data-row")), parseInt(gridItem.getAttribute("data-col")))
            updateScreen()
        })
    }

    const updateScreen = () => {
        if (gameController.getGameState() == "win") {
            playerTurnDiv.textContent = `${gameController.getActivePlayer().name} Has won`
        } else if (gameController.getGameState() == "draw") {
            playerTurnDiv.textContent = "The game is a draw"
        } else { 
            playerTurnDiv.textContent = `Its ${gameController.getActivePlayer().name} turn` 
        }

        const board = gameBoard.getBoard()
        const gridItems = document.querySelectorAll(".grid_item");
        gridItems.forEach(item => {
            const value = board[item.dataset.row][item.dataset.col]
            if (value == null) {
                item.textContent = ''
                return
            } 
            item.textContent = value
        })
    }

    const resetToggle = () =>  {
        const resetButton = document.querySelector("#reset-btn")
        resetButton.addEventListener("click", () => {
            gameController.resetGame()
            console.table(gameBoard.getBoard())
            updateScreen()

        })
    } 
    resetToggle()

    return {
        updateScreen,
    }
})()

gameDraw.updateScreen()