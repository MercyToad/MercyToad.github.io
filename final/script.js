let input = document.querySelector("input");
let buttons = document.querySelectorAll(".key");
let entBtn = document.querySelector(".enter");
let restBtn = document.querySelector(".restart");
let message = document.querySelector(".message");
let digits = '';

/*function phoneForm(d)*/

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (digits.length < 10) {
        digits += button.textContent;
        input.value = digits;
    }
  });
});


/* Move buttons */
function countGrid(template) {
    return template.split(" ").filter(Boolean).length;
}

function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
}

function moveButtons() {
    let style = getComputedStyle(document.querySelector(".keypad"));
    let cols = countGrid(style.gridTemplateColumns);
    let rows = countGrid(style.gridTemplateRows);

    let cells = [];
    for (let i = 1; i <= rows; i++) {
        for (let j = 1; j <= cols; j++) {
            cells.push({ col: j, row: i });
        }   
    }
    shuffle(cells);

    buttons.forEach((button, i) => {
        button.style.gridColumn = cells[i].col;
        button.style.gridRow = cells[i].row;
    });
}

let time = null;

function startTimer() {
    moveButtons();
    time = setInterval(moveButtons, 1000);
}

function stopTimer() {
    clearInterval(time);
    time = null;
}

entBtn.addEventListener("click", () => {
    if (time == null)
        return;

    if(digits.length < 10) {
        message.textContent = "Please enter a 10-digit phone number.";
        return;
    }

    stopTimer();
    buttons.forEach((button) => {
        button.disabled = true;
    });
    message.textContent = "Thank you for entering your phone number!";
});


restBtn.addEventListener("click", () => {
    stopTimer();
    digits = '';
    input.value = '';
    message.textContent = '';
    buttons.forEach((button) => {
        button.disabled = false;
    });
    startTimer();
});

startTimer();