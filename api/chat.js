export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { messages, system } = req.body
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'messages required' })
  }

  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'GROQ_API_KEY орнотулган эмес. Vercel → Settings → Environment Variables кошуңуз.' })
  }

  try {
    // Groq — бекер жана тез!
    const groqMessages = []
    if (system) groqMessages.push({ role: 'system', content: system })
    groqMessages.push(...messages)

    const response = await fetch('', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: groqMessages,
        max_tokens: 900,
        temperature: 0.7,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'Groq API error' })
    }

    const reply = data.choices?.[0]?.message?.content || 'Жооп жок.'
    return res.status(200).json({ reply })

  } catch (err) {
    return res.status(500).json({ error: 'Server error: ' + err.message })
  }
}
