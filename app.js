const form = document.getElementById("content-form");
const modes = document.querySelectorAll(".mode");
let currentMode = "guided";
const guided = document.getElementById("guided-fields");
const free = document.getElementById("free-fields");
const emptyState = document.getElementById("empty-state");
const loadingState = document.getElementById("loading-state");
const resultContent = document.getElementById("result-content");
const output = document.getElementById("output");
const status = document.getElementById("status");
const generateBtn = document.getElementById("generate-btn");

document.getElementById("year").textContent = new Date().getFullYear();

modes.forEach(btn => btn.addEventListener("click", () => {
  modes.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentMode = btn.dataset.mode;
  guided.classList.toggle("hidden", currentMode !== "guided");
  free.classList.toggle("hidden", currentMode !== "free");
}));

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  let payload;
  if (currentMode === "guided") {
    const topic = document.getElementById("topic").value.trim();
    if (!topic) return alert("Décris ton sujet ou ton produit avant de générer.");
    payload = {
      mode: "guided",
      platform: document.getElementById("platform").value,
      kind: document.getElementById("kind").value,
      goal: document.getElementById("goal").value,
      tone: document.getElementById("tone").value,
      language: document.getElementById("language").value,
      topic
    };
  } else {
    const prompt = document.getElementById("freePrompt").value.trim();
    if (!prompt) return alert("Écris ta demande avant de générer.");
    payload = { mode: "free", prompt };
  }

  emptyState.classList.add("hidden");
  resultContent.classList.add("hidden");
  loadingState.classList.remove("hidden");
  status.textContent = "GÉNÉRATION…";
  generateBtn.disabled = true;
  generateBtn.innerHTML = "Génération en cours…";

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "La génération a échoué.");
    output.textContent = data.text || "Aucun contenu reçu.";
    loadingState.classList.add("hidden");
    resultContent.classList.remove("hidden");
    status.textContent = "TERMINÉ";
  } catch (error) {
    loadingState.classList.add("hidden");
    emptyState.classList.remove("hidden");
    status.textContent = "À CONFIGURER";
    alert(error.message || "Impossible de contacter le service. Réessaie.");
  } finally {
    generateBtn.disabled = false;
    generateBtn.innerHTML = "<span>✦</span> Générer mon contenu <span>→</span>";
  }
});

document.getElementById("copy-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.textContent);
    document.getElementById("copy-btn").textContent = "Copié ✓";
    setTimeout(() => document.getElementById("copy-btn").textContent = "Copier le texte", 1600);
  } catch {
    alert("La copie automatique n'est pas disponible sur ce navigateur. Sélectionne le texte pour le copier.");
  }
});
document.getElementById("again-btn").addEventListener("click", () => {
  resultContent.classList.add("hidden");
  emptyState.classList.remove("hidden");
  status.textContent = "EN ATTENTE";
});
