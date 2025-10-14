const timerDisplay = document.getElementById('time');
let  ampm = document.getElementById('ampm');

function updateClock () {
    let hours = new Date().getHours();
    let minutes = new Date().getMinutes();
    let seconds = new Date().getSeconds();
    ampm = "AM";

    if (hours > 12) {
        hours = hours - 12;
        ampm.textContent = 'PM';
    }

    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    timerDisplay.innerHTML = `${hours} : ${minutes} : ${seconds}  ${ampm}`;
    setTimeout(() => {
        updateClock();
    }, 1000);
}
updateClock();