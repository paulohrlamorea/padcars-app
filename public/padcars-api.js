export const PadcarsAPI = {
  async analyzeImage(dataUrl) {
    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) throw new Error('Formato de imagem inválido');
    const res = await fetch('/api/analyze-part', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mimeType: match[1], imageBase64: match[2] })
    });
    if (!res.ok) throw new Error('Erro na análise visual');
    return res.json();
  },
  async searchParts(query, vehicle) {
    const res = await fetch('/api/search-parts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, vehicle })
    });
    if (!res.ok) throw new Error('Erro ao buscar peças');
    return res.json();
  },
  listenVoice({ onResult, onEnd, onError }) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      onError?.('Seu navegador não suporta reconhecimento de voz.');
      return null;
    }
    const rec = new SpeechRecognition();
    rec.lang = 'pt-BR';
    rec.interimResults = false;
    rec.onresult = (e) => onResult?.(e.results?.[0]?.[0]?.transcript || '');
    rec.onerror = (e) => onError?.(e.error);
    rec.onend = () => onEnd?.();
    rec.start();
    return rec;
  },
  saveLocal(key, value) {
    try { localStorage.setItem(`padcars_${key}`, JSON.stringify(value)); } catch {}
  },
  loadLocal(key, fallback = null) {
    try {
      const raw = localStorage.getItem(`padcars_${key}`);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }
};