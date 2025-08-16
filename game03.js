// main js file for the number gasussing game!!

function seceteNumberGuss() {
    console.log("welcome to number gaussing game");
    console.log("pleaser ovay the game rule");

    const secretNumber = Math.floor(Math.random() * 10) + 1;
    let attempt = 0;
    let userInput = null;

    while (secretNumber !== userInput) {
        let userInputPromt = prompt("enter a number between 1 to 10");
        userInput = parseInt(userInputPromt);
        if (isNaN(userInput) || userInput > 10 || userInput < 1) {
            console.log("please enter a valid number between 1 to 10, trt again!");
            continue;
            // alert("Congratulations! You guessed it right in " + attempt + " attempts.");


        }
        attempt++;
        if (userInput > secretNumber) {
            console.log("too high , try again");
        }
        else if (userInput < secretNumber) {
            console.log("too low, try again!");

        } else {
            console.log("congress!, the is matched>>");
            break;
        }

    }
    const playAgainPrompt = prompt("Do you want to play again? (yes/no)");
    console.log(playAgainPrompt);
    const playAgain = playAgainPrompt ? playAgainPrompt.toLocaleLowerCase() : "no";
    if (playAgain === "yes") {
        seceteNumberGuss();
    } else {
        console.log("Thanks for playing! See you next time.");
    }



}

seceteNumberGuss();