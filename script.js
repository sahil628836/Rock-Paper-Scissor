let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".icons");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const resetBtn = document.querySelector("#reset");

const clickSound = new Audio("click.mp3");


// Generate Computer Choice
const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};


// Draw Game
const drawGame = () => {
    msg.innerText = "Game was a Draw!";
    msg.style.backgroundColor = "#6c757d";
};


// Show Winner
const showWinner = (userWin, userChoice, compChoice) => {

    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;

        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";

    }else{
        compScore++;
        compScorePara.innerText = compScore;

        msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};


// Play Game
const playGame = (userChoice) => {

    clickSound.play();

    const compChoice = genCompChoice();

    if(userChoice === compChoice){
        drawGame();
    }
    else{

        let userWin = true;

        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            userWin = compChoice === "scissor" ? false : true;
        }
        else{
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }
};


// Click Detection
choices.forEach((choice) => {
    choice.addEventListener("click", () => {

        const userChoice = choice.getAttribute("id");
        playGame(userChoice);

    });
});


// Reset Game
resetBtn.addEventListener("click", () => {

    userScore = 0;
    compScore = 0;

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;

    msg.innerText = "Play your move";
    msg.style.backgroundColor = "#000814";

});