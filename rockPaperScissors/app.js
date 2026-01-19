let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = ()=>{
    const options=["rock", "paper", "scissors"];
    const choice=Math.floor(Math.random()*3);
    return options[choice];
};

const drawGame = (userChoice, compChoice)=>{
    console.log("game is draw");
    msg.innerText=`Your choice : ${userChoice},\tComp choice : ${compChoice}.\tDraw game.`;
    msg.style.backgroundColor="#081310";
}

const winDisplay = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText=userScore;
        console.log("You win");
        msg.innerText=`Your choice : ${userChoice},\tComp choice : ${compChoice}.\tYou win!`;
        msg.style.backgroundColor="green";
    }
    else {
        compScore++;
        compScorePara.innerText=compScore;
        console.log("You lose");
        msg.innerText=`Your choice : ${userChoice},\tComp choice : ${compChoice}.\tYou lose.`;
        msg.style.backgroundColor="red";
    }
};

const playGame=(userChoice)=>{
    console.log("user choice is :",userChoice);
    let compChoice = genCompChoice();
    console.log("comp choice is :",compChoice);
    if(userChoice === compChoice){
        drawGame(userChoice, compChoice);
    }else{
        let userWin=true;
        if(userChoice === "rock"){
            userWin= compChoice === "paper" ? false : true;
        }
        if(userChoice === "paper"){
            userWin= compChoice === "scissors" ? false : true;
        }
        if(userChoice === "scissors"){
            userWin= compChoice === "rock" ? false : true;
        }
        winDisplay(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userChoice = choice.getAttribute("id");
        // console.log("choice was clicked", userChoice);
        playGame(userChoice);
    })
});