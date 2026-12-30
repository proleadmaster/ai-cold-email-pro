export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { targetAudience, offer, tone } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API Key missing on server' });
  }

  const prompt = `Act as an expert B2B sales copywriter. Write 1 high-converting Cold Email (with subject line) and 2 LinkedIn Connection Hooks for:
  - Target Audience: ${targetAudience}
  - Product/Offer: ${offer}
  - Tone: ${tone}
  Keep them short, punchy, and focused on getting a reply.`;

  try {
    const response = await fetch(
      `https://googleapis.com{apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await response.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
    res.status(200).json({ result: generatedText });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate content' });
  }
}
