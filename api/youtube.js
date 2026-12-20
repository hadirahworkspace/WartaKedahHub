export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const apiKey = process.env.YOUTUBE_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'YOUTUBE_API_KEY belum ditetapkan di Vercel.' });
    }

    const { playlistId, channelId, pageToken, maxResults = '50' } = req.query;

    if (playlistId) {
        const safeMax = Math.min(Math.max(Number(maxResults) || 50, 1), 50);
        const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
        url.searchParams.set('part', 'snippet');
        url.searchParams.set('playlistId', String(playlistId));
        url.searchParams.set('maxResults', String(safeMax));
        if (pageToken) {
            url.searchParams.set('pageToken', String(pageToken));
        }
        url.searchParams.set('key', apiKey);

        try {
            const response = await fetch(url.toString());
            const data = await response.json();
            return res.status(response.status).json(data);
        } catch (error) {
            return res.status(500).json({ error: 'Gagal menghubungi YouTube API.' });
        }
    }

    if (!channelId) {
        return res.status(400).json({ error: 'playlistId atau channelId diperlukan.' });
    }

    const safeMax = Math.min(Math.max(Number(maxResults) || 6, 1), 20);
    const url = new URL('https://www.googleapis.com/youtube/v3/search');
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('channelId', String(channelId));
    url.searchParams.set('maxResults', String(safeMax));
    url.searchParams.set('order', 'date');
    url.searchParams.set('type', 'video');
    url.searchParams.set('key', apiKey);

    try {
        const response = await fetch(url.toString());
        const data = await response.json();
        return res.status(response.status).json(data);
    } catch (error) {
        return res.status(500).json({ error: 'Gagal menghubungi YouTube API.' });
    }
}
