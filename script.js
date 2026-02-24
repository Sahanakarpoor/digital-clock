const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const ampmEl = document.getElementById('ampm');
const toggleBtn = document.getElementById('formatToggle');

let is24HourFormat = false;

function updateClock() {
    const now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    let ampm = '';

    if (!is24HourFormat) {
        ampm = h >= 12 ? 'PM' : 'AM';
        h = h % 12;
        h = h ? h : 12; // the hour '0' should be '12'
        ampmEl.style.display = 'inline';
    } else {
        ampmEl.style.display = 'none';
    }

    // Add zero padding
    h = h < 10 ? '0' + h : h;
    m = m < 10 ? '0' + m : m;
    s = s < 10 ? '0' + s : s;

    hoursEl.innerText = h;
    minutesEl.innerText = m;
    secondsEl.innerText = s;
    ampmEl.innerText = ampm;
}

// Update clock every second
setInterval(updateClock, 1000);

// Initialize clock immediately
updateClock();

// Toggle format
toggleBtn.addEventListener('click', () => {
    is24HourFormat = !is24HourFormat;
    toggleBtn.innerText = is24HourFormat ? 'Switch to 12-Hour Format' : 'Switch to 24-Hour Format';
    updateClock(); // update immediately to reflect change
});
