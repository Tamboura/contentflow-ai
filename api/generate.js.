export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Méthode non autorisée." });
  }

  const { AI_API_KEY, AI_BASE_URL, AI_MODEL } = process.env;
  if (!AI_API_KEY || !AI_BASE_URL || !AI_MODEL) {
    return res.status(503).json({
      error: "Le service IA n'est pas encore configuré. Ajoutez AI_API_KEY, AI_BASE_URL et AI_MODEL dans les variables d'environnement de votre hébergement."
    });
  }

  const body = req.body || {};
  let instruction = "";
  if (body.mode === "free") {
    const prompt = String(body.prompt || "").trim().slice(0, 4000);
    if (!prompt) return res.status(400).json({ error: "La demande est vide." });
    instruction = `Réponds en français sauf si l'utilisateur demande une autre langue. Crée le contenu demandé de façon utile, claire et directement exploitable.\nDemande : ${prompt}`;
  } else {
    const topic = String(body.topic || "").trim().slice(0, 2000);
    if (!topic) return res.status(400).json({ error: "Le sujet est obligatoire." });
    const allowed = (value, fallback) => String(value || fallback).slice(0, 100);
    instruction = [
      "Tu es ContentFlow AI, un assistant expert en stratégie et création de contenu pour les réseaux sociaux.",
      `Réseau social : ${allowed(body.platform, "Facebook")}.`,
      `Type : ${allowed(body.kind, "Publication")}.`,
      `Objectif : ${allowed(body.goal, "Attirer l'attention")}.`,
      `Ton : ${allowed(body.tone, "Professionnel")}.`,
      `Langue : ${allowed(body.language, "Français")}.`,
      `Sujet ou produit : ${topic}.`,
      "Produis un résultat original, concret, bien structuré et prêt à être adapté puis publié. Évite les promesses non vérifiées."
    ].join("\n");
  }

  try {
    const base = AI_BASE_URL.replace(/\/+$/, "");
    const endpoint = base.endsWith("/chat/completions") ? base : `${base}/chat/completions`;
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${AI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [
          { role: "system", content: "Tu es un assistant professionnel de création de contenu. Sois précis, créatif et honnête." },
          { role: "user", content: instruction }
        ],
        temperature: 0.8,
        max_tokens: 1200
      })
    });
    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("AI provider error:", upstream.status, result);
      return res.status(502).json({ error: "Le fournisseur IA n'a pas pu traiter la demande. Vérifiez la configuration de l'API." });
    }
    const text = result.choices?.[0]?.message?.content;
    if (!text) return res.status(502).json({ error: "Le fournisseur IA a renvoyé une réponse vide." });
    return res.status(200).json({ text });
  } catch (error) {
    console.error("Generation error:", error);
    return res.status(500).json({ error: "Erreur interne pendant la génération." });
  }
}
