const btn = document.getElementById("action-btn");
const statusText = document.getElementById("status");
let count = 0;

btn.addEventListener("click", () => {
  count += 1;
  statusText.textContent = `Button clicked ${count} time(s) on xy.`;
});
