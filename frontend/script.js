const redLight = document.querySelector(".red");
const yellowLight = document.querySelector(".yellow");
const greenLight = document.querySelector(".green");

const carLeft = document.querySelector(".car-left");
const carRight = document.querySelector(".car-right");

let canMove = false;
let leftPosition = -60;
let rightPosition = window.innerWidth;

function updateTrafficLight(data) {
    redLight.style.backgroundColor = data.vermelho === "ON" ? "red" : "#333";
    yellowLight.style.backgroundColor = data.amarelo === "ON" ? "yellow" : "#333";
    greenLight.style.backgroundColor = data.verde === "ON" ? "green" : "#333";
    
    canMove = data.verde === "ON";
}

async function fetchTrafficState() {
    try {
        const response = await fetch("http://localhost:3000/eventos");
        const data = await response.json();
        updateTrafficLight(data);
    } catch (error) {
        console.error("Erro ao buscar estado do semáforo:", error);
    }
}

function moveCars() {
    if (canMove) {
        leftPosition += 3;  // Aumentei a velocidade para 3px por frame
        rightPosition -= 3;

        if (leftPosition > window.innerWidth) {
            leftPosition = -60;
        }
        if (rightPosition < -60) {
            rightPosition = window.innerWidth;
        }
    }

    carLeft.style.left = `${leftPosition}px`;
    carRight.style.right = `${rightPosition}px`;

    requestAnimationFrame(moveCars);
}

// Atualiza o semáforo a cada 500ms (antes era 2000ms)
fetchTrafficState();
setInterval(fetchTrafficState, 500);
moveCars();