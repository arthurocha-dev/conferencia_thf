// Data da conferência (ano, mês-1, dia, hora, minuto)
const conferenceDate = new Date(2026, 7, 20, 18, 30);

function updateCountdown() {
  const now = new Date();
  const diff = conferenceDate - now;

  if (diff <= 0) {
    document.getElementById("timer").textContent = "A conferência começou! 🎉";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("timer").textContent =
    `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

const finishButton = document.getElementById("finishChallenge");
const message = document.getElementById("challengeMessage");

finishButton.addEventListener("click", () => {

    const checks = document.querySelectorAll(
        '.challenge-item input[type="checkbox"]'
    );

    const completed = [...checks].every(item => item.checked);

    if(completed){

        message.classList.remove("hidden");

        window.scrollTo({
            top: message.offsetTop - 100,
            behavior:"smooth"
        });

    }else{

        alert("Complete todos os desafios antes de concluir! 😊");

    }

});

updateCountdown();
setInterval(updateCountdown, 1000);