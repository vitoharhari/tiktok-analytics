(() => {
  "use strict";

  const STORAGE_KEYS = {
    THEME: "tt_gh_theme",
    OVERRIDES: "tt_gh_manual_overrides",
    GH_CONFIG: "tt_gh_server_config",
    TIKTOK_KEYS: "tt_gh_tiktok_credentials",
    SYNC_SECONDS: "tt_gh_sync_seconds",
  };

  const DEFAULT_DEMO_DATA = {
    profile: {
      name: "Om Pung Store",
      handle: "@om.pung.store",
      bio: "TikTok Creator & Affiliate Store",
      avatar: "assets/avatar.svg",
      connected: true,
      dailyTarget: 30,
      consistencyDailyTarget: 3,
    },
    kpi: {
      todayUploads: 21,
      totalViews: 931300,
      totalVideoCount: 993,
      avgEr: 0.42,
      bestProduct: { name: "case", qty: 100 },
      gmvToday: 400000,
    },
    sync: {
      lastSync: "2026-11-27T10:40:10.000Z",
      intervalMinutes: 60,
      provider: "GitHub Actions Cloud",
    },
    consistency7d: [
      { date: "2026-11-21", label: "11/21", count: 18 },
      { date: "2026-11-22", label: "11/22", count: 18 },
      { date: "2026-11-23", label: "11/23", count: 18 },
      { date: "2026-11-24", label: "11/24", count: 18 },
      { date: "2026-11-25", label: "11/25", count: 19 },
      { date: "2026-11-26", label: "11/26", count: 19 },
      { date: "2026-11-27", label: "11/27", count: 21 },
    ],
    summary30dCount: 926,
    videos: [
      {
        id: "7434567890123456001",
        title: "Video tanpa judul",
        thumbnail: "assets/thumb-case-1.svg",
        createdAt: "2026-11-07 08:45:00",
        views: 102600,
        likes: 294,
        comments: 30,
        shares: 43,
        er: 0.36,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456002",
        title: "Video tanpa judul",
        thumbnail: "",
        createdAt: "2026-11-04 20:34:37",
        views: 53400,
        likes: 181,
        comments: 8,
        shares: 20,
        er: 0.39,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456003",
        title: "Video tanpa judul",
        thumbnail: "",
        createdAt: "2026-10-30 07:15:00",
        views: 46500,
        likes: 415,
        comments: 7,
        shares: 39,
        er: 0.99,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456004",
        title: "Casing buat Tablet smua tipe",
        thumbnail: "",
        createdAt: "2026-11-01 22:31:08",
        views: 39800,
        likes: 109,
        comments: 14,
        shares: 21,
        er: 0.36,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456005",
        title: "Casing Stand Lipat",
        thumbnail: "assets/thumb-case-5.svg",
        createdAt: "2026-11-23 22:37:34",
        views: 30300,
        likes: 100,
        comments: 0,
        shares: 14,
        er: 0.38,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456006",
        title: "Softcase MagSafe Matte Anti Kuning",
        thumbnail: "assets/thumb-case-1.svg",
        createdAt: "2026-11-27 09:12:00",
        views: 24800,
        likes: 162,
        comments: 19,
        shares: 27,
        er: 0.84,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456007",
        title: "Case Kamera Slide Protector All Type",
        thumbnail: "",
        createdAt: "2026-11-26 19:40:12",
        views: 21400,
        likes: 95,
        comments: 11,
        shares: 16,
        er: 0.57,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456008",
        title: "Tempered Glass Privacy 9H Anti Gores",
        thumbnail: "",
        createdAt: "2026-11-25 14:22:05",
        views: 18200,
        likes: 88,
        comments: 6,
        shares: 12,
        er: 0.58,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456009",
        title: "Holder HP Lipat Meja Aluminium Kokoh",
        thumbnail: "assets/thumb-case-5.svg",
        createdAt: "2026-11-22 11:05:44",
        views: 14900,
        likes: 74,
        comments: 5,
        shares: 9,
        er: 0.59,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456010",
        title: "Case Kulit Elegan iPhone & Android",
        thumbnail: "",
        createdAt: "2026-11-18 16:30:19",
        views: 11600,
        likes: 51,
        comments: 4,
        shares: 8,
        er: 0.54,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456011",
        title: "Paket Hemat Case + Tempered Glass",
        thumbnail: "",
        createdAt: "2026-11-12 20:10:00",
        views: 9400,
        likes: 43,
        comments: 3,
        shares: 6,
        er: 0.55,
        url: "https://www.tiktok.com/@om.pung.store",
      },
      {
        id: "7434567890123456012",
        title: "Review Case Shockproof Jatuh Tetap Aman",
        thumbnail: "",
        createdAt: "2026-10-15 13:15:30",
        views: 27500,
        likes: 134,
        comments: 12,
        shares: 18,
        er: 0.60,
        url: "https://www.tiktok.com/@om.pung.store",
      },
    ],
  };

  const state = {
    data: structuredClone(DEFAULT_DEMO_DATA),
    period: "30d",
    sortBy: "views_desc",
    visibleCount: 5,
    demoMode: false,
    syncSecondsLeft: 59 * 60,
    dateFilter: {
      day: "2026-11-27",
      weekStart: "2026-11-21",
      weekEnd: "2026-11-27",
      month: "2026-11",
    },
  };

  // --- DOM HELPERS ---
  const $ = (id) => document.getElementById(id);

  function showToast(message) {
    const container = $("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  function formatCompactNumber(num) {
    const n = Number(num) || 0;
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
    return n.toLocaleString("id-ID");
  }

  function formatRupiah(amount) {
    const n = Number(amount) || 0;
    return `Rp ${n.toLocaleString("id-ID")}`;
  }

  function formatDisplayDate(isoDate) {
    const [y, m, d] = isoDate.split("-");
    return `${d}/${m}/${y}`;
  }

  function getReferenceToday() {
    // Anchor 30d window to the latest video date or current date if newer
    const dates = state.data.videos
      .map((v) => v.createdAt.slice(0, 10))
      .sort();
    const latestVideoDate = dates[dates.length - 1] || "2026-11-27";
    return latestVideoDate;
  }

  function parseDateOnly(str) {
    const [y, m, d] = str.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function formatDateISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  // --- STORAGE ---
  function loadOverrides() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.OVERRIDES) || "{}");
    } catch {
      return {};
    }
  }

  function saveOverrides(patch) {
    const current = loadOverrides();
    localStorage.setItem(STORAGE_KEYS.OVERRIDES, JSON.stringify({ ...current, ...patch }));
  }

  function loadGithubConfig() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.GH_CONFIG) || "{}");
    } catch {
      return {};
    }
  }

  function saveGithubConfig(cfg) {
    localStorage.setItem(STORAGE_KEYS.GH_CONFIG, JSON.stringify(cfg));
  }

  function loadTikTokCredentials() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.TIKTOK_KEYS) || "{}");
    } catch {
      return {};
    }
  }

  function saveTikTokCredentials(creds) {
    localStorage.setItem(STORAGE_KEYS.TIKTOK_KEYS, JSON.stringify(creds));
  }

  function clearTikTokCredentials() {
    localStorage.removeItem(STORAGE_KEYS.TIKTOK_KEYS);
  }

  function isTikTokActivated(creds = loadTikTokCredentials()) {
    return Boolean(creds.clientKey && creds.clientSecret && creds.accessToken);
  }

  function applyOverrides(data) {
    const ov = loadOverrides();
    if (ov.profile) {
      data.profile = { ...data.profile, ...ov.profile };
    }
    if (ov.bestProduct) {
      data.kpi.bestProduct = { ...data.kpi.bestProduct, ...ov.bestProduct };
    }
    if (typeof ov.gmvToday === "number") {
      data.kpi.gmvToday = ov.gmvToday;
    }
    return data;
  }

  // --- DATA LOADING ---
  async function loadAnalyticsData(bustCache = false) {
    const url = bustCache ? `data/analytics.json?t=${Date.now()}` : "data/analytics.json";
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      state.data = applyOverrides(json);
      state.demoMode = false;
    } catch {
      // Fallback to built-in demo data when opened via file:// or offline
      state.data = applyOverrides(structuredClone(DEFAULT_DEMO_DATA));
    }

    const refToday = getReferenceToday();
    state.dateFilter.day = refToday;
    const endD = parseDateOnly(refToday);
    const startD = new Date(endD);
    startD.setDate(startD.getDate() - 6);
    state.dateFilter.weekStart = formatDateISO(startD);
    state.dateFilter.weekEnd = refToday;
    state.dateFilter.month = refToday.slice(0, 7);

    syncInputsWithState();
    renderAll();
  }

  function syncInputsWithState() {
    $("inputDay").value = state.dateFilter.day;
    $("inputWeekStart").value = state.dateFilter.weekStart;
    $("inputWeekEnd").value = state.dateFilter.weekEnd;
    $("inputMonth").value = state.dateFilter.month;
  }

  // --- FILTERING & SORTING ---
  function getFilteredVideos() {
    const videos = [...(state.data.videos || [])];
    const refTodayStr = getReferenceToday();
    const refToday = parseDateOnly(refTodayStr);
    const start30d = new Date(refToday);
    start30d.setDate(start30d.getDate() - 30);
    const start30dStr = formatDateISO(start30d);

    let filtered = videos;
    let bannerHtml = "";
    let rangeText = "";

    if (state.period === "30d") {
      filtered = videos.filter((v) => {
        const d = v.createdAt.slice(0, 10);
        return d >= start30dStr && d <= refTodayStr;
      });
      bannerHtml = "Menampilkan <strong>seluruh video</strong> yang diunggah dalam kurun waktu 30 hari terakhir.";
      rangeText = `(${formatDisplayDate(start30dStr)} s/d ${formatDisplayDate(refTodayStr)})`;
    } else if (state.period === "day") {
      const target = state.dateFilter.day || refTodayStr;
      filtered = videos.filter((v) => v.createdAt.slice(0, 10) === target);
      bannerHtml = `Menampilkan video yang diunggah pada tanggal <strong>${formatDisplayDate(target)}</strong>.`;
      rangeText = `(${formatDisplayDate(target)})`;
    } else if (state.period === "week") {
      const s = state.dateFilter.weekStart;
      const e = state.dateFilter.weekEnd;
      filtered = videos.filter((v) => {
        const d = v.createdAt.slice(0, 10);
        return (!s || d >= s) && (!e || d <= e);
      });
      bannerHtml = "Menampilkan video berdasarkan <strong>rentang minggu</strong> yang dipilih.";
      rangeText = `(${formatDisplayDate(s)} s/d ${formatDisplayDate(e)})`;
    } else if (state.period === "month") {
      const m = state.dateFilter.month;
      filtered = videos.filter((v) => v.createdAt.slice(0, 7) === m);
      bannerHtml = `Menampilkan seluruh video pada bulan <strong>${m}</strong>.`;
      rangeText = `(Bulan ${m})`;
    } else {
      bannerHtml = "Menampilkan <strong>seluruh video</strong> dari semua waktu yang tersimpan di server.";
      rangeText = "(Semua Waktu)";
    }

    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case "er_desc":
          return b.er - a.er;
        case "date_desc":
          return b.createdAt.localeCompare(a.createdAt);
        case "likes_desc":
          return b.likes - a.likes;
        case "comments_desc":
          return b.comments - a.comments;
        case "shares_desc":
          return b.shares - a.shares;
        case "views_desc":
        default:
          return b.views - a.views;
      }
    });

    return { filtered, bannerHtml, rangeText };
  }

  function getViralBadge(views) {
    if (views >= 100000) {
      return { cls: "badge-mega-viral", label: "&#128293; Mega Viral" };
    }
    if (views >= 20000) {
      return { cls: "badge-viral-up", label: "&#128640; Viral (Naik)" };
    }
    return { cls: "badge-normal", label: "&#128200; Aktif" };
  }

  // --- RENDERING ---
  function renderProfileAndKpis() {
    const { profile, kpi, sync } = state.data;
    $("pillAccountName").textContent = profile.name;
    $("profileName").textContent = profile.name;
    $("profileHandle").textContent = profile.handle;
    $("profileBio").textContent = profile.bio;
    $("profileAvatar").src = profile.avatar || "assets/avatar.svg";

    $("kpiTodayUploads").textContent = kpi.todayUploads;
    $("kpiTargetLabel").textContent = `Target: ${profile.dailyTarget} Video`;
    $("kpiTargetProgress").textContent = `${kpi.todayUploads}/${profile.dailyTarget} Video`;

    $("kpiTotalViews").textContent = formatCompactNumber(kpi.totalViews);
    $("kpiVideoSummary").textContent = `${kpi.totalVideoCount} Video (Avg ER ${Number(kpi.avgEr).toFixed(2)}%)`;

    $("kpiBestProduct").textContent = kpi.bestProduct.name;
    $("kpiBestProductQty").innerHTML = `
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>
      ${kpi.bestProduct.qty} Pcs Terjual
    `;

    $("kpiGmvValue").textContent = formatRupiah(kpi.gmvToday);

    $("accessAccountStatus").innerHTML = `<span class="dot dot-green"></span> Terhubung (${escapeHtml(profile.name)})`;
    $("lastSyncTimestamp").textContent = sync.lastSync;

    const creds = loadTikTokCredentials();
    const apiEl = $("accessApiKeyStatus");
    if (isTikTokActivated(creds)) {
      apiEl.className = "access-row-val text-emerald";
      apiEl.innerHTML = `<span class="dot dot-green"></span> Teraktivasi (Key, Secret &amp; Token)`;
    } else if (creds.clientKey || creds.clientSecret || creds.accessToken) {
      apiEl.className = "access-row-val text-amber";
      apiEl.innerHTML = `<span class="dot dot-amber"></span> Sebagian Terisi (Lengkapi di Aktivasi API)`;
    } else {
      apiEl.className = "access-row-val text-amber";
      apiEl.innerHTML = `<span class="dot dot-amber"></span> Menunggu Aktivasi Key &amp; Token`;
    }

    const gh = loadGithubConfig();
    if (gh.owner && gh.repo) {
      $("accessAutoSyncStatus").innerHTML = `<span class="dot dot-green-dim"></span> Aktif Tiap 1 Jam (${escapeHtml(gh.owner)}/${escapeHtml(gh.repo)})`;
    } else {
      $("accessAutoSyncStatus").innerHTML = `<span class="dot dot-green-dim"></span> Aktif Tiap 1 Jam (Otomatis ke GitHub)`;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function renderVideos() {
    const { filtered, bannerHtml, rangeText } = getFilteredVideos();
    $("filterBannerText").innerHTML = bannerHtml;
    $("filterDateRange").textContent = rangeText;

    // Show summary30dCount when in 30d demo/snapshot mode, otherwise actual count
    const displayCount =
      state.period === "30d" && state.data.summary30dCount && filtered.length <= state.data.videos.length
        ? state.data.summary30dCount
        : filtered.length;
    $("filteredCountBadge").textContent = `${displayCount} Video`;

    const listEl = $("videoList");
    listEl.innerHTML = "";

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state">Tidak ada video ditemukan pada periode yang dipilih.</div>`;
      $("btnLoadMore").classList.add("hidden");
      return;
    }

    const slice = filtered.slice(0, state.visibleCount);
    slice.forEach((video, idx) => {
      const rank = idx + 1;
      const rankCls = rank === 1 ? "rank-1" : rank === 2 ? "rank-2" : rank === 3 ? "rank-3" : "rank-default";
      const viral = getViralBadge(video.views);

      const thumbHtml = video.thumbnail
        ? `<img src="${escapeHtml(video.thumbnail)}" alt="${escapeHtml(video.title)}" loading="lazy" />`
        : `<div class="video-thumb-placeholder" aria-label="Video TikTok">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="#ff2d6c">
               <polygon points="6 3 20 12 6 21 6 3"></polygon>
             </svg>
           </div>`;

      const item = document.createElement("article");
      item.className = "video-item";
      item.innerHTML = `
        <div class="rank-badge ${rankCls}">${rank}</div>
        <div class="video-thumb">${thumbHtml}</div>
        <div class="video-content">
          <div class="video-meta-top">
            <span class="badge-viral ${viral.cls}">${viral.label}</span>
            <span class="badge-er">&#9889; ER ${Number(video.er).toFixed(2)}%</span>
            <span class="video-date">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              ${escapeHtml(video.createdAt)}
            </span>
          </div>
          <div class="video-title" title="${escapeHtml(video.title)}">${escapeHtml(video.title)}</div>
          <div class="video-stats-row">
            <span class="stat-cell views">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              ${formatCompactNumber(video.views)}
            </span>
            <span class="stat-cell likes">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
              </svg>
              ${video.likes.toLocaleString("id-ID")}
            </span>
            <span class="stat-cell comments">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              ${video.comments.toLocaleString("id-ID")}
            </span>
            <span class="stat-cell shares">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
              </svg>
              ${video.shares.toLocaleString("id-ID")}
            </span>
            <span class="stat-cell er">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
              ER ${Number(video.er).toFixed(2)}%
            </span>
          </div>
        </div>
        <a class="btn-ext-link" href="${escapeHtml(video.url)}" target="_blank" rel="noopener noreferrer" title="Buka Video di TikTok">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>
      `;
      listEl.appendChild(item);
    });

    const loadMoreBtn = $("btnLoadMore");
    if (filtered.length > state.visibleCount) {
      loadMoreBtn.classList.remove("hidden");
      loadMoreBtn.textContent = `Tampilkan Video Lainnya (${filtered.length - state.visibleCount} lagi)`;
    } else {
      loadMoreBtn.classList.add("hidden");
    }
  }

  function renderConsistency() {
    const target = state.data.profile.consistencyDailyTarget || 3;
    $("consistencyTargetHint").textContent = `Target: ${target} video / hari`;

    const grid = $("consistencyGrid");
    grid.innerHTML = "";
    (state.data.consistency7d || []).forEach((day) => {
      const active = day.count >= target;
      const tile = document.createElement("div");
      tile.className = "day-tile";
      tile.innerHTML = `
        <span class="day-date">${escapeHtml(day.label)}</span>
        <div class="day-count-box ${active ? "" : "below-target"}">${day.count}</div>
        <span class="day-status">${active ? "Aktif" : "Kurang"}</span>
      `;
      grid.appendChild(tile);
    });
  }

  function renderAll() {
    renderProfileAndKpis();
    renderVideos();
    renderConsistency();
  }

  // --- THEME ---
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    $("iconSun").classList.toggle("hidden", theme === "light");
    $("iconMoon").classList.toggle("hidden", theme === "dark");
  }

  // --- GITHUB SERVER SYNC ---
  async function triggerSync(isResetTrigger = false) {
    const syncBtn = $("btnSyncNow");
    syncBtn.classList.add("is-syncing");
    const gh = loadGithubConfig();

    try {
      if (gh.owner && gh.repo && gh.token) {
        const endpoint = `https://api.github.com/repos/${encodeURIComponent(gh.owner)}/${encodeURIComponent(gh.repo)}/actions/workflows/sync-tiktok.yml/dispatches`;
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            Accept: "application/vnd.github+json",
            Authorization: `Bearer ${gh.token}`,
            "X-GitHub-Api-Version": "2022-11-28",
          },
          body: JSON.stringify({ ref: gh.branch || "main" }),
        });

        if (!res.ok) {
          throw new Error(`GitHub API ${res.status}`);
        }
        showToast("Trigger dikirim ke server GitHub Actions! Memuat data terbaru...");
        await new Promise((r) => setTimeout(r, 2500));
        await loadAnalyticsData(true);
      } else {
        await loadAnalyticsData(true);
        state.data.sync.lastSync = new Date().toISOString();
        renderProfileAndKpis();
        showToast(
          isResetTrigger
            ? "Trigger Auto-Sync 1 jam direset & data diperbarui."
            : "Data disinkronkan dari server GitHub!"
        );
      }
      state.syncSecondsLeft = 60 * 60;
      updateCountdownDisplay();
    } catch (err) {
      showToast(`Sinkronisasi gagal (${err.message}). Pastikan konfigurasi repo & PAT benar.`);
    } finally {
      syncBtn.classList.remove("is-syncing");
    }
  }

  function updateCountdownDisplay() {
    const mins = Math.max(1, Math.ceil(state.syncSecondsLeft / 60));
    $("autoSyncCountdown").textContent = `${mins}m`;
  }

  function startAutoSyncTimer() {
    setInterval(() => {
      state.syncSecondsLeft -= 1;
      if (state.syncSecondsLeft <= 0) {
        state.syncSecondsLeft = 60 * 60;
        triggerSync(false);
      }
      if (state.syncSecondsLeft % 60 === 0 || state.syncSecondsLeft <= 60) {
        updateCountdownDisplay();
      }
    }, 1000);
  }

  // --- MODALS ---
  function openModal(id) {
    $(id).classList.remove("hidden");
  }

  function closeModal(id) {
    $(id).classList.add("hidden");
  }

  function bindEvents() {
    $("btnThemeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    $("btnSyncNow").addEventListener("click", () => triggerSync(false));
    $("btnResetTrigger").addEventListener("click", () => triggerSync(true));

    $("btnRefreshProfile").addEventListener("click", () => {
      triggerSync(false);
    });

    $("btnDemoData").addEventListener("click", () => {
      state.demoMode = !state.demoMode;
      $("btnDemoData").classList.toggle("active", state.demoMode);
      if (state.demoMode) {
        localStorage.removeItem(STORAGE_KEYS.OVERRIDES);
        state.data = structuredClone(DEFAULT_DEMO_DATA);
        state.visibleCount = 12;
        renderAll();
        showToast("Demo Data dimuat penuh.");
      } else {
        state.visibleCount = 5;
        loadAnalyticsData(true);
        showToast("Kembali ke data server GitHub.");
      }
    });

    // Period filter tabs
    document.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.period = btn.dataset.period;
        state.visibleCount = 10;

        const bar = $("subfilterBar");
        $("subfilterDay").classList.add("hidden");
        $("subfilterWeek").classList.add("hidden");
        $("subfilterMonth").classList.add("hidden");

        if (state.period === "day") {
          bar.classList.remove("hidden");
          $("subfilterDay").classList.remove("hidden");
        } else if (state.period === "week") {
          bar.classList.remove("hidden");
          $("subfilterWeek").classList.remove("hidden");
        } else if (state.period === "month") {
          bar.classList.remove("hidden");
          $("subfilterMonth").classList.remove("hidden");
        } else {
          bar.classList.add("hidden");
          state.visibleCount = 5;
        }

        renderVideos();
      });
    });

    $("inputDay").addEventListener("change", (e) => {
      state.dateFilter.day = e.target.value;
      renderVideos();
    });
    $("inputWeekStart").addEventListener("change", (e) => {
      state.dateFilter.weekStart = e.target.value;
      renderVideos();
    });
    $("inputWeekEnd").addEventListener("change", (e) => {
      state.dateFilter.weekEnd = e.target.value;
      renderVideos();
    });
    $("inputMonth").addEventListener("change", (e) => {
      state.dateFilter.month = e.target.value;
      renderVideos();
    });

    $("sortSelect").addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderVideos();
    });

    $("btnLoadMore").addEventListener("click", () => {
      state.visibleCount += 10;
      renderVideos();
    });

    // Modal: Edit Product
    $("btnEditProduct").addEventListener("click", () => {
      $("inputProductName").value = state.data.kpi.bestProduct.name;
      $("inputProductQty").value = state.data.kpi.bestProduct.qty;
      openModal("modalProduct");
    });

    $("formProduct").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("inputProductName").value.trim() || "case";
      const qty = Math.max(0, Number($("inputProductQty").value) || 0);
      state.data.kpi.bestProduct = { name, qty };
      saveOverrides({ bestProduct: { name, qty } });
      renderProfileAndKpis();
      closeModal("modalProduct");
      showToast("Produk terlaris berhasil diperbarui.");
    });

    // Modal: Edit GMV
    $("btnEditGmv").addEventListener("click", () => {
      $("inputGmvAmount").value = state.data.kpi.gmvToday;
      openModal("modalGmv");
    });

    $("formGmv").addEventListener("submit", (e) => {
      e.preventDefault();
      const gmv = Math.max(0, Number($("inputGmvAmount").value) || 0);
      state.data.kpi.gmvToday = gmv;
      saveOverrides({ gmvToday: gmv });
      renderProfileAndKpis();
      closeModal("modalGmv");
      showToast("Total GMV berhasil diperbarui.");
    });

    // Modal: Account, TikTok API Activation & GitHub Config
    const switchModalTab = (tabName) => {
      document.querySelectorAll(".modal-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.modalTab === tabName);
      });
      $("panelTiktokApi").classList.toggle("hidden", tabName !== "tiktokApi");
      $("panelStoreGithub").classList.toggle("hidden", tabName !== "storeGithub");
    };

    const updateApiChips = () => {
      const ck = $("inputTikTokClientKey").value.trim();
      const cs = $("inputTikTokClientSecret").value.trim();
      const at = $("inputTikTokAccessToken").value.trim();

      $("chipClientKey").textContent = `Client Key: ${ck ? "Terisi ✓" : "Kosong"}`;
      $("chipClientKey").classList.toggle("ok", Boolean(ck));

      $("chipClientSecret").textContent = `Client Secret: ${cs ? "Terisi ✓" : "Kosong"}`;
      $("chipClientSecret").classList.toggle("ok", Boolean(cs));

      $("chipAccessToken").textContent = `Access Token: ${at ? "Terisi ✓" : "Kosong"}`;
      $("chipAccessToken").classList.toggle("ok", Boolean(at));
    };

    const updateGhSecretsLink = () => {
      const owner = $("inputGhOwner").value.trim();
      const repo = $("inputGhRepo").value.trim();
      const linkEl = $("linkGhSecrets");
      if (owner && repo) {
        linkEl.href = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/settings/secrets/actions`;
        linkEl.classList.remove("hidden");
      } else {
        linkEl.classList.add("hidden");
      }
    };

    const openAccountModal = (initialTab = "tiktokApi") => {
      const gh = loadGithubConfig();
      const creds = loadTikTokCredentials();

      $("inputStoreName").value = state.data.profile.name;
      $("inputStoreHandle").value = state.data.profile.handle;
      $("inputStoreBio").value = state.data.profile.bio;
      $("inputDailyTarget").value = state.data.profile.dailyTarget;

      $("inputGhOwner").value = gh.owner || "";
      $("inputGhRepo").value = gh.repo || "";
      $("inputGhToken").value = gh.token || "";

      $("inputTikTokClientKey").value = creds.clientKey || "";
      $("inputTikTokClientSecret").value = creds.clientSecret || "";
      $("inputTikTokAccessToken").value = creds.accessToken || "";
      $("inputTikTokRefreshToken").value = creds.refreshToken || "";

      const redirectUri = `${window.location.origin}${window.location.pathname}`;
      $("oauthRedirectPreview").textContent = redirectUri;

      updateApiChips();
      updateGhSecretsLink();
      switchModalTab(initialTab);
      openModal("modalAccount");
    };

    $("btnAccountDetails").addEventListener("click", () => openAccountModal("storeGithub"));
    $("btnAccountPill").addEventListener("click", () => openAccountModal("tiktokApi"));
    $("btnOpenActivation").addEventListener("click", () => openAccountModal("tiktokApi"));

    document.querySelectorAll(".modal-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => switchModalTab(tabBtn.dataset.modalTab));
    });

    ["inputTikTokClientKey", "inputTikTokClientSecret", "inputTikTokAccessToken"].forEach((id) => {
      $(id).addEventListener("input", updateApiChips);
    });
    ["inputGhOwner", "inputGhRepo"].forEach((id) => {
      $(id).addEventListener("input", updateGhSecretsLink);
    });

    // Show / Hide password fields
    document.querySelectorAll("[data-toggle-eye]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = $(btn.dataset.toggleEye);
        input.type = input.type === "password" ? "text" : "password";
      });
    });

    // 1-click Copy credential value
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = $(btn.dataset.copyTarget).value.trim();
        if (!val) {
          showToast("Kolom masih kosong, belum ada yang disalin.");
          return;
        }
        try {
          await navigator.clipboard.writeText(val);
          showToast("Nilai berhasil disalin ke clipboard.");
        } catch {
          showToast("Gagal menyalin otomatis, silakan salin manual.");
        }
      });
    });

    // OAuth Authorize Link Builder
    $("btnBuildOAuthLink").addEventListener("click", () => {
      const clientKey = $("inputTikTokClientKey").value.trim();
      if (!clientKey) {
        showToast("Isi TikTok Client Key terlebih dahulu.");
        return;
      }
      const redirectUri = `${window.location.origin}${window.location.pathname}`;
      const csrfState = Math.random().toString(36).slice(2, 10);
      const authUrl =
        `https://www.tiktok.com/v2/auth/authorize/` +
        `?client_key=${encodeURIComponent(clientKey)}` +
        `&scope=${encodeURIComponent("user.info.basic,video.list")}` +
        `&response_type=code` +
        `&redirect_uri=${encodeURIComponent(redirectUri)}` +
        `&state=${encodeURIComponent(csrfState)}`;
      window.open(authUrl, "_blank", "noopener,noreferrer");
      showToast("Membuka halaman otorisasi TikTok OAuth...");
    });

    // Push encrypted secrets directly to GitHub Repository Secrets
    async function pushSecretsToGithub(owner, repo, token, secretsMap) {
      const headers = {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
      };

      const keyRes = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/actions/secrets/public-key`,
        { headers }
      );
      if (!keyRes.ok) {
        throw new Error(`Gagal ambil Public Key GitHub (${keyRes.status}). Pastikan PAT punya izin Secrets: Read & Write.`);
      }
      const { key, key_id } = await keyRes.json();

      // Load libsodium-wrappers ESM to seal secret with repo public key
      const sodiumMod = await import("https://esm.sh/libsodium-wrappers@0.7.15");
      const sodium = sodiumMod.default || sodiumMod;
      await sodium.ready;

      const binkey = sodium.from_base64(key, sodium.base64_variants.ORIGINAL);
      const entries = Object.entries(secretsMap).filter(([, val]) => Boolean(val));

      for (const [secretName, secretVal] of entries) {
        const binsec = sodium.from_string(secretVal);
        const encBytes = sodium.crypto_box_seal(binsec, binkey);
        const encryptedValue = sodium.to_base64(encBytes, sodium.base64_variants.ORIGINAL);

        const putRes = await fetch(
          `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/actions/secrets/${secretName}`,
          {
            method: "PUT",
            headers: { ...headers, "Content-Type": "application/json" },
            body: JSON.stringify({ encrypted_value: encryptedValue, key_id }),
          }
        );
        if (!putRes.ok) {
          throw new Error(`Gagal simpan ${secretName} (${putRes.status}).`);
        }
      }
      return entries.length;
    }

    $("btnPushSecretsGithub").addEventListener("click", async () => {
      const gh = {
        owner: $("inputGhOwner").value.trim(),
        repo: $("inputGhRepo").value.trim(),
        token: $("inputGhToken").value.trim(),
      };
      const creds = {
        TIKTOK_CLIENT_KEY: $("inputTikTokClientKey").value.trim(),
        TIKTOK_CLIENT_SECRET: $("inputTikTokClientSecret").value.trim(),
        TIKTOK_ACCESS_TOKEN: $("inputTikTokAccessToken").value.trim(),
        TIKTOK_REFRESH_TOKEN: $("inputTikTokRefreshToken").value.trim(),
      };

      if (!creds.TIKTOK_CLIENT_KEY || !creds.TIKTOK_CLIENT_SECRET || !creds.TIKTOK_ACCESS_TOKEN) {
        showToast("Lengkapi Client Key, Client Secret, dan Access Token terlebih dahulu.");
        return;
      }
      if (!gh.owner || !gh.repo || !gh.token) {
        switchModalTab("storeGithub");
        showToast("Isi GitHub Owner, Nama Repo, dan PAT (scope Secrets) di tab Profil & Server.");
        return;
      }

      const btn = $("btnPushSecretsGithub");
      btn.disabled = true;
      btn.textContent = "Mengirim Secrets...";
      try {
        const count = await pushSecretsToGithub(gh.owner, gh.repo, gh.token, creds);
        saveTikTokCredentials({
          clientKey: creds.TIKTOK_CLIENT_KEY,
          clientSecret: creds.TIKTOK_CLIENT_SECRET,
          accessToken: creds.TIKTOK_ACCESS_TOKEN,
          refreshToken: creds.TIKTOK_REFRESH_TOKEN,
        });
        saveGithubConfig(gh);
        renderProfileAndKpis();
        showToast(`${count} secret TikTok berhasil diaktifkan terenkripsi di server GitHub!`);
      } catch (err) {
        showToast(`${err.message} Anda tetap bisa salin manual ke GitHub Secrets.`);
      } finally {
        btn.disabled = false;
        btn.textContent = "Aktifkan ke Server GitHub";
      }
    });

    $("btnResetApiKeys").addEventListener("click", () => {
      clearTikTokCredentials();
      $("inputTikTokClientKey").value = "";
      $("inputTikTokClientSecret").value = "";
      $("inputTikTokAccessToken").value = "";
      $("inputTikTokRefreshToken").value = "";
      updateApiChips();
      renderProfileAndKpis();
      showToast("Kredensial TikTok di browser berhasil direset.");
    });

    $("formAccount").addEventListener("submit", (e) => {
      e.preventDefault();
      const profilePatch = {
        name: $("inputStoreName").value.trim() || "Om Pung Store",
        handle: $("inputStoreHandle").value.trim() || "@om.pung.store",
        bio: $("inputStoreBio").value.trim() || "TikTok Creator & Affiliate Store",
        dailyTarget: Math.max(1, Number($("inputDailyTarget").value) || 30),
      };
      state.data.profile = { ...state.data.profile, ...profilePatch };
      saveOverrides({ profile: profilePatch });

      saveGithubConfig({
        owner: $("inputGhOwner").value.trim(),
        repo: $("inputGhRepo").value.trim(),
        token: $("inputGhToken").value.trim(),
      });

      const creds = {
        clientKey: $("inputTikTokClientKey").value.trim(),
        clientSecret: $("inputTikTokClientSecret").value.trim(),
        accessToken: $("inputTikTokAccessToken").value.trim(),
        refreshToken: $("inputTikTokRefreshToken").value.trim(),
      };
      saveTikTokCredentials(creds);

      renderProfileAndKpis();
      closeModal("modalAccount");
      showToast(
        isTikTokActivated(creds)
          ? "TikTok Client Key, Secret & Access Token aktif di WebApp!"
          : "Pengaturan akun & server GitHub disimpan."
      );
    });

    // Close modals
    document.querySelectorAll("[data-close]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.dataset.close));
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.add("hidden");
      });
    });
  }

  function handleOAuthReturnCode() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    if (!code) return;
    openModal("modalAccount");
    $("oauthCodeNotice").innerHTML =
      `Kode OAuth TikTok terdeteksi: <code>${escapeHtml(code)}</code>. Tukar kode ini ke Access Token via TikTok Token API, lalu tempel ke kolom Access Token.`;
    showToast("Kode OAuth TikTok berhasil diterima dari redirect.");
  }

  // --- INIT ---
  function init() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
    applyTheme(savedTheme);
    bindEvents();
    updateCountdownDisplay();
    startAutoSyncTimer();
    loadAnalyticsData(false);
    handleOAuthReturnCode();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
