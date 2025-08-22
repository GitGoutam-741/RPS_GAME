let userScore = 0;
let compScore = 0;

// let userScore = parseInt(localStorage.getItem('userScore')) || 0;
// let compScore = parseInt(localStorage.getItem('compScore')) || 0;

const choices= document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")
const userScorepara = document.querySelector("#user-score")
const compScorepara = document.querySelector("#comp-score")

const genComputerChoice = () =>{
    const options = ["rock", "paper", "scissors"]
    const randIdx= Math.floor(Math.random()*3);
    return options[randIdx];
}

const drawGame =() => {
    console.log("Game was draw!!!");
    msg.innerText = "Game was Draw !!! "
    msg.style.backgroundColor = "purple";
}

const    showWinner = (userWin,userChoice,compChoice) => {
    if(userWin){
        userScore++;
        userScorepara.innerText = userScore;
        console.log("Yeah , You Win !!! ")
        msg.innerText = `Yeah , You Win ! ${userChoice} beats ${compChoice}`
        msg.style.backgroundColor = "darkgreen";
    }
    else{
        compScore++;
        compScorepara.innerText = compScore;
        console.log("Ooh! You Loose !!! Computer Win... ")
        msg.innerText = `Ooh! You Loose ! ${compChoice} beats ${userChoice}`
        msg.style.backgroundColor = "red";
    }
}

const playGame= (userChoice) => {
    console.log("user choice = ", userChoice);
    // Generate computer choices ---> modular
    const compChoice= genComputerChoice();
    console.log("Computer  choice = ", compChoice);

    if(userChoice === compChoice){
        drawGame();
    }else {
        let userWin = true;
        if(userChoice === "rock"){
            // scissors, paper
            userWin = compChoice === "paper" ? false : true ;
        }
        else if(userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true ;
        }
        else{
            userWin = compChoice === "rock" ? false : true ;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice= choice.getAttribute("id")
        // console.log("choice was clicked",userChoice);
        playGame(userChoice);
    })
})