
let count = 0;

// Select HTML elements
let countDisplay = document.getElementById("count");
let statusDisplay = document.getElementById("status");

let increaseBtn = document.getElementById("increase");
let decreaseBtn = document.getElementById("decrease");
let resetBtn = document.getElementById("reset");

// Update counter on screen
function updateCounter() {

    countDisplay.innerHTML = count;

    if (count > 0) {
        countDisplay.style.color = "#10b981";
        statusDisplay.innerHTML = "Positive Number";
    }

    else if (count < 0) {
        countDisplay.style.color = "#ff5252";
        statusDisplay.innerHTML = "Negative Number";
    }

    else {
        countDisplay.style.color = "white";
        statusDisplay.innerHTML = "Zero State";
    }
}

// Increase counter
increaseBtn.addEventListener("click", function() {
    count++;
    updateCounter();
});

// Decrease counter
decreaseBtn.addEventListener("click", function() {
    count--;
    updateCounter();
});

// Reset counter
resetBtn.addEventListener("click", function() {
    count = 0;
    updateCounter();
});
