let round = 1;
let userPoints = 0;
let cpuPoints = 0;

const userName = prompt("Введіть ваше ім'я:", "Гравець") || "Гравець";
document.getElementById("userName").textContent = userName;

const result = document.getElementById("gameResult");
const userScore = document.getElementById("userScore");
const cpuScore = document.getElementById("cpuScore");

function playRound() {
  if (round > 3) return;

  const userNumber = Math.floor(Math.random() * 10) + 1;
  const cpuNumber = Math.floor(Math.random() * 10) + 1;

  document.getElementById("userNumber").textContent = userNumber;
  document.getElementById("cpuNumber").textContent = cpuNumber;

  if (userNumber > cpuNumber) {
    userPoints++;
    userScore.textContent = userPoints;
    result.textContent = `${userName} виграв цей раунд!`;
  } else if (cpuNumber > userNumber) {
    cpuPoints++;
    cpuScore.textContent = cpuPoints;
    result.textContent = `Комп'ютер виграв цей раунд!`;
  } else {
    result.textContent = "Нічия!";
  }

  round++;

  if (round > 3) {
    if (userPoints > cpuPoints) {
      result.textContent = ` ${userName} переможець гри!`;
    } else if (cpuPoints > userPoints) {
      result.textContent = " Комп'ютер переможець гри!";
    } else {
      result.textContent = " Нічия! Обидва переможці!";
    }
  }
}