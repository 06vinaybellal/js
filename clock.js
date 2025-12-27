function updateClockAndDate() {
  const now = new Date(); // local time & date

  // ---------- TIME ----------
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;

  const pad = (n) => String(n).padStart(2, '0');

  document.getElementById('hov').textContent = pad(hours);
  document.getElementById('min').textContent = pad(minutes);
  document.getElementById('sec').textContent = pad(seconds);
  document.getElementById('ampm').textContent = ampm;

  // ---------- DATE + DAY ----------
  const day = pad(now.getDate());
  const month = pad(now.getMonth() + 1); // 0–11 → +1
  const year = now.getFullYear();

  // Weekday name in your locale (e.g. "Saturday")
  const weekday = now.toLocaleDateString(undefined, { weekday: 'long' });

  document.getElementById('day-name').textContent = weekday;
  document.getElementById('date-display').textContent = `${day}/${month}/${year}`;
}

// run once immediately and then every second (will auto-change day at midnight)
updateClockAndDate();
setInterval(updateClockAndDate, 1000);
