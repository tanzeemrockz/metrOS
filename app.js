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

const clickSfx = new Audio("./system/sounds/ux/click/default.wav");
clickSfx.volume = 0.4;

function playTick() {
  clickSfx.currentTime = 0;
  clickSfx.play();
}

const appRow = document.querySelector(".app-row");

let cards = [];
let appList = [];
let currentIndex = 0;
let scrollX = 0;

function updateSelection() {
    cards.forEach((card, i) => {
        const isActive = i === currentIndex;

        card.classList.toggle("active", isActive);
        gsap.to(card, {
            scale: isActive ? 1.06 : 0.96,
            y: isActive ? -4 : 0,
            opacity: isActive ? 1 : 0.5,
            duration: 0.14,
            ease: "expo.out",
            overwrite: "auto"
        });
    });

    const activeCard = cards[currentIndex];

    if (activeCard) {
        const viewLeft = -scrollX;
        const viewRight = viewLeft + window.innerWidth - 32;
        const cardLeft = activeCard.offsetLeft;
        const cardRight = cardLeft + activeCard.offsetWidth;

        if (cardRight > viewRight) {
            scrollX = -(cardRight - window.innerWidth + 48);
        } else if (cardLeft < viewLeft + 32) {
            scrollX = Math.min(0, -(cardLeft - 32));
        }

        gsap.to(appRow, {
            x: scrollX,
            duration: 0.25,
            ease: "power3.out",
            overwrite: "auto"
        });
    }
}

function applyFallbackArt(card, title) {
    const initial = (title || "?").charAt(0).toUpperCase();
    const badge = document.createElement("div");

    card.style.backgroundImage = "linear-gradient(135deg, rgba(59, 141, 138, 0.45), rgba(13, 27, 30, 0.95))";

    badge.className = "card-monogram";
    badge.textContent = initial;

    card.appendChild(badge);
}

async function loadApps() {
    const apps = await window.metrOS.getApps();
    appList = apps;

    appRow.innerHTML = "";

    apps.forEach((app) => {
        const card = document.createElement("div");

        card.className = "card";
        card.innerHTML = `<h2>${app.title}</h2><p>${app.subtitle}</p>`;


        appRow.appendChild(card);

        if (app.dimensions) {
            card.style.width = `${app.dimensions.width}px`;
            card.style.height = `${app.dimensions.height}px`
        }

        if (app.cover) {
            const coverPath = `./system/user/apps/${app.id}/${app.cover}`;
            const probe = new Image();

            probe.onload = () => {
                card.style.backgroundImage = `linear-gradient(to top, rgba(0, 0, 0, 0.88), rgba(0, 0, 0, 0.15)), url("${coverPath}")`;
                card.style.backgroundSize = "cover";
                card.style.backgroundPosition = "center";
            };

            probe.onerror = () => applyFallbackArt(card, app.title);
            probe.src = coverPath;   
        } else {
            applyFallbackArt(card, app.title);
        }
    })

    cards = document.querySelectorAll(".card");

    if (cards.length > 0) updateSelection();
}

loadApps();

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % cards.length;
        updateSelection();
        playTick();
    } else if (e.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        updateSelection();
        playTick();
    } else if (e.key === "Enter" && appList[currentIndex]) {
        const selected = appList[currentIndex];

        if (selected.exec || (selected.type === "web" && selected.url)) {    
            playTick();
            window.metrOS.launchApp(selected);
        }
    }
});