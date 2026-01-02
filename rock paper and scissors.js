console.log("welcome to Rock paper and scissors Game");
function rockPaperScissorsGame() {
    console.log("Getting started with rock paper or scissors game")
    const userChoicePrompt = prompt("Enter Rock, Paper, or Scissors Game")
    let userChoice = userChoicePrompt.toLowerCase();

    let computerChoice;
    const randomNumber = Math.floor(Math.random() * 3) + 1;

    if (randomNumber === 1) {
        computerChoice = "rock";
    } else if (randomNumber === 2) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors"
    }

    console.log("User selected", userChoice);
    console.log("computer selected", computerChoice);

    if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")

    ) {
        console.log ("You win Congratulations!!!!!!")
    } else if (userChoice === computerChoice) {
        console.log("The Game is a Tie")
    } else if (
        (userChoice === "rock" && computerChoice === "paper")||
        (userChoice === "paper" && computerChoice === "scissors")||
        (userChoice === "scissors" && computerChoice === "rock")
    ) {
        console .log("Computer Wins")
    } else {
        console.log ("please check the input and try again!!!")
    }

    const playAgainPrompt = prompt("Do you play again (yes/no")
    const playAgain = playAgainPrompt.toLocaleLowerCase() ;
    "no";

    if (playAgain === "yes") {
        rockPaperScissorsGame();
    } else {
        console.log("GAME OVER")
    }
    
}
rockPaperScissorsGame();