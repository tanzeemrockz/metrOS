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

VANTA.FOG({
    el: '#vanta-bg',
    highlightColor: 0x3b8d8a,
    midtoneColor: 0x1d4a4c,
    lowlightColor: 0x0d1b1e,
    baseColor: 0x070d0f,
    blurFactor: 0.75,
    speed: 0.8,
    zoom: 0.85,
    mouseControls: false,
    touchControls: false
});