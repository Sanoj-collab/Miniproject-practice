let userScore = 0;
let pcScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const pcScorePara = document.querySelector("#pc-score")

const genPcChoice = () => {
    let option = ["rock","paper","scissors"];
     const randomIdx = Math.floor(Math.renodm() * 3);
     return option[randomIdx];

};

const drawGame = () => {
    
    msg.innerText = "Game Draw.Play again ..";
    msg.Style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, pcChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win🏆!!  Your${userChoice} beats ${pcChoice}`;
        msg.Style.backgroundColor = "green";
    }else{
        pcScore++;
        pcScorePara.innerText = pcScore;
        msg.innerText = (`you lose! ${pcChoice} beats  Your ${userChoice}`);
        msg.Style.backgroundColor = "red";
    }
}


const playGame = (userChoice) => {
    
    const pcChoice = genPcChoice();
    

    if(userChoice === pcChoice){
       drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === " rock"){
            userWin = pcChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
           userWin = pcChoice === "scissors" ? false : true;
        }else{
            userWin = pcChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, pcChoice);
    }
};


choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userChoice = choice.getAttribute("id")
        console.log("choice was clicked", userChoice);
        playGame(userChoice);
    });
});