import fs from "node:fs/promises";
import path from "node:path";

const DATA_PATH = path.resolve("data/analytics.json");

async function readCurrentData() {
  const raw = await fs.readFile(DATA_PATH, "utf8");
  return JSON.parse(raw);
}

async function refreshTikTokTokenIfNeeded() {
  const clientKey = process.env.TIKTOK_CLIENT_KEY;
  const clientSecret = process.env.TIKTOK_CLIENT_SECRET;
  const refreshToken = process.env.TIKTOK_REFRESH_TOKEN;
  const accessToken = process.env.TIKTOK_ACCESS_TOKEN;

  if (clientKey && clientSecret && refreshToken) {
    const body = new URLSearchParams({
      client_key: clientKey,
      client_secret: clientSecret,
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    });
    const res = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    if (res.ok) {
      const json = await res.json();
      if (json.access_token) return json.access_token;
    }
  }
  return accessToken || "";
}

async function fetchTikTokProfile(token) {
  const fields = "open_id,union_id,avatar_url,display_name,bio_description,username";
  const res = await fetch(`https://open.tiktokapis.com/v2/user/info/?fields=${fields}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`TikTok user info error: ${res.status}`);
  const json = await res.json();
  return json?.data?.user || null;
}

async function fetchTikTokVideos(token) {
  const fields = "id,title,video_description,create_time,cover_image_url,share_url,view_count,like_count,comment_count,share_count";
  const allVideos = [];
  let cursor = 0;
  let hasMore = true;
  let pages = 0;

  while (hasMore && pages < 5) {
    pages += 1;
    const res = await fetch(`https://open.tiktokapis.com/v2/video/list/?fields=${fields}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ max_count: 20, cursor }),
    });
    if (!res.ok) throw new Error(`TikTok video list error: ${res.status}`);
    const json = await res.json();
    const list = json?.data?.videos || [];
    allVideos.push(...list);
    hasMore = Boolean(json?.data?.has_more);
    cursor = json?.data?.cursor || 0;
  }

  return allVideos.map((v) => {
    const views = Number(v.view_count || 0);
    const likes = Number(v.like_count || 0);
    const comments = Number(v.comment_count || 0);
    const shares = Number(v.share_count || 0);
    const er = views > 0 ? Number((((likes + comments + shares) / views) * 100).toFixed(2)) : 0;
    const dt = v.create_time ? new Date(v.create_time * 1000) : new Date();
    const createdAt = dt.toISOString().replace("T", " ").slice(0, 19);

    return {
      id: String(v.id),
      title: (v.title || v.video_description || "Video tanpa judul").slice(0, 120),
      thumbnail: v.cover_image_url || "",
      createdAt,
      views,
      likes,
      comments,
      shares,
      er,
      url: v.share_url || "https://www.tiktok.com",
    };
  });
}

function buildConsistency7d(videos, todayIso) {
  const base = new Date(`${todayIso}T00:00:00Z`);
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(base);
    d.setUTCDate(d.getUTCDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const label = `${iso.slice(5, 7)}/${iso.slice(8, 10)}`;
    const count = videos.filter((v) => v.createdAt.startsWith(iso)).length;
    days.push({ date: iso, label, count });
  }
  return days;
}

async function run() {
  const data = await readCurrentData();
  const nowIso = new Date().toISOString();
  const todayIso = nowIso.slice(0, 10);

  // 1. Optional Google Sheets JSON bridge
  if (process.env.GOOGLE_SHEETS_JSON_URL) {
    try {
      const sheetRes = await fetch(process.env.GOOGLE_SHEETS_JSON_URL);
      if (sheetRes.ok) {
        const sheetJson = await sheetRes.json();
        if (sheetJson.bestProduct) data.kpi.bestProduct = sheetJson.bestProduct;
        if (typeof sheetJson.gmvToday === "number") data.kpi.gmvToday = sheetJson.gmvToday;
        if (Array.isArray(sheetJson.videos) && sheetJson.videos.length > 0) {
          data.videos = sheetJson.videos;
        }
        console.log("Synced data from GOOGLE_SHEETS_JSON_URL");
      }
    } catch (err) {
      console.warn("Google Sheets fetch warning:", err.message);
    }
  }

  // 2. Optional TikTok API v2 sync
  const token = await refreshTikTokTokenIfNeeded();
  if (token) {
    try {
      const user = await fetchTikTokProfile(token);
      if (user) {
        data.profile.name = user.display_name || data.profile.name;
        data.profile.handle = user.username ? `@${user.username}` : data.profile.handle;
        data.profile.bio = user.bio_description || data.profile.bio;
        if (user.avatar_url) data.profile.avatar = user.avatar_url;
        data.profile.connected = true;
      }

      const videos = await fetchTikTokVideos(token);
      if (videos.length > 0) {
        data.videos = videos;
        const totalViews = videos.reduce((acc, v) => acc + v.views, 0);
        const avgEr = videos.reduce((acc, v) => acc + v.er, 0) / videos.length;
        data.kpi.totalViews = totalViews;
        data.kpi.totalVideoCount = videos.length;
        data.kpi.avgEr = Number(avgEr.toFixed(2));
        data.kpi.todayUploads = videos.filter((v) => v.createdAt.startsWith(todayIso)).length;
        data.consistency7d = buildConsistency7d(videos, todayIso);
        data.summary30dCount = videos.length;
      }
      console.log("Synced live data from TikTok API v2");
    } catch (err) {
      console.warn("TikTok API sync warning:", err.message);
    }
  } else {
    console.log("No TIKTOK_ACCESS_TOKEN set; updating sync timestamp only.");
  }

  data.sync = {
    lastSync: nowIso,
    intervalMinutes: 60,
    provider: "GitHub Actions Cloud",
  };

  await fs.writeFile(DATA_PATH, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  console.log(`Updated ${DATA_PATH} at ${nowIso}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
