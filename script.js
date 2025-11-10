const choiceBtns = document.querySelectorAll(".choice-btn");
const playerResultText = document.querySelector(".player-choice-text");
const cpuResultText = document.querySelector(".cpu-choice-text");
const gameTitle = document.querySelector(".main-header h2");
const scoreDraw = document.querySelector(".score-draw-text");
const scoreWon = document.querySelector(".score-won-text");
const scoreLost = document.querySelector(".score-lost-text");

let playerResultValue = "";
let cpuResultValue = "";

const choiceEmoji = {
    rock: "✊🏻",
    paper: "🖐🏻",
    scissors: "✌🏻"
};

choiceBtns.forEach(choiceBtn => {
    choiceBtn.addEventListener("click", () => {
        gameTitle.textContent = "Ayo main!";
        choiceBtns.forEach(
            choiceBtn => (choiceBtn.style.pointerEvents = "none")
        );
        playerResultValue = choiceBtn.value;
        cpuResultValue = getResultCpuValue();
        playerResultText.classList.add("player-choice-text-anim");
        cpuResultText.classList.add("cpu-choice-text-anim");
        // Print(choiceBtn);

        setTimeout(() => {
            playerResultText.classList.remove("player-choice-text-anim");
            cpuResultText.classList.remove("cpu-choice-text-anim");
            Print(choiceBtn);
            playerResultText.textContent = choiceEmoji[playerResultValue];
            cpuResultText.textContent = choiceEmoji[cpuResultValue];

            showResultGame();
            saveData();

            choiceBtns.forEach(
                choiceBtn => (choiceBtn.style.pointerEvents = "auto")
            );
        }, 2000);
    });
});

function getResultCpuValue() {
    const cpuOptionsChoice = ["rock", "paper", "scissors"];

    const cpuRandomChoice =
        cpuOptionsChoice[Math.floor(Math.random() * cpuOptionsChoice.length)];

    return cpuRandomChoice;
}

function showResultGame() {
    if (playerResultValue == cpuResultValue) {
        gameTitle.textContent = "Seri!";
        scoreDraw.textContent++;
    } else if (
        (playerResultValue == "rock" && cpuResultValue == "scissors") ||
        (playerResultValue == "paper" && cpuResultValue == "rock") ||
        (playerResultValue == "scissors" && cpuResultValue == "paper")
    ) {
        gameTitle.textContent = "Kamu menang!";
        scoreWon.textContent++;
    } else {
        gameTitle.textContent = "Kamu kalah!";
        scoreLost.textContent++;
    }
}

function saveData() {
    const data = {
      won: scoreWon.textContent,
      lost: scoreLost.textContent,
      draw: scoreDraw.textContent
    };
    localStorage.setItem("data", JSON.stringify(data));
}

function getData() {
    const data = JSON.parse(localStorage.getItem("data")) || {won:0,lost:0,draw:0};
    scoreWon.textContent = data.won;
    scoreLost.textContent = data.lost;
    scoreDraw.textContent = data.draw;
}
getData();

/* Function Debugging */
function Print(value) {
    console.log(value);
}
