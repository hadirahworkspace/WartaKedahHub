export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY belum ditetapkan di Vercel.' });
    }

    try {
        const { message, catalog = [] } = req.body || {};
        if (!message || typeof message !== 'string') {
            return res.status(400).json({ error: 'Mesej diperlukan.' });
        }

        const trimmedMessage = message.slice(0, 600);
        const compactCatalog = Array.isArray(catalog)
            ? catalog.slice(0, 40).map(item => ({
                platform: item.platform,
                title: item.title,
                url: item.url
            }))
            : [];

        const systemInstruction = [
            'Anda ialah pembantu AI yang mesra dan membantu untuk Warta Kedah Social Hub.',
            'Jawab dalam Bahasa Melayu yang sopan, jelas, dan ringkas.',
            'Jika soalan berkaitan video, program, atau kandungan dalam katalog, rujuk senarai katalog yang diberikan dan nyatakan nama platform (Facebook, YouTube, TikTok, Instagram), tajuk, serta pautan jika ada padanan.',
            'Jika soalan bersifat umum atau tiada kaitan dengan katalog aplikasi, jawab secara terus dan membantu menggunakan pengetahuan umum tanpa perlu memaksa merujuk katalog atau mengatakan maklumat tiada dalam katalog.',
            'Elakkan penggunaan simbol tanda bintang berganda (**) secara berlebihan supaya teks mudah dibaca.'
        ].join(' ');

        const promptText = [
            `Senarai katalog semasa (JSON): ${JSON.stringify(compactCatalog)}`,
            `Soalan pengguna: ${trimmedMessage}`
        ].join('\n\n');

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    systemInstruction: {
                        parts: [{ text: systemInstruction }]
                    },
                    contents: [
                        {
                            role: 'user',
                            parts: [{ text: promptText }]
                        }
                    ]
                })
            }
        );

        const data = await response.json();
        if (!response.ok) {
            return res.status(response.status).json({
                error: data?.error?.message || 'Ralat daripada Gemini API.'
            });
        }

        const reply =
            data?.candidates?.[0]?.content?.parts
                ?.map(p => p.text)
                .filter(Boolean)
                .join('\n') || 'Maaf, tiada jawapan dapat dijana buat masa ini.';

        return res.status(200).json({ reply });
    } catch (err) {
        return res.status(500).json({ error: 'Ralat pelayan semasa menghubungi AI.' });
    }
}
