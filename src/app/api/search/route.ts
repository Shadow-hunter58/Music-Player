import { NextRequest, NextResponse } from "next/server";

// Search Deezer for tracks — no API key needed, previews always work
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "top hits";
  const limit = searchParams.get("limit") || "20";

  try {
    const response = await fetch(
      `https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(`Deezer returned ${response.status}`);
    }

    const data = await response.json();

    const tracks = (data.data || [])
      .filter((item: any) => item.preview) // only tracks with working audio
      .map((item: any) => ({
        id: String(item.id),
        title: item.title_short || item.title,
        artist: item.artist?.name || "Unknown",
        album: item.album?.title || "Single",
        coverUrl: item.album?.cover_big || item.album?.cover_medium || item.album?.cover || "",
        audioUrl: item.preview, // 30-second MP3 preview — always works
        duration: item.duration || 30,
        genre: "",
        spotifyUrl: `https://open.spotify.com/search/${encodeURIComponent(
          (item.title_short || item.title) + " " + (item.artist?.name || "")
        )}`,
        isFavorite: false,
      }));

    return NextResponse.json({ tracks, total: data.total || tracks.length });
  } catch (err: any) {
    console.error("Search API error:", err);
    return NextResponse.json({ tracks: [], error: err.message }, { status: 500 });
  }
}
