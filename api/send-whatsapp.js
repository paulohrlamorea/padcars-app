export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' });
  try {
    const { phone, message } = req.body || {};
    if (!phone || !message) return res.status(400).json({ error: 'Informe phone (com DDI 55) e message' });

    const token = process.env.WHATSAPP_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    if (!token || !phoneNumberId) {
      return res.status(500).json({ error: 'Credenciais do WhatsApp não configuradas na Vercel' });
    }

    const cleanPhone = String(phone).replace(/\D/g, '');
    const response = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: cleanPhone,
        type: 'text',
        text: { body: message }
      })
    });

    const data = await response.json();
    if (!response.ok) return res.status(response.status).json(data);
    return res.status(200).json({ ok: true, data });
  } catch (err) {
    return res.status(500).json({ error: 'Falha ao enviar WhatsApp', details: err.message });
  }
}