const choices = document.querySelectorAll(".choice");
const resultText = document.getElementById("result");
const scoreText = document.getElementById("score");
const historyBox = document.getElementById("history");

const cpuBtn = document.getElementById("cpuMode");
const pvpBtn = document.getElementById("pvpMode");
const p2Label = document.getElementById("p2");

let player1Score = 0;
let player2Score = 0;

let gameMode = "cpu";
let p1Choice = null;

// Same computer logic
function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * 3)];
}

// SAME winner logic
function decideWinner(player, computer) {
  if (player === computer) return "draw";

  const winCases =
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper");

  return winCases ? "win" : "lose";
}

function updateScore(result) {
  if (result === "win") player1Score++;
  else if (result === "lose") player2Score++;

  scoreText.textContent = `P1: ${player1Score} | P2: ${player2Score}`;
}

function addHistory(p1, p2, result) {
  const div = document.createElement("div");
  div.textContent = `${p1} vs ${p2} → ${result.toUpperCase()}`;
  historyBox.prepend(div);
}

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    if (gameMode === "cpu") {
      const cpu = getComputerChoice();
      const result = decideWinner(choice.id, cpu);

      resultText.textContent = `${choice.id} vs ${cpu} → You ${result}`;
      updateScore(result);
      addHistory(choice.id, cpu, result);
    } else {
      if (!p1Choice) {
        p1Choice = choice.id;
        resultText.textContent = "Player 2 turn...";
      } else {
        const p2 = choice.id;
        const result = decideWinner(p1Choice, p2);

        resultText.textContent = `${p1Choice} vs ${p2} → ${result}`;
        updateScore(result);
        addHistory(p1Choice, p2, result);

        p1Choice = null;
      }
    }
  });
});

cpuBtn.onclick = () => {
  gameMode = "cpu";
  cpuBtn.classList.add("active");
  pvpBtn.classList.remove("active");
  p2Label.textContent = "Computer";
};

pvpBtn.onclick = () => {
  gameMode = "pvp";
  pvpBtn.classList.add("active");
  cpuBtn.classList.remove("active");
  p2Label.textContent = "Player 2";
};

function resetGame() {
  player1Score = 0;
  player2Score = 0;
  scoreText.textContent = "P1: 0 | P2: 0";
  resultText.textContent = "Make your move!";
  historyBox.innerHTML = "";
  p1Choice = null;
}
