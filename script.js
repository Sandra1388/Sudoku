const puzzles = [
    [
        [5,3,0,0,7,0,0,0,0],
        [6,0,0,1,9,5,0,0,0],
        [0,9,8,0,0,0,0,6,0],
        [8,0,0,0,6,0,0,0,3],
        [4,0,0,8,0,3,0,0,1],
        [7,0,0,0,2,0,0,0,6],
        [0,6,0,0,0,0,2,8,0],
        [0,0,0,4,1,9,0,0,5],
        [0,0,0,0,8,0,0,7,9]
    ],
    [
        [0,2,0,6,0,8,0,0,0],
        [5,8,0,0,0,9,7,0,0],
        [0,0,0,0,4,0,0,0,0],
        [3,7,0,0,0,0,5,0,0],
        [6,0,0,0,0,0,0,0,4],
        [0,0,8,0,0,0,0,1,3],
        [0,0,0,0,2,0,0,0,0],
        [0,0,9,8,0,0,0,3,6],
        [0,0,0,3,0,6,0,9,0]
    ]
];

const solution = [
    [5,3,4,6,7,8,9,1,2],
    [6,7,2,1,9,5,3,4,8],
    [1,9,8,3,4,2,5,6,7],
    [8,5,9,7,6,1,4,2,3],
    [4,2,6,8,5,3,7,9,1],
    [7,1,3,9,2,4,8,5,6],
    [9,6,1,5,3,7,2,8,4],
    [2,8,7,4,1,9,6,3,5],
    [3,4,5,2,8,6,1,7,9]
];

let currentPuzzle = 0;
let timer = 0;
let timerInterval;

const grid = document.getElementById("sudoku-grid");

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timer++;
        document.getElementById("timer").innerText = timer;
    }, 1000);
}

function loadGrid() {
    grid.innerHTML = "";
    timer = 0;
    document.getElementById("timer").innerText = 0;
    startTimer();

    const puzzle = puzzles[currentPuzzle];

    puzzle.forEach((row, r) => {
        row.forEach((value, c) => {
            const input = document.createElement("input");
            input.type = "text";
            input.maxLength = 1;

            if (value !== 0) {
                input.value = value;
                input.disabled = true;
                input.classList.add("prefilled");
            } else {
                input.addEventListener("input", () => validateInput(input));
            }

            input.dataset.row = r;
            input.dataset.col = c;

            grid.appendChild(input);
        });
    });
}

function validateInput(input) {
    const value = input.value;
    if (!/^[1-9]$/.test(value)) {
        input.value = "";
        return;
    }

    const r = input.dataset.row;
    const c = input.dataset.col;

    if (!isValid(r, c, value)) {
        input.classList.add("error");
    } else {
        input.classList.remove("error");
    }
}

function isValid(row, col, value) {
    const inputs = document.querySelectorAll("#sudoku-grid input");
    for (let input of inputs) {
        if (input === document.activeElement) continue;
        if (
            input.value == value &&
            (input.dataset.row == row ||
             input.dataset.col == col ||
             (Math.floor(input.dataset.row / 3) === Math.floor(row / 3) &&
              Math.floor(input.dataset.col / 3) === Math.floor(col / 3)))
        ) {
            return false;
        }
    }
    return true;
}

function checkSolution() {
    const inputs = document.querySelectorAll("#sudoku-grid input");

    for (let input of inputs) {
        const r = input.dataset.row;
        const c = input.dataset.col;
        if (input.value != solution[r][c]) {
            showPopup("Incorrect", "The solution is not correct yet. Try again!");
            return;
        }
    }

    clearInterval(timerInterval);
    showPopup("Congratulations", "You solved the Sudoku!");
}

function resetGame() {
    closePopup();
    currentPuzzle = (currentPuzzle + 1) % puzzles.length;
    loadGrid();
}

function showPopup(title, message) {
    document.getElementById("popup-title").innerText = title;
    document.getElementById("popup-message").innerText = message;
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

loadGrid();
