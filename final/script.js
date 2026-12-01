let input = document.querySelector("input");
let buttons = document.querySelectorAll(".key");
let entBtn = document.querySelector(".enter");
let restBtn = document.querySelector(".reset");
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

function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i].textContent, list[j].textContent] = [list[j].textContent, list[i].textContent];
    }
    return list;
}

function movebuttons() {
    let style = getComputedStyle(document.querySelector(".keypad"));
    let cols = countColumns(style.gridTemplateColumns);
    let rows = countRows(style.gridTemplateRows);

    let cells = [];
    for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
            cells.push({ col: c, row: r });
        }   
    }
    shuffle(cells);

    buttons.forEach((button, index) => {
        button.style.gridColumn = cells[index].col;
        button.style.gridRow = cells[index].row;
    });
}

let time = null;

function startTimer() {
    movebuttons();
    time = setInterval(startTimer, 1000);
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