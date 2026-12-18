let humanScore = 0
let computerScore = 0

const buttons = document.querySelectorAll(".selection");
const scoreboard = document.querySelector("#score");
const status = document.querySelector("#status");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        humanChoice = btn.id;
        playRound(humanChoice, getComputerChoice());
    });
});

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        status.textContent = "It's a tie! Both of you chose " + computerChoice + ".";
    } else {
        switch (computerChoice) {
            case "rock":
                switch (humanChoice) {
                    case "paper":
                        status.textContent = "You win! Paper beats rock.";
                        humanScore += 1;
                        break;

                    case "scissors":
                        status.textContent = "You lose! Rock beats scissors.";
                        computerScore += 1;
                        break;
                }
                break;

            case "paper":
                switch (humanChoice) {
                    case "rock":
                        status.textContent = "You lose! Paper beats rock.";
                        computerScore += 1;
                        break;

                    case "scissors":
                        status.textContent = "You win! Scissors beat paper.";
                        humanScore += 1;
                        break;
                }
                break;

            case "scissors":
                switch (humanChoice) {
                    case "rock":
                        status.textContent = "You win! Rock beats scissors.";
                        humanScore += 1;
                        break;

                    case "paper":
                        status.textContent = "You lose! Paper beats rock.";
                        computerScore += 1;
                        break;
                }
                break;
        }
    }

    roundUpdate();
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

function roundUpdate() {
    scoreboard.textContent = "(You) " + humanScore + " - " + computerScore + " (Javascript)";

    if (humanScore >= 5 || computerScore >= 5) {
        endGame();
    }
}

function endGame() {
    if (humanScore >= 5) {
        status.textContent = "You win!"
    } else if (computerScore >= 5) {
        status.textContent = "Javascript wins!"
    }

    buttons.forEach((btn) => {
        btn.setAttribute("disabled", "");
    })


}