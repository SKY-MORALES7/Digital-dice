const images = [
    "assets/images/image-1.png",
    "assets/images/Untitled.png",
    "assets/images/image-3.png",
    "assets/images/image-4.png",
    "assets/images/image-5.png",
    "assets/images/image-6.png"
];

const dice = document.querySelectorAll(".dice-wrap img");
const total = document.getElementById("total");
const sound = document.getElementById("diceSound");
const button = document.getElementById("rollBtn");

button.addEventListener("click", rollDice);

function rollDice() {
    // play sound
    sound.currentTime = 0;
    sound.play();

    // animation
    dice.forEach(die => die.classList.add("roll"));

    setTimeout(() => {
        dice.forEach(die => die.classList.remove("roll"));

        const dice1Val = Math.floor(Math.random() * 6);
        const dice2Val = Math.floor(Math.random() * 6);

        document.getElementById("dice-1").src = images[dice1Val];
        document.getElementById("dice-2").src = images[dice2Val];

        total.textContent =
            "Your roll is " + ((dice1Val + 1) + (dice2Val + 1));
    }, 1000);
}
