var height = 7; // number of guesses
var width = 7;  // length of the equation

var row = 0; //current guess
var col = 0; // current letter for attempt
var gameOver = false;

var numberlist = ["1","2","3","4","5","6","7","8","9"]
var operatorlist = ["+","-","*","/"]

//digit list 
var words ="";

window.onload = function () {
    initialize();
};

function initialize() {
    // Create the game board
    for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++) {
            let tile = document.createElement("span");
            tile.id = r.toString() + "-" + c.toString();
            tile.classList.add("tile");
            tile.innerText = "";
            document.getElementById("board").appendChild(tile);
        }
    }
    word=generate();
      let keyboard = [["7", "8", "9", "/"], 
      ["4", "5", "6", "*"], 
      ["1", "2", "3", "-"],
      ["0", "⌫", "+", "="]
    ]

    for (let i = 0; i < keyboard.length; i++) {
        let currRow = keyboard[i];
        let keyboardRow = document.createElement("div");
        keyboardRow.classList.add("keyboard-row");

        for (let j = 0; j < currRow.length; j++) {
            let keyTile = document.createElement("div");

            let key = currRow[j];
            keyTile.innerText = key;
            if (key == "=") {
                keyTile.id = "Enter";
            } 
            else if (key == "⌫") {
                keyTile.id = "Backspace";
            } 
            else if ("0" <= key && key <= "9") {
                keyTile.id = "Digit" + key;
                // "Digit" + "0";
            }

            keyTile.addEventListener("click", processKey);

            if (key == "Enter") {
                keyTile.classList.add("enter-key-tile");
            } else {
                keyTile.classList.add("key-tile");
            }
            keyboardRow.appendChild(keyTile);
        }
        document.body.appendChild(keyboardRow);
    }
    document.body.appendChild(keyboardRow);

    // Listen for Key Press
    document.addEventListener("keyup", (e) => {
        processInput(e);
    }
    )

    // Listen for Key Press
    document.addEventListener("keyup", (e) => {
        processInput(e);
        if (gameOver) return;

        if ("Digit0" <= e.code && e.code <= "Digit9") {
            if (col < width) {
                let currTile = document.getElementById(row.toString() + '-' + col.toString());
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[5]; // take last numbers (0-9)
                    col += 1;
                }
            }
        }
        else if (e.code == "Backspace") {
            if (col > 0) {
                col -= 1;
                let currTile = document.getElementById(row.toString() + '-' + col.toString());
                currTile.innerText = "";
            }
        }
        else if (e.code == "Enter") {
            if (col == width) {  // only allow if row is full
                update();
                row += 1; // Start new row
                col = 0;
            }
        }

        if (!gameOver && row == height) {
            gameOver = true;
            document.getElementById("answer").innerText = "Answer: " + word;
        }
    });
}

function processInput(e) {
    if (gameOver)
        return;

    // alert(e.code);
    if ("Digit0" <= e.code && e.code <= "Digit9") {
        if (col < width) {
            let currTile = document.getElementById(row.toString() + '-' + col.toString());
            if (currTile.innerText == "") {
                currTile.innerText = e.code[5];
                col += 1;
            }
        }
    } else if (e.code == "Backspace") {
        if (0 < col && col <= width) {
            col -= 1;
        }
        let currTile = document.getElementById(row.toString() + '-' + col.toString());
        currTile.innerText = "";
    }
    else if (e.code == "Enter") {
        update();
    }

    if (!gameOver && row == height) {
        gameOver = true;
        document.getElementById("answer").innerText = word;
    }
}

function processKey() {
    e = {"code": this.id};
    processInput(e);
}

function update() {
    let correct = 0;
    for (let c = 0; c < width; c++) {
        let currTile = document.getElementById(row.toString() + '-' + c.toString());
        let letter = currTile.innerText;

        if (word[c] == letter) {
            currTile.classList.add("correct");
            correct += 1;
        }
        else if (word.includes(letter)) {
            currTile.classList.add("present");
        }
        else {
            currTile.classList.add("absent");
        }
    }

  console.log(letterCount);

    //first iteration, check all the correct ones first
    for (let c = 0; c < width; c++) {
        let currTile = document.getElementById(row.toString() + '-' + c.toString());
        let letter = currTile.innerText;

        //Is it in the correct position?
        if (word[c] == letter) {
            currTile.classList.add("correct");

            let keyTile = document.getElementById("Key" + letter);
            keyTile.classList.remove("present");
            keyTile.classList.add("correct");

            correct += 1;
            letterCount[letter] -= 1;
            //deduct the letter count
        }

        if (correct == width) {
            gameOver = true;
        }
    }


    if (correct == width) {
        gameOver = true;
        document.getElementById("answer").innerText = "You got it! 🎉 The word was " + word;
    }
}

function generate() {
// Pick 4 numbers
    const a = numberlist[Math.floor(Math.random() * numberlist.length)];
    const b = numberlist[Math.floor(Math.random() * numberlist.length)];
    const c = numberlist[Math.floor(Math.random() * numberlist.length)];
    const d = numberlist[Math.floor(Math.random() * numberlist.length)];

    // Pick 3 operators
    const op1 = operatorlist[Math.floor(Math.random() * operatorlist.length)];
    const op2 = operatorlist[Math.floor(Math.random() * operatorlist.length)];
    const op3 = operatorlist[Math.floor(Math.random() * operatorlist.length)];

     const expr = `${a}${op1}${b}${op2}${c}${op3}${d}`;

     console.log(expr+"="+eval(expr).toString());
     return expr; 
    }
