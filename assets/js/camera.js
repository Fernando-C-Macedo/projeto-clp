// --- ELEMENTOS GLOBAIS ---
const apresentacaoCard = document.getElementById('apresentacao');
const cameraCard = document.querySelector('.card-controles');
const metricasPanel = document.querySelector('.painel-metricas');
const sidebarExtraCard = document.querySelector('.card-controle-velocidade'); // Classe atualizada
const videoElement = document.getElementById('webcam-feed');
const sliderVelocidade = document.getElementById('velocidade-slider');
const displayVelocidade = document.getElementById('velocidade-valor');
const themeToggle = document.getElementById("theme-toggle-checkbox");
const bodyEl = document.body;

// --- FUNÇÃO PARA IGUALAR ALTURAS ---
function equalizeHeights() {
  // Só aplica em telas grandes e se todos os elementos existirem
  if (window.innerWidth >= 1024 && apresentacaoCard && cameraCard && metricasPanel && sidebarExtraCard) {

    // 1. Reseta alturas para recalcular
    cameraCard.style.height = 'auto';
    sidebarExtraCard.style.height = 'auto';
    if(videoElement) videoElement.style.height = 'auto';

    // Força recálculo do layout
    void apresentacaoCard.offsetHeight;
    void metricasPanel.offsetHeight;

    // 2. Mede alturas naturais
    const apresentacaoHeight = apresentacaoCard.offsetHeight;
    const metricasHeight = metricasPanel.offsetHeight;

    // 3. Aplica alturas medidas (offsetHeight já inclui padding/border)
    cameraCard.style.height = `${apresentacaoHeight}px`;
    sidebarExtraCard.style.height = `${metricasHeight}px`;

    // 4. Ajusta altura do vídeo DENTRO do card da câmera
    if (videoElement) {
        const cameraTitle = cameraCard.querySelector('h3');
        const cameraCardStyles = window.getComputedStyle(cameraCard);
        const cameraPaddingTop = parseFloat(cameraCardStyles.paddingTop);
        const cameraPaddingBottom = parseFloat(cameraCardStyles.paddingBottom);
        const cameraTitleHeight = cameraTitle ? cameraTitle.offsetHeight : 0;
        const titleMarginBottom = cameraTitle ? parseFloat(window.getComputedStyle(cameraTitle).marginBottom) : 15; // Estimativa

        // Altura disponível = Altura total do card - paddings - altura título - margem título
        const videoHeight = apresentacaoHeight - cameraPaddingTop - cameraPaddingBottom - cameraTitleHeight - titleMarginBottom;

        // Garante que a altura não seja negativa ou muito pequena
        videoElement.style.height = `${Math.max(50, videoHeight)}px`; // Altura mínima de 50px
        videoElement.style.minHeight = '0';
    }

  } else {
    // Em telas menores, remove alturas forçadas
    if(cameraCard) cameraCard.style.height = '';
    if(sidebarExtraCard) sidebarExtraCard.style.height = '';
     if (videoElement) {
       videoElement.style.height = '';
       videoElement.style.minHeight = '300px'; // Restaura min-height
     }
  }
}

// --- FUNÇÃO PARA INICIAR WEBCAM ---
async function startWebcamAutomatically() {
    if (!videoElement) {
        console.warn("Elemento de vídeo não encontrado.");
        return;
    }

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            videoElement.srcObject = stream;
            // O atributo 'autoplay' no HTML tenta iniciar, não precisamos forçar play aqui
            // Apenas tratamos o caso de erro ou bloqueio pelo navegador
             videoElement.play().catch(e => {
                console.warn("Autoplay da câmera bloqueado pelo navegador:", e);
                // Informar usuário que precisa interagir ou dar permissão
            });
        } catch (err) {
            console.error("Erro ao acessar a webcam: ", err);
            displayWebcamError("Erro: Câmera não acessível. Verifique permissões.");
        }
    } else {
        console.error("Seu navegador não suporta a API de webcam.");
        displayWebcamError("Navegador não suporta webcam.");
    }
}

function displayWebcamError(message) {
    if (!videoElement || !videoElement.parentNode) return;
    const errorMsg = document.createElement('p');
    errorMsg.textContent = message;
    errorMsg.style.color = "#dc3545"; // Cor de erro
    errorMsg.style.textAlign = "center";
    errorMsg.style.padding = "20px";
    errorMsg.style.margin = "auto 0"; // Centraliza verticalmente se possível
    videoElement.parentNode.insertBefore(errorMsg, videoElement.nextSibling);
    videoElement.style.display = 'none'; // Esconde o vídeo
}


// --- CONTROLE DE VELOCIDADE ---
if (sliderVelocidade && displayVelocidade) {
  function atualizarDisplayVelocidade() {
    const valor = sliderVelocidade.value;
    displayVelocidade.textContent = `${valor}%`;
    console.log(`Velocidade da esteira: ${valor}%`); // Simulação
  }
  sliderVelocidade.addEventListener('input', atualizarDisplayVelocidade);
  atualizarDisplayVelocidade(); // Valor inicial
} else {
  console.warn("Elementos do controle de velocidade não encontrados.");
}

// --- CONTROLE DE TEMA ---
if (themeToggle && bodyEl) {
    themeToggle.addEventListener("change", () => {
        if (themeToggle.checked) {
            bodyEl.classList.add("dark-mode");
            localStorage.setItem("theme", "dark");
        } else {
            bodyEl.classList.remove("dark-mode");
            localStorage.setItem("theme", "light");
        }
         // Reajusta alturas após mudar tema (pode afetar paddings/fontes)
        setTimeout(equalizeHeights, 50);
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
} else {
    console.warn("Elemento do tema não encontrado.");
}

// --- INICIALIZAÇÃO E EVENTOS GLOBAIS ---
window.addEventListener('load', () => {
    startWebcamAutomatically(); // Inicia a câmera após carregar
    equalizeHeights(); // Ajusta as alturas após carregar
});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(equalizeHeights, 150);
});