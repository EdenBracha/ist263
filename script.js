const DROP_HOUR = 18;
const countdown = document.getElementById("countdown");

function updateCountdown() {
  const now = new Date();
  if (now.getDay() !== 1) {
    countdown.innerHTML = "New episodes drop every Monday";
    return;
  }
  const drop = new Date();
  drop.setHours (DROP_HOUR, 0, 0, 0);
  const diff = drop - now;
  if (diff <= 0) {
    countdown.innerHTML = "New episode is out now!";
    return;
  }
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) /60000);
  const s = Math.floor((diff % 60000) / 1000);
  countdown.innerHTML = "New episode drops in " + h + "h "+ m + "m " + s + "s";
}

updateCountdown();
setInterval(updateCountdown, 1000);
