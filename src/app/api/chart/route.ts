import { NextResponse } from "next/server";

// Fetches Deezer chart/popular tracks — no API key needed, previews always work
export async function GET() {
  try {
    const response = await fetch(
      "https://api.deezer.com/chart/0/tracks?limit=25",
      { next: { revalidate: 300 } }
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

    return NextResponse.json({ tracks });
  } catch (err: any) {
    console.error("Chart API error:", err);
    return NextResponse.json({ tracks: [], error: err.message }, { status: 500 });
  }
}
