// Writing out the logic for computer choice


function getComputerChoice(){
    let randomNumber = Math.floor(Math.random()*3);
    if(randomNumber === 0){
        return "rock";
    } else if(randomNumber === 1){
        return "paper";
    } else if(randomNumber === 2){
        return "scissor";
    } return choice;
}



/// Declare Player Score Variables



///Writing login for one round of RPS


function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}


function playGame(){

    let humanScore = 0;
let computerScore = 0;
    function playRound(humanChoice,computerChoice){
    // Converting inputs to lowercase

    humanChoice = humanChoice.toLowerCase();

    if(humanChoice === computerChoice){
        console.log(`It's a tie! Both chose ${humanChoice}`);
        return;
    }

    
if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log(
      `You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}`
    );
  } else {
    computerScore++;
    console.log(
      `You lose! ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}`
    );
  }
  
playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

}

}
playGame()
