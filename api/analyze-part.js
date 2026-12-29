export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' });
  try {
    const { imageBase64, mimeType = 'image/jpeg' } = req.body || {};
    if (!imageBase64) return res.status(400).json({ error: 'Imagem não enviada' });
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return res.status(500).json({ error: 'GEMINI_API_KEY não configurada na Vercel' });

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const payload = {
      contents: [{
        role: 'user',
        parts: [
          { text: 'Você é um especialista em autopeças (carros, motos e caminhões). Analise a imagem e retorne JSON com: nome_peca, sistema, sintomas_defeito, codigo_referencia_possivel, confianca (0-100) e dica_rapida.' },
          { inlineData: { mimeType, data: imageBase64 } }
        ]
      }],
      generationConfig: { responseMimeType: 'application/json' }
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    return res.status(200).json(JSON.parse(rawText));
  } catch (err) {
    return res.status(500).json({ error: 'Falha ao analisar imagem', details: err.message });
  }
}