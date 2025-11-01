let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msgContainer = document.querySelector(".msg-container");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
let resetBtn = document.querySelector("#btn");
const userImg = document.getElementById("user-img");
const compImg = document.getElementById("comp-img");

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})
const playGame = (userChoice) => {
    console.log("user choice: ", userChoice);
    // generate computer choice -> modular
    const computerChoice = generateComputerChoice();
    // console.log("computer choice:", computerChoice);
    userImg.src = `./${userChoice}.png`;
    compImg.src = `./${computerChoice}.png`;
    userImg.style.display = "block";
    compImg.style.display = "block";

    if (userChoice === computerChoice) {
        drawGame();
    }
    else {
        let userWin = true;
        if (userChoice === "rock" && computerChoice === "paper") {
            userWin = false;
        }
        else if (userChoice === "paper" && computerChoice === "scissors") {
            userWin = false;
        }
        else if (userChoice === "scissors" && computerChoice === "rock") {
            userWin = false;
        }
        else if (userChoice === "rock" && computerChoice === "scissors") {
            userWin = true;
        }
         else if (userChoice === "paper" && computerChoice === "rock") {
            userWin = true;
        }
        else if (userChoice === "scissors" && computerChoice === "paper") {
            userWin = true;
        }
        console.log(userWin);
        showWinner(userWin, userChoice, computerChoice);
    }
    
}
const generateComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
}
const drawGame = () => {
    console.log("game is draw");
    msg.innerText = "It's a Draw!"
    msgContainer.style.backgroundColor = "#000080";
    msgContainer.style.color = "white";
}
const showWinner = (winner, userChoice, computerChoice) => {
    if (winner) {
        // console.log("Woohooooo! You won");
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `Great! You won\n${userChoice} beats ${computerChoice}`;
        msgContainer.style.backgroundColor = "Green";
         msg.style.color = "white";

    }
    else {
        compScore++;
        compScorePara.innerText = compScore;
        console.log("Oops! You lost...");
        msg.innerText = `Oops! You lost...\n${computerChoice} beats your ${userChoice}`;
        msgContainer.style.backgroundColor = "Red";
        msg.style.color = "white";
    }
}
const resetGame = () => {
    userScore = 0;
    compScore = 0;
    userScorePara.innerText = 0;
    compScorePara.innerText = 0;
    msg.innerText = "Play Your Move!";
    msgContainer.style.backgroundColor = "beige";
    msg.style.color = "black";
    userImg.style.display = "none";
    compImg.style.display = "none";

}
resetBtn.addEventListener("click", resetGame);