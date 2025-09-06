let display = document.getElementById("display");
let historyList = document.getElementById("historyList");
let message = document.getElementById("message");
let bgVideo = document.getElementById("bg-video");
let animatedBg = document.getElementById("animated-bg");

// Load history from localStorage
window.onload = () => {
    let savedHistory = JSON.parse(localStorage.getItem("calcHistory")) || [];
    savedHistory.forEach(item => addHistoryItem(item));
};

// Add event listeners for button clicks
document.querySelectorAll(".buttons button").forEach(btn => {
    btn.addEventListener("click", () => handleInput(btn.dataset.value));
});

// Keyboard input support
document.addEventListener("keydown", (e) => {
    if ((/[0-9+\-*/.]/).test(e.key)) {
        handleInput(e.key);
    } else if (e.key === "Enter") {
        handleInput("=");
    } else if (e.key === "Escape") {
        handleInput("C");
    }
});

// Main input handler
function handleInput(val) {
    if (val === "C") {
        display.value = "";
        showMessage("Cleared!");
        return;
    }
    if (val === "=") {
        try {
            let expression = display.value;
            let result = eval(expression);
            display.value = result;
            let historyEntry = `${expression} = ${result}`;
            saveHistory(historyEntry);
            addHistoryItem(historyEntry);
        } catch {
            display.value = "Error";
        }
        return;
    }
    display.value += val;
}

// Save to localStorage
function saveHistory(entry) {
    let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
    history.unshift(entry);
    localStorage.setItem("calcHistory", JSON.stringify(history));
}

// Add history item to UI
function addHistoryItem(entry) {
    let li = document.createElement("li");
    li.textContent = entry;
    historyList.prepend(li);
}

// Show temporary message
function showMessage(text) {
    message.textContent = text;
    setTimeout(() => message.textContent = "", 1500);
}

// Toggle history panel
function toggleHistory() {
    document.getElementById("historyPanel").classList.toggle("active");
}

// Toggle background
function toggleBackground() {
    if (bgVideo.style.display !== "none") {
        bgVideo.style.display = "none";
        animatedBg.style.display = "block";
    } else {
        bgVideo.style.display = "block";
        animatedBg.style.display = "none";
    }
}
