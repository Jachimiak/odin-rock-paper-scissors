


function getComputerChoice() {
    const number = Math.random() * 3;
    console.log(number);
    if (number <= 1) {
        return "rock";
    } else if (number <= 2) {
        return "paper";
    } else if (number <= 3) {
        return "scissors";
    } else {
        return "error";
    }
}

function getHumanChoice() {
    humanChoice = (prompt("Paper, rock, or scissors?")).toLowerCase();
    return humanChoice;
}



function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let roundNumber = 1;

    function playRound() {
    let computerChoice = getComputerChoice();
    let humanChoice = getHumanChoice();
    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
        } else if ((humanChoice === "rock" && computerChoice === "scissors") ||
                   (humanChoice === "scissors" && computerChoice === "paper") ||
                   (humanChoice === "paper" && computerChoice === "rock")) {
            console.log("You win! " + humanChoice + " beats " + computerChoice);
            humanScore++;
        } else {
            console.log("You lose! " + computerChoice + " beats " + humanChoice);
            computerScore++;
        }

        console.log("Current score: Human: " + humanScore + " to Computer: " + computerScore)
        
}

    for (let i = 1; i <= 5; i++) {
        playRound();
    }

    if (humanScore > computerScore) {
        console.log("YOU WIN!! YOU WIN!!");
    } else if (computerScore > humanScore) {
        console.log("WOW, you suck!");
    } else {
        console.log("Damn, it's a tie.");
    }
}

playGame();