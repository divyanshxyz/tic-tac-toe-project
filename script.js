const GameBoard = (function() {
    let board = new Array(9).fill('');
    const get = () => board;
    const placeMarker = (location, marker) => {
        if(board[location] == '') {
            board[location] = marker;
            return true;
        }
        return false;
    }
    const reset = () => {
        board.fill('');
    }

    return {get, placeMarker, reset};
})();



const createPlayer = (name, marker) => {
    return {name, marker};
};


const GameController = (function() {
    const playerOne = createPlayer("Player1", "X");
    const playerTwo = createPlayer("Player2", "O");
    let currentActivePlayer = playerOne;
    let isGameOver = false;
    const winningCombinations = [
        [0, 1 ,2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    const switchPlayer = () => {
        currentActivePlayer = currentActivePlayer == playerOne? playerTwo : playerOne;
    };

    const checkWin = () => {
        for(let i=0; i<winningCombinations.length; i++) {
            let a = winningCombinations[i][0];
            let b = winningCombinations[i][1];
            let c = winningCombinations[i][2];
            const board = GameBoard.get();
            if(board[a] && board[a] == board[b] &&board[b] == board[c]) {
                return true;
            }
        }
        return false;
    };

    const checkTie = () => {
        const board = GameBoard.get();
        const result = board.includes('', 0);
        return result == true? false : true;
    };

    const startGame = (playerOneName, playerTwoName) => {
        isGameOver = false;
        playerOne.name = playerOneName;
        playerTwo.name = playerTwoName;
        GameBoard.reset();
        currentActivePlayer = playerOne;
        displayController.render();
    };

    const playRound = (boardIndex) => {
        if(isGameOver) return;
        let result = GameBoard.placeMarker(boardIndex, currentActivePlayer.marker);

        if(result) {
            if(checkWin()) {
                isGameOver = true;
                return currentActivePlayer.name + " Won!";
            }
            else if(checkTie()) {
                isGameOver = true;
                return "It's a tie!"
            }
            else {
                switchPlayer();
                console.log(GameBoard.get());
                return `${currentActivePlayer.name}'s turn!`;
            }
        }

    };
    return {playRound, startGame};
})();



const displayController = (function() {
    const boardContainer = document.querySelector("#board-container");
    const startButton = document.querySelector("#start-button");

    startButton.addEventListener("click", (e) => {
        e.preventDefault();
        let playOneName = document.querySelector("#playerOneName").value || "Player1";
        let playerTwoName = document.querySelector("#playerTwoName").value || "Player2";
        console.log(playOneName, playerTwoName);
        GameController.startGame(playOneName, playerTwoName);

        document.querySelector("#message-display").textContent = `${playOneName}'s turn!`;;
        document.querySelector("#form").reset();
        render();
    });

    const render = () => {
        boardContainer.innerHTML = '';
        const board = GameBoard.get();

        for(let i=0; i<board.length; i++) {
            let boardCell = document.createElement('div');
            boardCell.classList.add("board-cell")
            boardCell.textContent = board[i];
            boardCell.dataset.index = i;
            boardContainer.appendChild(boardCell);
        }
    };

    boardContainer.addEventListener("click", (e) => {
        if(e.target.classList.contains("board-cell")) {
            let index = e.target.dataset.index;
            let result = GameController.playRound(index);
            if(result) {
                document.querySelector("#message-display").textContent = result;
            }
            render();
        }
    });

    return {render};
})();

displayController.render();