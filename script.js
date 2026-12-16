const display = document.getElementById("display");
const laps = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timer = null;

function formatTime(milliseconds) {

    let hours = Math.floor(milliseconds / 3600000);

    let minutes = Math.floor(
        (milliseconds % 3600000) / 60000
    );

    let seconds = Math.floor(
        (milliseconds % 60000) / 1000
    );

    let centiseconds = Math.floor(
        (milliseconds % 1000) / 10
    );

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(centiseconds).padStart(2, "0")
    );
}

function updateDisplay() {

    const currentTime =
        elapsedTime + (performance.now() - startTime);

    display.textContent = formatTime(currentTime);
}

function startStopwatch() {

    if (timer !== null) return;

    startTime = performance.now();

    timer = setInterval(updateDisplay, 10);
}

function stopStopwatch() {

    if (timer === null) return;

    elapsedTime += performance.now() - startTime;

    clearInterval(timer);
    timer = null;

    display.textContent = formatTime(elapsedTime);
}

function resetStopwatch() {

    clearInterval(timer);

    timer = null;
    startTime = 0;
    elapsedTime = 0;

    display.textContent = "00:00:00.00";

    laps.innerHTML = "";
}

function recordLap() {

    if (timer === null) return;

    const currentTime =
        elapsedTime + (performance.now() - startTime);

    const lap = document.createElement("li");

    lap.textContent =
        "Lap " + (laps.children.length + 1) +
        " : " + formatTime(currentTime);

    laps.appendChild(lap);
}
