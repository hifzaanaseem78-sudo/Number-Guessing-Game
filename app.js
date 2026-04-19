let guessBtn = document.querySelector(".guess-btn");
let msgPara = document.querySelector(".msg-para");
let userInput = document.querySelector("#user-input");

let userNum;
let randomNum;

function generateRandomNo() {
    randomNum = Math.floor(Math.random() * 10);
    return randomNum;
}

guessBtn.addEventListener("click", () => {
    generateRandomNo();
    if(userNum !== "") {
       userNum = userInput.value;
    };

    if(userNum < 0 || userNum > 9) {
        msgPara.innerText = "Out of range!";
        return;
    }
     
    if(userNum === randomNum) {
        msgPara.innerText = "Guessed the right number!";
    } else if (userNum > randomNum) {
        msgPara.innerText = "Too high!"
    } else if (userNum < randomNum) {
        msgPara.innerText = "Too low!";
    }
})
