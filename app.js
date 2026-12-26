function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let mins = now.getMinutes();

    hours = String(hours).padStart(2, "0");
    mins  = String(mins).padStart(2, "0");

    document.getElementById("clock-header").innerText = `${hours}:${mins}`;
}

updateClock();

setInterval(updateClock, 1000)