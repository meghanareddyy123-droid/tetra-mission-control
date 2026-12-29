// Update the clock every second
function updateClock() {
  const now = new Date();
  document.getElementById('live-clock').textContent = now.toTimeString().split(' ')[0];
}
setInterval(updateClock, 1000);
updateClock();

// Handle Dispatch Mission button click
document.getElementById('dispatch-btn').addEventListener('click', () => {
  alert('Opening Mission Dispatch panel...');
});
