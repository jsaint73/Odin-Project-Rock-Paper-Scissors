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

const humanScore = 0;
const computerScore = 0;

///Writing login for one round of RPS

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
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}


