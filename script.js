const selectBox = document.querySelector(".selectbox");
const selectBtnX = selectBox.querySelector(".options .playerx");
const selectBtnO = selectBox.querySelector(".options .playero");
const playBoard = document.querySelector(".playboard");
const players = document.querySelector(".players");
const allBox = document.querySelectorAll("section span");
const XturnSpan = players.querySelector(".Xturn");
const OturnSpan = players.querySelector(".Oturn");
const slider = players.querySelector(".slider");

const resultBox = document.querySelector(".result-box");
const wonText = document.querySelector(".won-text");
const replayBtn = resultBox.querySelector(".btn button:first-child"); // Selects the "Replay" button
const goHomeBtn = resultBox.querySelector(".btn button:last-child"); // Selects the "Go Home" button

window.onload = () => {
    // Make sure all the boxes are clickable
    for (let i = 0; i < allBox.length; i++) {
        allBox[i].setAttribute("onClick", "clickedBox(this)");
    }
}

// When the selector buttons are clicked
selectBtnX.addEventListener("click", () => {
    // hides the intro page
    // shows the game board
    selectBox.classList.add("hide");
    playBoard.classList.add("show");

    playerSign = "X";
    XturnSpan.classList.add("active");
    OturnSpan.classList.remove("active");

    //sets  up x slider for anim
    slider.style.transition = "none"; 
    slider.style.left = "50%";

    //animate x slider
    setTimeout(() => {
        slider.style.transition = "left 0.3s ease"; 
        slider.style.left = "0%";
    }, 50);
});

selectBtnO.addEventListener("click", () => {
    // hides the intro page
    // shows the game board
    selectBox.classList.add("hide");
    playBoard.classList.add("show");

    // deault player is x, this sets it to o if the user clicks on o
    players.setAttribute("class", "players active player");

    playerSign = "O";
    OturnSpan.classList.add("active");
    XturnSpan.classList.remove("active");
    slider.style.left = "50%";
});

let playerXIcon = "fas fa-times",
    playerOIcon = "far fa-circle",
    playerSign = "X",
    runBot = true;

// user interaction
function clickedBox(element) {

    if (!runBot || playBoard.style.pointerEvents === "none") return;
    let currentSign = playerSign;

    if (playerSign === "X") {
        element.innerHTML = `<i class="${playerXIcon}"></i>`;
        element.setAttribute("id", "X");
        element.classList.add("X");

        // Next turn
        playerSign = "O";
        XturnSpan.classList.remove("active");
        OturnSpan.classList.add("active");
        slider.style.left = "50%";
    } else {
        element.innerHTML = `<i class="${playerOIcon}"></i>`;
        element.setAttribute("id", "O");
        element.classList.add("O");

        // Next turn
        playerSign = "X";
        OturnSpan.classList.remove("active");
        XturnSpan.classList.add("active");
        slider.style.left = "0%";
    }

    selectWinner(currentSign);

    element.style.pointerEvents = "none";
    playBoard.style.pointerEvents = "none";

    // add buffer time for the computer to "think"
    let randmTimeDelay = ((Math.random() * 1000) + 200).toFixed();
    setTimeout(() => {
        bot(runBot);
        playBoard.style.pointerEvents = "auto"; 
    }, randmTimeDelay);
}

// computer interacton with the board
function bot() {
    
    if(!runBot) return;

    let emptyBoxes =[];

    for (let i = 0; i < allBox.length; i++)
    {
        if (allBox[i].innerHTML === "") {
            emptyBoxes.push(i);
        }
    }

    if(emptyBoxes.length === 0) return;
    
    // get random empty box
    let randomBox = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
    let currentSign = playerSign;

    //Place bots symbol
    if (playerSign === "X") {
        allBox[randomBox].innerHTML = `<i class="${playerXIcon}"></i>`;
        allBox[randomBox].setAttribute("id", "X");
        allBox[randomBox].classList.add("X");
    } else {
        allBox[randomBox].innerHTML = `<i class="${playerOIcon}"></i>`;
        allBox[randomBox].setAttribute("id", "O");
        allBox[randomBox].classList.add("O");
    }

    //locks the selected box
    allBox[randomBox].style.pointerEvents = "none";
    selectWinner(currentSign);

    if(runBot)
    {
        if (playerSign === "X") {
            playerSign = "O";
            XturnSpan.classList.remove("active");
            OturnSpan.classList.add("active");
            slider.style.left = "50%";
        } 
        else {
            playerSign = "X";
            OturnSpan.classList.remove("active");
            XturnSpan.classList.add("active");
            slider.style.left = "0%";
        }
    }
    return;
}


// get boxes signs
function getIdValue(className) {
    return document.querySelector(".box" + className).id;
}

// checks 3 tiles for same sign
function checkIdSign(val1, val2, val3, sign) {
    if (getIdValue(val1) == sign && getIdValue(val2) == sign && getIdValue(val3) == sign) {
        return true;
    } else {
        return false;
    }
}

// check for winner
function selectWinner(sign) {
    if (checkIdSign(1, 2, 3, sign) || checkIdSign(4, 5, 6, sign) || checkIdSign(7, 8, 9, sign) || 
        checkIdSign(1, 4, 7, sign) || checkIdSign(2, 5, 8, sign) || checkIdSign(3, 6, 9, sign) || 
        checkIdSign(1, 5, 9, sign) || checkIdSign(3, 5, 7, sign)) {
        runBot = false;

        // set buffer time to show winner
        setTimeout(() => {
            resultBox.classList.add("show");
            playBoard.classList.remove("show");
        }, 700);

        wonText.innerHTML = `Player ${sign} <br> Has won the match!`;
    } else {
        // check if the board is full
        if (getIdValue(1) != "" && getIdValue(2) != "" && getIdValue(3) != "" && getIdValue(4) != "" && getIdValue(5) != "" && getIdValue(6) != "" && getIdValue(7) != "" && getIdValue(8) != "" && getIdValue(9) != "") {
            runBot = false;
            bot(runBot);

            // set buffer time for match draw
            setTimeout(() => {
                resultBox.classList.add("show");
                playBoard.classList.remove("show");
            }, 700);

            wonText.innerHTML = `The match has been drawn!`;
        }
    }
}

// Replay button
replayBtn.addEventListener("click", () => {
    window.location.reload();
});