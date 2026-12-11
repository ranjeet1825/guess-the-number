
// ======================================
// GAME VARIABLES
// ======================================

let player = "";
let secretNumber = 0;
let attempts = 0;
let maxAttempts = 0;
let numberRange = 0;
let difficulty = "";

let gameOver = false;

const settings = {
    easy: { range: 20, attempts: 10 },
    medium: { range: 50, attempts: 7 },
    hard: { range: 100, attempts: 5 }
};


// ======================================
// SCREEN MANAGEMENT
// ======================================

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}


// ======================================
// WELCOME SCREEN
// ======================================

function startWelcome() {

    const input = document.getElementById("playerName");

    player = input.value.trim();

    if (!player) {
        alert("Please enter your name!");
        input.focus();
        return;
    }

    document.getElementById("welcomeMessage").textContent =
        `WELCOME, ${player.toUpperCase()}!`;

    showScreen("difficultyScreen");
}


// ======================================
// START GAME
// ======================================

function startGame(level) {

    difficulty = level;

    numberRange = settings[level].range;
    maxAttempts = settings[level].attempts;

    secretNumber = Math.floor(
        Math.random() * numberRange
    ) + 1;

    attempts = 0;
    gameOver = false;

    document.getElementById("displayName").textContent = player;

    document.getElementById("displayLevel").textContent =
        difficulty.toUpperCase();

    document.getElementById("displayRange").textContent =
        `1 - ${numberRange}`;

    document.getElementById("attemptCounter").textContent =
        `${attempts}/${maxAttempts}`;

    document.getElementById("gameTitle").textContent =
        `${player}'s Challenge`;

    document.getElementById("guessInput").value = "";

    document.getElementById("guessInput").max = numberRange;

    document.getElementById("guessInput").min = 1;

    document.getElementById("guessInput").disabled = false;

    document.getElementById("guessButton").disabled = false;

    document.getElementById("robotBoard").textContent =
        "HELLO! MAKE YOUR GUESS!";

    document.getElementById("hintText").textContent =
        "Think carefully!";

    document.getElementById("robotBoard").className = "robot-board";

    showScreen("gameScreen");

    document.getElementById("guessInput").focus();

}


// ======================================
// ROBOT FEEDBACK
// ======================================

function showFeedback(message, type) {

    const board = document.getElementById("robotBoard");

    board.textContent = message;

    board.className = "robot-board";

    // Restart the animation
    void board.offsetWidth;

    if (type === "error") {
        board.classList.add("error");
    }

    if (type === "success") {
        board.classList.add("success");
    }

    setTimeout(() => {
        board.classList.remove("error", "success");
    }, 2000);

}


// ======================================
// CHECK GUESS
// ======================================

function checkGuess() {

    if (gameOver) return;

    const input = document.getElementById("guessInput");

    const guess = Number(input.value);

    if (input.value.trim() === "" || !Number.isInteger(guess)) {

        showFeedback("ENTER A VALID NUMBER!", "error");

        return;
    }

    if (guess < 1 || guess > numberRange) {

        showFeedback(
            `CHOOSE 1 TO ${numberRange}!`,
            "error"
        );

        return;
    }

    attempts++;

    document.getElementById("attemptCounter").textContent =
        `${attempts}/${maxAttempts}`;


    // CORRECT ANSWER

    if (guess === secretNumber) {

        gameOver = true;

        showFeedback("AMAZING! CORRECT ANSWER!", "success");

        document.getElementById("hintText").textContent =
            "You defeated the robot!";

        document.getElementById("guessInput").disabled = true;

        document.getElementById("guessButton").disabled = true;

        setTimeout(() => {
            showResult(true);
        }, 2200);

        return;
    }


    // TOO LOW

    if (guess < secretNumber) {

        showFeedback("TOO LOW! GO HIGHER!", "error");

        document.getElementById("hintText").textContent =
            "Try a bigger number!";

    }


    // TOO HIGH

    else {

        showFeedback("TOO HIGH! GO LOWER!", "error");

        document.getElementById("hintText").textContent =
            "Try a smaller number!";

    }


    input.value = "";


    // GAME OVER

    if (attempts >= maxAttempts) {

        gameOver = true;

        document.getElementById("guessInput").disabled = true;

        document.getElementById("guessButton").disabled = true;

        setTimeout(() => {
            showResult(false);
        }, 2200);

    } else {

        input.focus();

    }

}


// ======================================
// RESULT SCREEN
// ======================================

function showResult(won) {

    showScreen("resultScreen");

    const title = document.getElementById("resultTitle");

    const message = document.getElementById("resultMessage");

    const details = document.getElementById("resultDetails");

    const celebration = document.getElementById("celebration");

    celebration.innerHTML = "";

    if (won) {

        title.textContent = "🎉 CONGRATULATIONS! 🎉";

        title.style.color = "#35ff9a";

        message.textContent =
            `Excellent work, ${player}! You are a Number Master!`;

        details.textContent =
            `You guessed ${secretNumber} in ${attempts} attempts!`;

        launchFireworks();

    } else {

        title.textContent = "GAME OVER!";

        title.style.color = "#ff536c";

        message.textContent =
            "Don't give up! You can do better next time.";

        details.textContent =
            `The correct number was ${secretNumber}.`;

    }

}


// ======================================
// FIREWORKS EFFECT
// ======================================

function launchFireworks() {

    const celebration = document.getElementById("celebration");

    const colors = [
        "#ffde59",
        "#35ff9a",
        "#45caff",
        "#ff4f9a",
        "#b66cff"
    ];

    for (let burst = 0; burst < 7; burst++) {

        setTimeout(() => {

            const x = Math.random() * 100;
            const y = Math.random() * 75;

            for (let i = 0; i < 28; i++) {

                const particle = document.createElement("span");

                particle.style.position = "absolute";

                particle.style.left = x + "%";

                particle.style.top = y + "%";

                particle.style.width = "7px";

                particle.style.height = "7px";

                particle.style.borderRadius = "50%";

                particle.style.background =
                    colors[Math.floor(Math.random() * colors.length)];

                particle.style.boxShadow =
                    "0 0 12px " + particle.style.background;

                particle.style.setProperty(
                    "--x",
                    Math.cos(i * Math.PI / 14) * (60 + Math.random() * 80) + "px"
                );

                particle.style.setProperty(
                    "--y",
                    Math.sin(i * Math.PI / 14) * (60 + Math.random() * 80) + "px"
                );

                particle.style.animation =
                    "firework 1.3s ease-out forwards";

                celebration.appendChild(particle);

                setTimeout(() => particle.remove(), 1400);

            }

        }, burst * 350);

    }

}


// ======================================
// PLAY AGAIN
// ======================================

function showDifficulty() {

    document.getElementById("celebration").innerHTML = "";

    showScreen("difficultyScreen");

}


// ======================================
// EXIT GAME
// ======================================

function exitGame() {

    showScreen("welcomeScreen");

    document.getElementById("playerName").value = "";

    player = "";

}


// ======================================
// ENTER KEY SUPPORT
// ======================================

document.getElementById("playerName").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        startWelcome();
    }

});

document.getElementById("guessInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkGuess();
    }

});
