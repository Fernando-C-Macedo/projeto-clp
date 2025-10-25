const videoElement = document.getElementById("webcam-feed");
const btnIniciar = document.getElementById("btn-iniciar-cam");
const btnPausar = document.getElementById("btn-pausar-cam");
const btnParar = document.getElementById("btn-parar-cam");

let streamLocal = null;

btnIniciar.addEventListener("click", async () => {
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      videoElement.srcObject = stream;
      videoElement.play();
      streamLocal = stream;
      btnPausar.textContent = "Pausar";
    } catch (err) {
      console.error("Erro ao acessar a webcam: ", err);
      alert(
        "Não foi possível acessar a webcam. Verifique as permissões do navegador."
      );
    }
  } else {
    alert("Seu navegador não suporta a API de webcam.");
  }
});

btnPausar.addEventListener("click", () => {
  if (videoElement.paused) {
    videoElement.play();
    btnPausar.textContent = "Pausar";
  } else {
    videoElement.pause();
    btnPausar.textContent = "Retomar";
  }
});

btnParar.addEventListener("click", () => {
  if (streamLocal) {
    videoElement.pause();
    videoElement.srcObject = null;
    streamLocal.getTracks().forEach((track) => track.stop());
    streamLocal = null;
    btnPausar.textContent = "Pausar";
  }
});

const themeToggle = document.getElementById("theme-toggle-checkbox");
const bodyEl = document.body;

themeToggle.addEventListener("change", () => {
  if (themeToggle.checked) {
    bodyEl.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
  } else {
    bodyEl.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
  }
});

function loadTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    bodyEl.classList.add("dark-mode");
    themeToggle.checked = true;
  } else {
    bodyEl.classList.remove("dark-mode");
    themeToggle.checked = false;
  }
}

loadTheme();