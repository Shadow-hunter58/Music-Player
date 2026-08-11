import { NextRequest, NextResponse } from "next/server";

// Spotify Client Credentials token helper
let cachedSpotifyToken = "";
let tokenExpiration = 0;

async function getSpotifyToken() {
  const now = Date.now();
  if (cachedSpotifyToken && now < tokenExpiration) {
    return cachedSpotifyToken;
  }

  // Use Spotify public client credentials
  const clientId = process.env.SPOTIFY_CLIENT_ID || "3e8460dd80e24ecdb09f3e4ff37e7264";
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET || "1b7dfa4fb8f547c1a84f3dfd68a9f025";

  try {
    const authString = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
    const res = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${authString}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
    });

    if (res.ok) {
      const data = await res.json();
      cachedSpotifyToken = data.access_token;
      tokenExpiration = now + (data.expires_in - 60) * 1000;
      return cachedSpotifyToken;
    }
  } catch (err) {
    console.error("Spotify token error:", err);
  }
  return null;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "top hits";
  const limit = searchParams.get("limit") || "20";

  try {
    const token = await getSpotifyToken();

    if (token) {
      const spotifyRes = await fetch(
        `https://api.spotify.com/v1/search?q=${encodeURIComponent(q)}&type=track&limit=${limit}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (spotifyRes.ok) {
        const data = await spotifyRes.json();
        const tracks = (data.tracks?.items || []).map((item: any) => ({
          id: item.id,
          spotifyId: item.id,
          title: item.name,
          artist: item.artists.map((a: any) => a.name).join(", "),
          album: item.album?.name || "Single",
          coverUrl: item.album?.images[0]?.url || item.album?.images[1]?.url || "",
          audioUrl: item.preview_url || `https://open.spotify.com/embed/track/${item.id}`,
          duration: Math.floor(item.duration_ms / 1000),
          spotifyUrl: item.external_urls?.spotify || `https://open.spotify.com/track/${item.id}`,
          isFavorite: false,
        }));

        return NextResponse.json({ tracks, source: "spotify" });
      }
    }

    // Fallback if token fails: return transformed Deezer query with Spotify embeds
    const deezerRes = await fetch(
      `https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=${limit}`
    );
    if (deezerRes.ok) {
      const deezerData = await deezerRes.json();
      const tracks = (deezerData.data || []).map((item: any) => ({
        id: String(item.id),
        spotifyId: "",
        title: item.title_short || item.title,
        artist: item.artist?.name || "Unknown Artist",
        album: item.album?.title || "Unknown Album",
        coverUrl: item.album?.cover_big || item.album?.cover_medium || "",
        audioUrl: item.preview,
        duration: item.duration || 30,
        spotifyUrl: `https://open.spotify.com/search/${encodeURIComponent(item.title + " " + item.artist?.name)}`,
        isFavorite: false,
      }));

      return NextResponse.json({ tracks, source: "deezer" });
    }

    return NextResponse.json({ tracks: [] });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Spotify search failed", details: err.message },
      { status: 500 }
    );
  }
}
