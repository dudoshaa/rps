const yourScoreEl = document.getElementById("your-score");
const computerScoreEl = document.getElementById("computer__score");
const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const restart = document.getElementById("restart");

let yourScore = 0;
let computerScore = 0;
const imagesGame = [
  "./images/rock.svg",
  "./images/paper.svg",
  "./images/scissors.svg",
];


const selectComp = document.getElementById("select-comp");
const selectPlayer = document.getElementById("select-player");
const text = document.getElementById("text");

function play(playerChoice) {
  const computerChoice = imagesGame[Math.floor(Math.random() * 3)];

  selectPlayer.innerHTML = `<img src="${playerChoice}" width="150" height="180" class="playerChoice" />`;
  selectComp.innerHTML = `<img src="${computerChoice}" width="150" height="180" class="computerChoice" />`;

  selectPlayer.style.transform = "scaleX(-1)";

  if (playerChoice === computerChoice) {
    text.textContent = "Draw!";
  } else if (
    (playerChoice === imagesGame[0] && computerChoice === imagesGame[2]) ||
    (playerChoice === imagesGame[1] && computerChoice === imagesGame[0]) ||
    (playerChoice === imagesGame[2] && computerChoice === imagesGame[1])
  ) {
    yourScore++;
    yourScoreEl.textContent = yourScore;
    text.textContent = "🎉You are win";
    selectPlayer.classList.add("winner");
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    text.textContent = "You are lose";
    selectComp.classList.add("winner");
  }

  setTimeout(() => {
    selectPlayer.classList.remove("winner");
    selectComp.classList.remove("winner");
  }, 800);
  restart.addEventListener("click", () => {
    yourScore = 0;
    computerScore = 0;

    yourScoreEl.textContent = yourScore;
    computerScoreEl.textContent = computerScore;

    text.textContent = "Start Select";

    selectPlayer.innerHTML = ``;
    selectComp.innerHTML = ``;
  });
}

rock.addEventListener("click", () => play(imagesGame[0]));
paper.addEventListener("click", () => play(imagesGame[1]));
scissors.addEventListener("click", () => play(imagesGame[2]));
