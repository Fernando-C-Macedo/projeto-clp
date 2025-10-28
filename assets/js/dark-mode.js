// --- ELEMENTOS GLOBAIS ---
const themeToggle = document.getElementById("theme-toggle-checkbox");
const bodyEl = document.body;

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