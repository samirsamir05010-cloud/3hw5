
const countdown = document.getElementById("countdown");
const dateInput = document.getElementById("date");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");

const clock = document.getElementById("clock");

let timer = null;

const holiday = "Мой день рождения";

function showTime() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    clock.textContent = hours + ":" + minutes + ":" + seconds;
}

setInterval(showTime, 1000);
showTime();


function startCountdown() {
    if (timer !== null) return;

    if (dateInput.value === "") {
        countdown.textContent = "Выбери дату!";
        return;
    }

    const birthday = new Date(dateInput.value);

    function updateCountdown() {
        const now = new Date();

        const difference = birthday - now;

        if (difference <= 0) {
            countdown.textContent = "Дата уже прошла";
            clearInterval(timer);
            timer = null;
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        countdown.textContent =
            holiday + " | Дней: " + days +
            ", часов: " + hours +
            ", минут: " + minutes +
            ", секунд: " + seconds;

        if (difference < 24 * 60 * 60 * 1000) {
            countdown.style.color = "red";
        } else {
            countdown.style.color = "black";
        }
    }

    updateCountdown();

    if (timer === null) {
        timer = setInterval(updateCountdown, 1000);
    }
}

function stopCountdown() {
    clearInterval(timer);
    timer = null;
}

startBtn.addEventListener("click", startCountdown);
stopBtn.addEventListener("click", stopCountdown);
