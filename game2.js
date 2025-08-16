

function numbergaussing() {
    console.log("welcome to number gaussing game!!");
    console.log("try to gauss number between 1 to 10");

    const maxNumber = 10;
    const minNumber = 1;
    let getpromt = prompt("Enter your gauss");
    let userGuss = parseInt(getpromt);

    let computerSelect = Math.floor(Math.random() * 10) + 1;
    let count = 0;
    while (getpromt) {
        if (userGuss >= 1 && userGuss <= 10) {
            if (userGuss === computerSelect) {
                console.log("congress your gauss is match!!");

            } 
            count++;
            if (userGuss > computerSelect) {
                if (userGuss >= computerSelect + 2) {
                    console.log(" high , try agsin");
                } else if (userGuss >= computerSelect + 1) {
                    console.log("littele high, try again");
                } else {
                    console.log("too much high!!");
                }
            } else if (userGuss < computerSelect) {
                if (userGuss <= computerSelect + 2) {
                    console.log("too low , try agsin");
                } else if (userGuss <= computerSelect + 1) {
                    console.log("littele low, try again");
                } else {
                    console.log("too much low , try again");

                }

            }
        } else {
            console.log("no you are not right way!!, (plese enter between 1 to 10)");
        }
        // break;
        let againPromt = prompt("you seceted other");

        let againUserInput = parseInt(againPromt);
        againUserInput = againPromt ? againPromt.toLocaleLowerCase() : "no";
        if (againPromt) {
            numbergaussing();
        }
        break;

    }

}


numbergaussing();