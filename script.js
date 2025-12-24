
const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => board;

  const updateBoard = (index, marker) => {
    if (board[index] === "") {
      board[index] = marker;
      return true;
    }
    return false;
  };

  const resetBoard = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  return { getBoard, updateBoard, resetBoard };
})();

const Player = (name, marker) => {
  return { name, marker };
};

const GameController = (() => {
  const player1 = Player("Player X", "X");
  const player2 = Player("Player O", "O");
  let currentPlayer = player1;
  let gameOver = false;

  const switchPlayer = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
  };

  const checkWinner = () => {
    const b = Gameboard.getBoard();
    const wins = [
      [0,1,2], [3,4,5], [6,7,8], 
      [0,3,6], [1,4,7], [2,5,8], 
      [0,4,8], [2,4,6]           
    ];

    for (let combo of wins) {
      const [a,b1,c] = combo;
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
    }

    if (!b.includes("")) return "tie";
    return null;
  };

  const playRound = (index) => {
    if (gameOver) return;

    const success = Gameboard.updateBoard(index, currentPlayer.marker);
    if (!success) return;

    const result = checkWinner();

    if (result === "X" || result === "O") {
      DisplayController.showMessage(`${currentPlayer.marker} wins!`);
      gameOver = true;
    } else if (result === "tie") {
      DisplayController.showMessage("It's a tie!");
      gameOver = true;
    } else {
      switchPlayer();
      DisplayController.showMessage(`${currentPlayer.marker}'s turn`);
    }

    DisplayController.updateBoardUI();
  };

  const restart = () => {
    Gameboard.resetBoard();
    currentPlayer = player1;
    gameOver = false;
    DisplayController.showMessage("X's turn");
    DisplayController.updateBoardUI();
  };

  return { playRound, restart };
})();

const DisplayController = (() => {
  const boardDiv = document.getElementById("board");
  const messageDiv = document.getElementById("message");

  const updateBoardUI = () => {
    boardDiv.innerHTML = "";
    Gameboard.getBoard().forEach((cell, index) => {
      const div = document.createElement("div");
      div.classList.add("square");
      div.textContent = cell;

      div.addEventListener("click", () => {
        GameController.playRound(index);
      });

      boardDiv.appendChild(div);
    });
  };

  const showMessage = (msg) => {
    messageDiv.textContent = msg;
  };

  document.getElementById("restartBtn").addEventListener("click", () => {
    GameController.restart();
  });

  updateBoardUI();
  showMessage("X's turn");

  return { updateBoardUI, showMessage };
})();
