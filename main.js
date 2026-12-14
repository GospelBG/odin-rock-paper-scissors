function playGame() {
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("It's a tie! Both of you chose " + computerChoice + ".")
        } else {
            switch (computerChoice) {
                case "rock":
                    switch (humanChoice) {
                        case "paper":
                            console.log("You win! Paper beats rock.")
                            humanScore += 1;
                            break;

                        case "scissors":
                            console.log("You lose! Rock beats scissors.")
                            computerScore += 1;
                            break;
                    }
                    break;

                case "paper":
                    switch (humanChoice) {
                        case "rock":
                            console.log("You lose! Paper beats rock.")
                            computerScore += 1;
                            break;

                        case "scissors":
                            console.log("You win! Scissors beat paper.")
                            humanScore += 1;
                            break;
                    }
                    break;

                case "scissors":
                    switch (humanChoice) {
                        case "rock":
                            console.log("You win! Rock beats scissors.")
                            humanScore += 1;
                            break;

                        case "paper":
                            console.log("You lose! Paper beats rock.")
                            computerScore += 1;
                            break;
                    }
                    break;
            }
        }
    }

    let humanScore = 0
    let computerScore = 0

    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice()
        const computerChoice = getComputerChoice()

        playRound(humanChoice, computerChoice)

        console.log("Current Score: H " + humanScore + ", J " + computerScore)
    }

    if (humanScore == computerScore) {
        console.log("The game ends in a tie!")
    } else if (humanScore > computerScore) {
        console.log("The human wins the game!")
    } else {
        console.log("Javascript wins the game!")
    }
}

function getComputerChoice() {
    switch (Math.round(Math.random() * 2)) { // Random int in range of [0, 2]
        case 0:
            return "rock"

        case 1:
            return "paper"

        case 2:
            return "scissors"
    }
}

function getHumanChoice() {
    return prompt("Choose: Rock, paper os scissors?")
}

playGame()