export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' });
  try {
    const { query, vehicle } = req.body || {};
    if (!query) return res.status(400).json({ error: 'Informe a peça ou sintoma' });
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return res.status(500).json({ error: 'GEMINI_API_KEY não configurada na Vercel' });

    const vDesc = vehicle
      ? `${vehicle.marca || ''} ${vehicle.modelo || ''} ${vehicle.versao || ''} ${vehicle.motor || ''} ${vehicle.ano || ''}`.trim()
      : 'Veículo multimarcas';

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const payload = {
      contents: [{
        role: 'user',
        parts: [{
          text: `Você é um catálogo técnico automotivo. Para a busca "${query}" no veículo "${vDesc}", retorne um array JSON com até 4 marcas reais distintas (1 marca por objeto), contendo os campos: title, marca, linha, posicao, oem, sku, material, peso, dimensoes, norma, garantia, descricao_curta, aplicacao_resumo.`
        }]
      }],
      generationConfig: { responseMimeType: 'application/json' }
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
    return res.status(200).json({ vehicle: vDesc, items: JSON.parse(rawText) });
  } catch (err) {
    return res.status(500).json({ error: 'Falha na consulta estruturada', details: err.message });
  }
}