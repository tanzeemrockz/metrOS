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

VANTA.WAVES({
    el: '#vanta-bg',
    color: 0x162527,
    shininess: 35,
    waveHeight: 15,
    waveSpeed: 0.6,
    zoom: 0.85,
    mouseControls: false,
    touchControls: false
});