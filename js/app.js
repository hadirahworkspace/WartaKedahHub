const homeView = document.getElementById('homeView');
const exploreView = document.getElementById('exploreView');
const navHome = document.getElementById('navHome');
const navExplore = document.getElementById('navExplore');

const searchInput = document.getElementById('searchInput');
const exploreResults = document.getElementById('exploreResults');
const exploreHint = document.getElementById('exploreHint');
const noResult = document.getElementById('noResult');
const contentSections = document.getElementById('contentSections');

const videoModal = document.getElementById('videoModal');
const closeVideoModal = document.getElementById('closeVideoModal');
const modalEmbedWrap = document.getElementById('modalEmbedWrap');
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

const btnMyLocation = document.getElementById('btnMyLocation');

const YT_UPLOADS_PLAYLIST_ID = 'UUc-TD_BkAwnxjZNkenOFI_A';

const SUPABASE_URL = 'https://wzokrgrasuiiqherdooo.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_77CEX_bYsoGKIhr3pu-aIg_NR09PKll';

let catalogItems = [];
let supabaseCatalogItems = [];
let supabaseGroupedItems = {
    facebook: [],
    youtube: [],
    tiktok: [],
    instagram: []
};
let shortsPreviewObserver = null;
let kedahMap = null;
let kedahMarkersLayer = null;
let userLocationMarker = null;

const KEDAH_SPOTS = [
    {
        title: 'MD2 Botanic Cafe, Changlun',
        district: 'Kubang Pasu changlun jitra sintok',
        platform: 'YouTube',
        lat: 6.4335,
        lng: 100.4315,
        url: 'https://youtu.be/-v3-ao1a7-U?si=6CCyEoeCAumShiCK',
        image: 'https://img.youtube.com/vi/-v3-ao1a7-U/mqdefault.jpg',
        isShort: false,
        hasVideo: true
    },
    {
        title: 'Bukit Telipong',
        district: 'Kubang Pasu jitra',
        platform: 'YouTube',
        lat: 6.3890,
        lng: 100.5120,
        url: 'https://youtu.be/TDKvUk8w9aQ?si=M-XYd33l2BqWm5-i',
        image: 'https://img.youtube.com/vi/TDKvUk8w9aQ/mqdefault.jpg',
        isShort: false,
        hasVideo: true
    },
    {
        title: 'Gua Sireh, Baling',
        district: 'Baling kupang',
        platform: 'YouTube',
        lat: 5.6780,
        lng: 100.9160,
        url: 'https://youtu.be/z_tV4_pLFB4?si=UKrVdALcB7EoRbSB',
        image: 'https://img.youtube.com/vi/z_tV4_pLFB4/mqdefault.jpg',
        isShort: false,
        hasVideo: true
    },
    {
        title: 'Kota Setar (Alor Setar)',
        district: 'Kota Setar alor setar mentaloon',
        platform: 'Facebook',
        lat: 6.1248,
        lng: 100.3678,
        url: 'https://www.facebook.com/share/v/1eYN94XvoK/',
        image: 'assets/Facebook4.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Padang Terap (Kuala Nerang)',
        district: 'Padang Terap kuala nerang perik',
        platform: 'Facebook',
        lat: 6.2500,
        lng: 100.6167,
        url: 'https://fb.watch/Kg47ealo5B/?fs=e',
        image: 'assets/Facebook2.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Pokok Sena',
        district: 'Pokok Sena',
        platform: 'Facebook',
        lat: 6.1731,
        lng: 100.5175,
        url: 'https://www.facebook.com/umkkedah?',
        image: 'assets/WartaKedahFacebook.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Pendang',
        district: 'Pendang',
        platform: 'Facebook',
        lat: 5.9922,
        lng: 100.4750,
        url: 'https://fb.watch/Kg49X19y4K/?fs=e',
        image: 'assets/Facebook3.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Sik',
        district: 'Sik jeniang',
        platform: 'TikTok',
        lat: 5.8167,
        lng: 100.7333,
        url: 'https://www.tt.site/t/ZSgdvurpg/',
        image: 'assets/TikTok2.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Gurun (Kuala Muda)',
        district: 'Gurun kuala muda jeniang',
        platform: 'TikTok',
        lat: 5.8178,
        lng: 100.4744,
        url: 'https://www.tt.site/t/ZSgdvurpg/',
        image: 'assets/TikTok2.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Kulim',
        district: 'Kulim hi-tech',
        platform: 'Instagram',
        lat: 5.3647,
        lng: 100.5617,
        url: 'https://www.instagram.com/reel/DfEFiRVPNA9/?cnvx=MXUxdnh3a3M2czJrbA==',
        image: 'assets/Instagram5.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Bandar Baharu (Serdang)',
        district: 'Bandar Baharu serdang',
        platform: 'Facebook',
        lat: 5.1500,
        lng: 100.6167,
        url: 'https://www.facebook.com/umkkedah?',
        image: 'assets/WartaKedahFacebook.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Kuala Muda (Sungai Petani)',
        district: 'Kuala Muda sungai petani merbok',
        platform: 'YouTube',
        lat: 5.6470,
        lng: 100.4877,
        url: 'https://www.youtube.com/@WartaKedah',
        image: 'assets/WartaKedahYouTube.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Yan',
        district: 'Yan guar chempedak jerai',
        platform: 'YouTube',
        lat: 5.7986,
        lng: 100.3711,
        url: 'https://www.youtube.com/@WartaKedah',
        image: 'assets/WartaKedahYouTube.jpg',
        isShort: false,
        hasVideo: false
    },
    {
        title: 'Langkawi',
        district: 'Langkawi kuah pantai cenang',
        platform: 'TikTok',
        lat: 6.3500,
        lng: 99.8000,
        url: 'https://www.tt.site/t/ZSgdvWYEX/',
        image: 'assets/TikTok1.jpg',
        isShort: false,
        hasVideo: false
    }
];

function escapeHtml(text = '') {
    const AMP = String.fromCharCode(38) + 'amp;';
    const LT = String.fromCharCode(38) + 'lt;';
    const GT = String.fromCharCode(38) + 'gt;';
    const QUOT = String.fromCharCode(38) + 'quot;';
    const APOS = String.fromCharCode(38) + '#39;';

    return String(text)
        .replace(/&/g, AMP)
        .replace(/</g, LT)
        .replace(/>/g, GT)
        .replace(/"/g, QUOT)
        .replace(/'/g, APOS);
}

function sanitizeUrl(url = '') {
    const trimmed = String(url || '').trim();
    if (!trimmed) return '#';
    if (trimmed.startsWith('https://placehold.co/')) return trimmed;
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            return parsed.href;
        }
    } catch (_) {
        // Abaikan URL tidak sah
    }
    return '#';
}

function formatPlatformLabel(platform = '') {
    const key = String(platform).toLowerCase().trim();
    const map = {
        facebook: 'Facebook',
        instagram: 'Instagram',
        tiktok: 'TikTok',
        youtube: 'YouTube',
        'youtube shorts': 'YouTube Shorts'
    };
    return map[key] || (platform ? String(platform) : 'Social');
}

function extractYouTubeId(url = '') {
    try {
        const parsed = new URL(String(url).trim());
        if (parsed.hostname.includes('youtu.be')) {
            return parsed.pathname.replace('/', '').split('/')[0] || '';
        }
        if (parsed.hostname.includes('youtube.com')) {
            if (parsed.searchParams.get('v')) return parsed.searchParams.get('v');
            const parts = parsed.pathname.split('/').filter(Boolean);
            const idx = parts.findIndex(p => p === 'shorts' || p === 'embed' || p === 'live');
            if (idx !== -1 && parts[idx + 1]) return parts[idx + 1];
        }
    } catch (_) {
        // Abaikan URL tidak sah
    }
    return '';
}

function getPlatformFallbackThumb(rawPlatform = '') {
    const map = {
        facebook: 'https://placehold.co/300x200/1877f2/ffffff?text=FB',
        instagram: 'https://placehold.co/300x200/e1306c/ffffff?text=IG',
        tiktok: 'https://placehold.co/300x200/0f172a/ffffff?text=TT',
        youtube: 'https://placehold.co/300x200/dc2626/ffffff?text=YT'
    };
    return map[rawPlatform] || 'https://placehold.co/300x200/334155/ffffff?text=WK';
}

function isYouTubeShortItem(item) {
    const title = String(item.snippet?.title || '').toLowerCase();
    const desc = String(item.snippet?.description || '').toLowerCase();
    return (
        title.includes('#shorts') ||
        desc.includes('#shorts') ||
        title.includes('/shorts/') ||
        desc.includes('/shorts/')
    );
}

function buildCardHtml(item) {
    const safeTitle = escapeHtml(item.title);
    const safeUrl = escapeHtml(sanitizeUrl(item.url));
    const safePlatform = escapeHtml(item.platform);
    const safeImage = escapeHtml(sanitizeUrl(item.image));
    const safeFallback = escapeHtml(sanitizeUrl(item.fallback || 'https://placehold.co/300x200/334155/ffffff?text=Warta+Kedah'));
    const safeName = escapeHtml(item.keywords);

    return `
        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="content-card" data-platform="${safePlatform}" data-title="${safeTitle}" data-name="${safeName}">
            <div class="img-container">
                <img src="${safeImage}" alt="${safeTitle}" onerror="this.src='${safeFallback}'">
                <div class="play-overlay"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="content-card-body"><p>${safeTitle}</p></div>
        </a>
    `;
}

function buildShortCardHtml(item) {
    const safeTitle = escapeHtml(item.title);
    const safeUrl = escapeHtml(sanitizeUrl(item.url));
    const safePlatform = escapeHtml(item.platform || 'YouTube Shorts');
    const safeImage = escapeHtml(sanitizeUrl(item.image));
    const safeFallback = escapeHtml(sanitizeUrl(item.fallback || 'https://placehold.co/270x480/0f172a/ffffff?text=Shorts'));
    const safeName = escapeHtml(`${item.keywords || ''} shorts`);
    const safeVideoId = escapeHtml(item.videoId || extractYouTubeId(item.url));

    return `
        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="content-card shorts-card" data-video-id="${safeVideoId}" data-platform="${safePlatform}" data-title="${safeTitle}" data-name="${safeName}">
            <div class="img-container">
                <img src="${safeImage}" alt="${safeTitle}" onerror="this.src='${safeFallback}'">
                <div class="play-overlay"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="content-card-body"><p>${safeTitle}</p></div>
        </a>
    `;
}

function buildViewMoreCardHtml({
    label = 'View more',
    sub = 'Open ↗',
    url = '#',
    logoSrc = '',
    logoFallback = 'https://placehold.co/100x100/dc2626/ffffff?text=WK',
    ariaLabel = 'View more'
}) {
    const safeUrl = escapeHtml(sanitizeUrl(url));
    const safeLabel = escapeHtml(label);
    const safeSub = escapeHtml(sub);
    const safeLogo = escapeHtml(sanitizeUrl(logoSrc || logoFallback));
    const safeFallback = escapeHtml(sanitizeUrl(logoFallback));
    const safeAria = escapeHtml(ariaLabel);

    const isYouTube = /youtube/i.test(`${url} ${label} ${sub} ${logoSrc}`);
    const fallbackIconHtml = isYouTube
        ? `<i class="fa-brands fa-youtube" style="color:#dc2626;font-size:22px;display:none;"></i>`
        : '';

    return `
        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="view-more-card" aria-label="${safeAria}">
            <div class="view-more-icon">
                <img
                    src="${safeLogo}"
                    alt="${safeLabel}"
                    onerror="this.style.display='none'; if(this.nextElementSibling){this.nextElementSibling.style.display='inline-flex';} else {this.src='${safeFallback}';}"
                >
                ${fallbackIconHtml}
            </div>
            <span class="vm-title">${safeLabel}</span>
            <span class="vm-sub">${safeSub}</span>
        </a>
    `;
}

function clearShortsPreviewIframes() {
    document.querySelectorAll('#shortsScroll iframe.short-preview-iframe').forEach(el => el.remove());
}

function attachShortsAutoPreview() {
    const shortsScroll = document.getElementById('shortsScroll');
    if (!shortsScroll) return;

    if (shortsPreviewObserver) {
        shortsPreviewObserver.disconnect();
        shortsPreviewObserver = null;
    }
    clearShortsPreviewIframes();

    if (!('IntersectionObserver' in window)) return;

    const cards = Array.from(shortsScroll.querySelectorAll('.shorts-card')).slice(0, 2);
    if (!cards.length) return;

    let activeCard = null;

    shortsPreviewObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const card = entry.target;
            const imgWrap = card.querySelector('.img-container');
            const videoId = card.getAttribute('data-video-id');
            if (!imgWrap || !videoId) return;

            if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
                if (activeCard && activeCard !== card) {
                    const oldIframe = activeCard.querySelector('iframe.short-preview-iframe');
                    if (oldIframe) oldIframe.remove();
                }
                activeCard = card;

                if (!imgWrap.querySelector('iframe.short-preview-iframe')) {
                    const iframe = document.createElement('iframe');
                    iframe.className = 'short-preview-iframe';
                    iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&mute=1&playsinline=1&controls=0&loop=1&playlist=${encodeURIComponent(videoId)}`;
                    iframe.title = card.getAttribute('data-title') || 'Short preview';
                    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
                    iframe.loading = 'lazy';
                    iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none;z-index:1;';
                    imgWrap.appendChild(iframe);
                }
            } else {
                const iframe = imgWrap.querySelector('iframe.short-preview-iframe');
                if (iframe) iframe.remove();
            }
        });
    }, { root: shortsScroll, threshold: [0.65] });

    cards.forEach(card => shortsPreviewObserver.observe(card));
}

function openSpotInModal(spot) {
    const fakeCard = document.createElement('a');
    fakeCard.href = sanitizeUrl(spot.url);
    fakeCard.setAttribute('data-platform', spot.platform || 'YouTube');
    fakeCard.setAttribute('data-video-id', extractYouTubeId(spot.url));
    if (spot.isShort) fakeCard.classList.add('shorts-card');

    const img = document.createElement('img');
    img.src = sanitizeUrl(spot.image);
    fakeCard.appendChild(img);

    const p = document.createElement('p');
    p.textContent = spot.title;
    fakeCard.appendChild(p);

    openVideoPopup(fakeCard);
}

function locateMeOnMap() {
    if (!navigator.geolocation) {
        alert('Pelayar ini tidak menyokong pengesanan lokasi.');
        return;
    }

    initKedahMap();
    if (btnMyLocation) btnMyLocation.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mengesan...';

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;

            if (userLocationMarker) {
                kedahMap.removeLayer(userLocationMarker);
            }

            userLocationMarker = L.circleMarker([lat, lng], {
                radius: 8,
                color: '#ffffff',
                weight: 2,
                fillColor: '#2563eb',
                fillOpacity: 1
            })
                .addTo(kedahMap)
                .bindPopup('<strong style="font-size:12px;">Lokasi anda di sini</strong>')
                .openPopup();

            kedahMap.setView([lat, lng], 12, { animate: true });
            if (btnMyLocation) btnMyLocation.innerHTML = '<i class="fa-solid fa-crosshairs"></i> Lokasi Saya';
        },
        () => {
            alert('Tidak dapat mengesan lokasi. Pastikan kebenaran lokasi (GPS) dibenarkan.');
            if (btnMyLocation) btnMyLocation.innerHTML = '<i class="fa-solid fa-crosshairs"></i> Lokasi Saya';
        },
        { enableHighAccuracy: true, timeout: 10000 }
    );
}

function initKedahMap() {
    const mapEl = document.getElementById('kedahExploreMap');
    if (!mapEl) return;

    if (typeof L === 'undefined') {
        mapEl.innerHTML = '<div style="padding:16px;font-size:12px;color:#64748b;">Peta sedang dimuatkan atau gagal dicapai.</div>';
        return;
    }

    if (!kedahMap) {
        kedahMap = L.map('kedahExploreMap').setView([6.1248, 100.3678], 9);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        }).addTo(kedahMap);
        kedahMarkersLayer = L.layerGroup().addTo(kedahMap);
    }

    renderKedahMarkers(searchInput.value);
    setTimeout(() => kedahMap.invalidateSize(), 150);
}

function renderKedahMarkers(query = '') {
    if (!kedahMap || !kedahMarkersLayer) return;
    kedahMarkersLayer.clearLayers();

    const q = String(query || '').toLowerCase().trim();
    const matched = q
        ? KEDAH_SPOTS.filter(spot =>
            `${spot.title} ${spot.district} ${spot.platform}`.toLowerCase().includes(q)
        )
        : KEDAH_SPOTS;

    const redPinIcon = L.divIcon({
        className: 'kedah-red-pin',
        html: '<div class="kedah-red-pin-shape"></div>',
        iconSize: [28, 36],
        iconAnchor: [14, 34],
        popupAnchor: [0, -32]
    });

    const bounds = [];

    matched.forEach((spot, idx) => {
        const marker = L.marker([spot.lat, spot.lng], { icon: redPinIcon });
        const btnId = `map-open-btn-${idx}`;
        const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${spot.lat},${spot.lng}`)}`;

        const urlLower = String(spot.url || '').toLowerCase();
        const isYouTubeVideo = urlLower.includes('youtu.be/') || urlLower.includes('youtube.com/watch');
        const hasVideo = Boolean(spot.hasVideo === true && isYouTubeVideo);

        const thumbHtml = hasVideo
            ? `<img src="${escapeHtml(sanitizeUrl(spot.image))}" alt="${escapeHtml(spot.title)}" onerror="this.style.display='none'">`
            : '';
        const videoBtnHtml = hasVideo
            ? `<button type="button" class="map-popup-btn" id="${btnId}"><i class="fa-solid fa-play"></i> Buka Video</button>`
            : '';

        const popupHtml = `
            <div class="map-popup-card">
                ${thumbHtml}
                <div class="map-popup-meta">
                    <div class="map-popup-title">${escapeHtml(spot.title)}</div>
                    <div class="map-popup-district">${escapeHtml(spot.district.split(' ')[0])}</div>
                    <div class="map-popup-actions">
                        ${videoBtnHtml}
                        <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="map-dir-btn">
                            <i class="fa-solid fa-diamond-turn-right"></i> Pergi ke Sini
                        </a>
                    </div>
                </div>
            </div>
        `;

        marker.bindPopup(popupHtml, { maxWidth: 300 });
        if (hasVideo) {
            marker.on('popupopen', () => {
                const btn = document.getElementById(btnId);
                if (btn) {
                    btn.onclick = (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        kedahMap.closePopup();
                        openSpotInModal(spot);
                    };
                }
            });
        }

        marker.addTo(kedahMarkersLayer);
        bounds.push([spot.lat, spot.lng]);
    });

    if (bounds.length === 1) {
        kedahMap.setView(bounds[0], 12, { animate: true });
    } else if (bounds.length > 1 && q) {
        kedahMap.fitBounds(bounds, { padding: [30, 30], maxZoom: 12 });
    } else if (!q) {
        kedahMap.setView([6.1248, 100.3678], 9);
    }
}

function rebuildCatalogFromHome() {
    const homeCards = contentSections
        ? Array.from(contentSections.querySelectorAll('.content-card'))
        : [];

    const domItems = homeCards.map(card => ({
        platform: card.getAttribute('data-platform') || 'Video',
        title: card.querySelector('p')?.textContent?.trim() || 'Video Warta Kedah',
        url: card.getAttribute('href') || '#',
        image: card.querySelector('img')?.getAttribute('src') || '',
        fallback: 'https://placehold.co/300x200/334155/ffffff?text=Warta+Kedah',
        keywords: card.getAttribute('data-name') || ''
    }));

    const seenUrls = new Set(domItems.map(i => i.url));
    const extraSupabaseItems = supabaseCatalogItems.filter(i => !seenUrls.has(i.url));

    catalogItems = [...domItems, ...extraSupabaseItems];
    renderExploreResults();
}

function renderExploreResults() {
    const filter = searchInput.value.toLowerCase().trim();

    if (!filter) {
        exploreHint.style.display = 'none';
        exploreResults.innerHTML = '';
        noResult.style.display = 'none';
        renderKedahMarkers('');
        return;
    }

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

    renderKedahMarkers(filter);
}

function switchTab(tab) {
    if (tab === 'explore') {
        homeView.style.display = 'none';
        exploreView.style.display = 'block';
        navHome.classList.remove('active');
        navExplore.classList.add('active');
        clearShortsPreviewIframes();
        renderExploreResults();
        initKedahMap();
        setTimeout(() => searchInput.focus(), 50);
    } else {
        exploreView.style.display = 'none';
        homeView.style.display = 'block';
        navExplore.classList.remove('active');
        navHome.classList.add('active');
        attachShortsAutoPreview();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openVideoPopup(card) {
    const url = card.getAttribute('href');
    const title = card.querySelector('p')?.textContent?.trim() || 'Video Warta Kedah';
    const platform = card.getAttribute('data-platform') || 'Video';
    const thumbSrc = card.querySelector('img')?.getAttribute('src') || '';
    const isShort = card.classList.contains('shorts-card');
    const videoId = card.getAttribute('data-video-id') || extractYouTubeId(url);

    clearShortsPreviewIframes();

    modalPlatformBadge.textContent = platform;
    modalVideoTitle.textContent = title;
    modalExternalLink.href = sanitizeUrl(url);
    modalExternalLink.innerHTML = `<span>Tonton di ${escapeHtml(platform)}</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>`;

    if (isShort && videoId && modalEmbedWrap) {
        const embedSrc = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&playsinline=1`;
        modalEmbedWrap.innerHTML = `
            <iframe
                src="${embedSrc}"
                title="${escapeHtml(title)}"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowfullscreen
            ></iframe>
        `;
        modalEmbedWrap.style.display = 'block';
        if (modalPreviewBanner) modalPreviewBanner.style.display = 'none';
    } else {
        if (modalEmbedWrap) {
            modalEmbedWrap.innerHTML = '';
            modalEmbedWrap.style.display = 'none';
        }
        if (modalPreviewBanner) {
            modalPreviewBanner.style.display = '';
            if (thumbSrc && sanitizeUrl(thumbSrc) !== '#') {
                modalPreviewBanner.style.backgroundImage = `url('${encodeURI(thumbSrc).replace(/'/g, '%27')}')`;
            } else {
                modalPreviewBanner.style.backgroundImage = 'none';
            }
        }
    }

    videoModal.classList.add('open');
}

function closePopup() {
    videoModal.classList.remove('open');
    if (modalEmbedWrap) {
        modalEmbedWrap.innerHTML = '';
        modalEmbedWrap.style.display = 'none';
    }
    if (modalPreviewBanner) {
        modalPreviewBanner.style.display = '';
    }
    if (homeView && homeView.style.display !== 'none') {
        attachShortsAutoPreview();
    }
}

navHome.addEventListener('click', () => switchTab('home'));
navExplore.addEventListener('click', () => switchTab('explore'));
searchInput.addEventListener('input', renderExploreResults);

if (btnMyLocation) {
    btnMyLocation.addEventListener('click', locateMeOnMap);
}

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
    const loadingEl = appendChatMsg('...', 'bot');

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

function applySupabaseToSections(targetPlatform = null) {
    const sbSection = document.getElementById('supabaseSection');
    const sbScroll = document.getElementById('supabaseScroll');
    if (sbSection) sbSection.style.display = 'none';
    if (sbScroll) sbScroll.innerHTML = '';
    void targetPlatform;
}

async function loadSupabasePosts() {
    const sbSection = document.getElementById('supabaseSection');
    const sbScroll = document.getElementById('supabaseScroll');
    if (sbSection) sbSection.style.display = 'none';
    if (sbScroll) sbScroll.innerHTML = '';

    const cleanUrl = (SUPABASE_URL || '').trim().replace(/\/+$/, '');
    const cleanKey = (SUPABASE_PUBLISHABLE_KEY || '').trim();

    const hasConfig =
        Boolean(cleanUrl && cleanUrl.startsWith('https://')) &&
        Boolean(cleanKey);

    if (!hasConfig) {
        rebuildCatalogFromHome();
        return;
    }

    const endpoint =
        `${cleanUrl}/rest/v1/social_posts` +
        `?is_published=eq.true` +
        `&order=published_at.desc` +
        `&select=id,platform,title,summary,url,thumbnail_url,published_at`;

    const headers = {
        apikey: cleanKey,
        Accept: 'application/json',
        'Accept-Profile': 'public'
    };

    if (!cleanKey.startsWith('sb_publishable_') && !cleanKey.startsWith('sb_secret_')) {
        headers.Authorization = `Bearer ${cleanKey}`;
    }

    try {
        const res = await fetch(endpoint, { method: 'GET', headers });
        if (!res.ok) {
            const errBody = await res.text().catch(() => '');
            throw new Error(`Supabase HTTP ${res.status}${errBody ? `: ${errBody}` : ''}`);
        }

        const rows = await res.json();
        if (!Array.isArray(rows) || rows.length === 0) {
            rebuildCatalogFromHome();
            return;
        }

        supabaseGroupedItems = {
            facebook: [],
            youtube: [],
            tiktok: [],
            instagram: []
        };

        supabaseCatalogItems = rows.map(row => {
            const rawPlatform = String(row.platform || '').toLowerCase().trim();
            const platformLabel = formatPlatformLabel(rawPlatform);
            const title = row.title || 'Hantaran Warta Kedah';
            const summary = row.summary || '';
            const safeUrl = sanitizeUrl(row.url);

            const ytId = rawPlatform === 'youtube' ? extractYouTubeId(safeUrl) : '';
            const autoYtThumb = ytId ? `https://img.youtube.com/vi/${ytId}/mqdefault.jpg` : '';
            const fallbackThumb = getPlatformFallbackThumb(rawPlatform);

            const thumb = (row.thumbnail_url && sanitizeUrl(row.thumbnail_url) !== '#')
                ? row.thumbnail_url
                : (autoYtThumb || fallbackThumb);

            const item = {
                platform: platformLabel,
                title,
                url: safeUrl,
                image: thumb,
                fallback: fallbackThumb,
                keywords: `${title.toLowerCase()} ${summary.toLowerCase()} ${rawPlatform} warta kedah`
            };

            if (supabaseGroupedItems[rawPlatform]) {
                supabaseGroupedItems[rawPlatform].push(item);
            }

            return item;
        });

        rebuildCatalogFromHome();
    } catch (err) {
        console.warn('Ralat tarik data Supabase:', err);
        rebuildCatalogFromHome();
    }
}

async function fetchAllYouTubePlaylistItems(playlistId) {
    let allItems = [];
    let pageToken = '';

    do {
        const tokenParam = pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '';
        const url = `/api/youtube?playlistId=${encodeURIComponent(playlistId)}&maxResults=50${tokenParam}`;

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
    const shortsScroll = document.getElementById('shortsScroll');
    const shortsSection = document.getElementById('shortsSection');
    if (!ytScroll) return;

    const ytViewMoreHtml = buildViewMoreCardHtml({
        label: 'View more',
        sub: 'on YouTube ↗',
        url: 'https://www.youtube.com/@WartaKedah',
        logoSrc: 'assets/WartaKedahYouTube.jpg',
        logoFallback: 'https://placehold.co/100x100/dc2626/ffffff?text=YT',
        ariaLabel: 'View more videos on YouTube'
    });

    try {
        const items = await fetchAllYouTubePlaylistItems(YT_UPLOADS_PLAYLIST_ID);
        if (!items.length) {
            rebuildCatalogFromHome();
            return;
        }

        const normalCards = [];
        const shortCards = [];

        items.forEach(item => {
            const videoId = item.snippet?.resourceId?.videoId || '';
            const title = item.snippet?.title || '';
            if (!videoId || title === 'Private video' || title === 'Deleted video') return;

            const safeTitle = title || 'Video YouTube Warta Kedah';
            const thumbUrl = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
            const isShort = isYouTubeShortItem(item);

            const payload = {
                videoId,
                platform: isShort ? 'YouTube Shorts' : 'YouTube',
                title: safeTitle,
                url: isShort
                    ? `https://www.youtube.com/shorts/${videoId}`
                    : `https://www.youtube.com/watch?v=${videoId}`,
                image: thumbUrl,
                fallback: isShort
                    ? 'https://placehold.co/270x480/0f172a/ffffff?text=Shorts'
                    : 'https://placehold.co/300x200/dc2626/ffffff?text=YouTube',
                keywords: `${safeTitle.toLowerCase()} youtube ${isShort ? 'shorts ' : ''}video warta kedah`
            };

            if (isShort) {
                shortCards.push(buildShortCardHtml(payload));
            } else {
                normalCards.push(buildCardHtml(payload));
            }
        });

        if (normalCards.length) {
            ytScroll.innerHTML = normalCards.join('') + ytViewMoreHtml;
        }

        if (shortsScroll) {
            let finalShortCards = shortCards;

            if (!finalShortCards.length && items.length) {
                finalShortCards = items
                    .filter(item => {
                        const videoId = item.snippet?.resourceId?.videoId || '';
                        const title = item.snippet?.title || '';
                        return videoId && title !== 'Private video' && title !== 'Deleted video';
                    })
                    .slice(0, 4)
                    .map(item => {
                        const videoId = item.snippet.resourceId.videoId;
                        const safeTitle = item.snippet.title || 'Short Warta Kedah';
                        return buildShortCardHtml({
                            videoId,
                            platform: 'YouTube Shorts',
                            title: safeTitle,
                            url: `https://www.youtube.com/shorts/${videoId}`,
                            image: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
                            fallback: 'https://placehold.co/270x480/0f172a/ffffff?text=Shorts',
                            keywords: `${safeTitle.toLowerCase()} shorts youtube video warta kedah`
                        });
                    });
            }

            const shortsViewMoreHtml = buildViewMoreCardHtml({
                label: 'View more',
                sub: 'Shorts ↗',
                url: 'https://www.youtube.com/@WartaKedah/shorts',
                logoSrc: 'assets/WartaKedahYouTube.jpg',
                logoFallback: 'https://placehold.co/100x100/dc2626/ffffff?text=YT',
                ariaLabel: 'View more Shorts on YouTube'
            });

            shortsScroll.innerHTML = finalShortCards.length
                ? finalShortCards.join('') + shortsViewMoreHtml
                : '';

            if (shortsSection) {
                shortsSection.style.display = finalShortCards.length ? '' : 'none';
            }
            attachShortsAutoPreview();
        }

        rebuildCatalogFromHome();
    } catch (err) {
        console.error('Ralat YouTube Data API:', err);
        rebuildCatalogFromHome();
    }
}

rebuildCatalogFromHome();
loadSupabasePosts();
loadYouTubeAuto();
