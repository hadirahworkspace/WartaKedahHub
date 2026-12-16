const homeView = document.getElementById('homeView');
const exploreView = document.getElementById('exploreView');
const navHome = document.getElementById('navHome');
const navExplore = document.getElementById('navExplore');

const searchInput = document.getElementById('searchInput');
const explorePlaceholder = document.getElementById('explorePlaceholder');
const exploreResults = document.getElementById('exploreResults');
const exploreHint = document.getElementById('exploreHint');
const noResult = document.getElementById('noResult');
const contentSections = document.getElementById('contentSections');

const videoModal = document.getElementById('videoModal');
const closeVideoModal = document.getElementById('closeVideoModal');
const modalPreviewBanner = document.getElementById('modalPreviewBanner');
const modalVideoTitle = document.getElementById('modalVideoTitle');
const modalPlatformBadge = document.getElementById('modalPlatformBadge');
const modalExternalLink = document.getElementById('modalExternalLink');

const chatFab = document.getElementById('chatFab');
const chatDrawer = document.getElementById('chatDrawer');
const chatClose = document.getElementById('chatClose');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

// Gantikan nilai ini dengan API Key YouTube Data API v3 anda
const YT_API_KEY = 'AIzaSyBrhol2dZ_vBlOAzTIJjNMk6Kgz1k97P_0';
const YT_UPLOADS_PLAYLIST_ID = 'UUc-TD_BkAwnxjZNkenOFI_A';

let catalogItems = [];

function escapeHtml(text = '') {
    return String(text)
        .replace(/&/g, '&')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '"');
}

function buildCardHtml(item) {
    const safeTitle = escapeHtml(item.title);
    const safeUrl = escapeHtml(item.url);
    const safePlatform = escapeHtml(item.platform);
    const safeImage = escapeHtml(item.image);
    const safeFallback = escapeHtml(item.fallback);
    const safeName = escapeHtml(item.keywords);

    return `
        <a href="${safeUrl}" target="_blank" class="content-card" data-platform="${safePlatform}" data-title="${safeTitle}" data-name="${safeName}">
            <div class="img-container">
                <img src="${safeImage}" alt="${safeTitle}" onerror="this.src='${safeFallback}'">
                <div class="play-overlay"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="content-card-body"><p>${safeTitle}</p></div>
        </a>
    `;
}

function rebuildCatalogFromHome() {
    const homeCards = Array.from(contentSections.querySelectorAll('.content-card'));
    catalogItems = homeCards.map(card => ({
        platform: card.getAttribute('data-platform') || 'Video',
        title: card.querySelector('p')?.textContent?.trim() || 'Video Warta Kedah',
        url: card.getAttribute('href') || '#',
        image: card.querySelector('img')?.getAttribute('src') || '',
        fallback: 'https://placehold.co/300x200/334155/ffffff?text=Warta+Kedah',
        keywords: card.getAttribute('data-name') || ''
    }));
    renderExploreResults();
}

function renderExploreResults() {
    const filter = searchInput.value.toLowerCase().trim();

    if (!filter) {
        explorePlaceholder.style.display = 'block';
        exploreHint.style.display = 'none';
        exploreResults.innerHTML = '';
        noResult.style.display = 'none';
        return;
    }

    explorePlaceholder.style.display = 'none';

    const matched = catalogItems.filter(item =>
        `${item.title} ${item.keywords} ${item.platform}`.toLowerCase().includes(filter)
    );

    if (matched.length > 0) {
        exploreHint.style.display = 'block';
        exploreHint.textContent = `Hasil carian (${matched.length})`;
        exploreResults.innerHTML = matched.map(buildCardHtml).join('');
        noResult.style.display = 'none';
    } else {
        exploreHint.style.display = 'none';
        exploreResults.innerHTML = '';
        noResult.style.display = 'block';
    }
}

function switchTab(tab) {
    if (tab === 'explore') {
        homeView.style.display = 'none';
        exploreView.style.display = 'block';
        navHome.classList.remove('active');
        navExplore.classList.add('active');
        renderExploreResults();
        setTimeout(() => searchInput.focus(), 50);
    } else {
        exploreView.style.display = 'none';
        homeView.style.display = 'block';
        navExplore.classList.remove('active');
        navHome.classList.add('active');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openVideoPopup(card) {
    const url = card.getAttribute('href');
    const title = card.querySelector('p')?.textContent?.trim() || 'Video Warta Kedah';
    const platform = card.getAttribute('data-platform') || 'Video';
    const thumbSrc = card.querySelector('img')?.getAttribute('src') || '';

    modalPlatformBadge.textContent = platform;
    modalVideoTitle.textContent = title;
    modalExternalLink.href = url;
    modalExternalLink.innerHTML = `<span>Tonton di ${escapeHtml(platform)}</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>`;

    if (thumbSrc) {
        modalPreviewBanner.style.backgroundImage = `url('${thumbSrc.replace(/'/g, '%27')}')`;
    } else {
        modalPreviewBanner.style.backgroundImage = 'none';
    }

    videoModal.classList.add('open');
}

function closePopup() {
    videoModal.classList.remove('open');
}

navHome.addEventListener('click', () => switchTab('home'));
navExplore.addEventListener('click', () => switchTab('explore'));
searchInput.addEventListener('input', renderExploreResults);

document.querySelector('.app-shell').addEventListener('click', function(e) {
    const card = e.target.closest('.content-card');
    if (!card) return;
    e.preventDefault();
    openVideoPopup(card);
});

closeVideoModal.addEventListener('click', closePopup);
videoModal.addEventListener('click', function(e) {
    if (e.target === videoModal) closePopup();
});

chatFab.addEventListener('click', () => {
    chatDrawer.classList.toggle('open');
    if (chatDrawer.classList.contains('open')) chatInput.focus();
});

chatClose.addEventListener('click', () => chatDrawer.classList.remove('open'));

function appendChatMsg(text, sender) {
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return div;
}

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    appendChatMsg(text, 'user');
    chatInput.value = '';
    const loadingEl = appendChatMsg('Sedang berfikir...', 'bot');

    try {
        const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: text,
                catalog: catalogItems
            })
        });
        const data = await res.json();
        loadingEl.textContent = res.ok
            ? (data.reply || 'Tiada jawapan.')
            : (data.error || 'Gagal mendapatkan jawapan AI.');
    } catch (err) {
        loadingEl.textContent = 'Chatbot AI aktif selepas di-deploy ke Vercel bersama endpoint /api/chat.';
    }
});

async function fetchAllYouTubePlaylistItems(playlistId, apiKey) {
    let allItems = [];
    let pageToken = '';

    do {
        const tokenParam = pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '';
        const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${encodeURIComponent(playlistId)}&maxResults=50${tokenParam}&key=${encodeURIComponent(apiKey)}`;

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        if (Array.isArray(data.items)) {
            allItems = allItems.concat(data.items);
        }

        pageToken = data.nextPageToken || '';
    } while (pageToken);

    return allItems;
}

async function loadYouTubeAuto() {
    const ytScroll = document.getElementById('youtubeScroll');
    if (!ytScroll) return;

    if (!YT_API_KEY || YT_API_KEY === 'MASUKKAN_YT_API_KEY') {
        console.info('YT_API_KEY belum dimasukkan — mengekalkan kad sandaran YouTube.');
        rebuildCatalogFromHome();
        return;
    }

    try {
        const items = await fetchAllYouTubePlaylistItems(YT_UPLOADS_PLAYLIST_ID, YT_API_KEY);
        if (!items.length) {
            rebuildCatalogFromHome();
            return;
        }

        const cardsHtml = items
            .map(item => {
                const videoId = item.snippet?.resourceId?.videoId || '';
                const title = item.snippet?.title || '';
                if (!videoId || title === 'Private video' || title === 'Deleted video') return '';

                const safeTitle = title || 'Video YouTube Warta Kedah';
                const safeSearchName = `${safeTitle.toLowerCase()} youtube video warta kedah`;
                const thumbUrl = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
                const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

                return buildCardHtml({
                    platform: 'YouTube',
                    title: safeTitle,
                    url: watchUrl,
                    image: thumbUrl,
                    fallback: 'https://placehold.co/300x200/ff0000/ffffff?text=YouTube',
                    keywords: safeSearchName
                });
            })
            .filter(Boolean)
            .join('');

        if (cardsHtml) {
            ytScroll.innerHTML = cardsHtml;
            rebuildCatalogFromHome();
        }
    } catch (err) {
        console.error('Ralat YouTube Data API:', err);
        rebuildCatalogFromHome();
    }
}

rebuildCatalogFromHome();
loadYouTubeAuto();