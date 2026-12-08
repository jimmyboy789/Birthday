const confetti = document.querySelector(".confetti");
const colors = ["#ff7eb6", "#7a5cff", "#ffd166", "#74d4c6", "#ff9f68"];

for (let i = 0; i < 35; i++) {
  const piece = document.createElement("i");
  piece.style.left = `${Math.random() * 100}%`;
  piece.style.top = `${-20 - Math.random() * 100}%`;
  piece.style.background = colors[i % colors.length];
  piece.style.animationDuration = `${5 + Math.random() * 7}s`;
  piece.style.animationDelay = `${Math.random() * -8}s`;
  piece.style.opacity = `${0.55 + Math.random() * 0.45}`;
  confetti.appendChild(piece);
}

const revealButton = document.querySelector("#reveal-message");
const birthdayMessage = document.querySelector("#birthday-message");

revealButton.addEventListener("click", () => {
  const showMessage = birthdayMessage.hidden;
  birthdayMessage.hidden = !showMessage;
  revealButton.setAttribute("aria-expanded", String(showMessage));
  revealButton.textContent = showMessage ? "Hide birthday message" : "Show birthday message";
});
