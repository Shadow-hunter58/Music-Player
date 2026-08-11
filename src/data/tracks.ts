export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  audioUrl: string;
  duration: number; // in seconds
  genre?: string;
  spotifyUrl?: string;
  isFavorite?: boolean;
}

export const SAMPLE_TRACKS: Track[] = [
  {
    id: "1",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: 372,
    genre: "Synthpop",
    spotifyUrl: "https://open.spotify.com/search/Blinding%20Lights%20The%20Weeknd",
    isFavorite: true,
  },
  {
    id: "2",
    title: "Starboy",
    artist: "The Weeknd ft. Daft Punk",
    album: "Starboy",
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: 422,
    genre: "Electro Pop",
    spotifyUrl: "https://open.spotify.com/search/Starboy%20The%20Weeknd",
    isFavorite: true,
  },
  {
    id: "3",
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: 344,
    genre: "Disco Pop",
    spotifyUrl: "https://open.spotify.com/search/Levitating%20Dua%20Lipa",
    isFavorite: false,
  },
  {
    id: "4",
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    coverUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: 502,
    genre: "Synth Pop",
    spotifyUrl: "https://open.spotify.com/search/As%20It%20Was%20Harry%20Styles",
    isFavorite: true,
  },
  {
    id: "5",
    title: "Save Your Tears",
    artist: "The Weeknd",
    album: "After Hours",
    coverUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    duration: 393,
    genre: "Synthwave",
    spotifyUrl: "https://open.spotify.com/search/Save%20Your%20Tears%20The%20Weeknd",
    isFavorite: false,
  },
  {
    id: "6",
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    coverUrl: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    duration: 243,
    genre: "Indie Electronic",
    spotifyUrl: "https://open.spotify.com/search/Midnight%20City%20M83",
    isFavorite: true,
  },
  {
    id: "7",
    title: "Heat Waves",
    artist: "Glass Animals",
    album: "Dreamland",
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    duration: 238,
    genre: "Psychedelic Pop",
    spotifyUrl: "https://open.spotify.com/search/Heat%20Waves%20Glass%20Animals",
    isFavorite: false,
  },
  {
    id: "8",
    title: "Stay",
    artist: "The Kid LAROI & Justin Bieber",
    album: "F*CK LOVE 3",
    coverUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    duration: 141,
    genre: "Pop",
    spotifyUrl: "https://open.spotify.com/search/Stay%20Justin%20Bieber",
    isFavorite: false,
  },
  {
    id: "9",
    title: "Circles",
    artist: "Post Malone",
    album: "Hollywood's Bleeding",
    coverUrl: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    duration: 215,
    genre: "Pop Rock",
    spotifyUrl: "https://open.spotify.com/search/Circles%20Post%20Malone",
    isFavorite: true,
  },
  {
    id: "10",
    title: "Get Lucky",
    artist: "Daft Punk ft. Pharrell Williams",
    album: "Random Access Memories",
    coverUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    duration: 248,
    genre: "Disco Funk",
    spotifyUrl: "https://open.spotify.com/search/Get%20Lucky%20Daft%20Punk",
    isFavorite: true,
  },
];

export interface Playlist {
  id: string;
  name: string;
  subtitle: string;
  coverUrl: string;
  trackIds: string[];
}

export const SAMPLE_PLAYLISTS: Playlist[] = [
  {
    id: "mix-1",
    name: "Synthwave Nights",
    subtitle: "The Weeknd & M83",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    trackIds: ["1", "2", "6"],
  },
  {
    id: "mix-2",
    name: "Chill Pop Vibes",
    subtitle: "Dua Lipa & Harry Styles",
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
    trackIds: ["3", "4", "5"],
  },
  {
    id: "mix-3",
    name: "Chart Toppers",
    subtitle: "Upbeat & Bass Hits",
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    trackIds: ["2", "8", "9"],
  },
  {
    id: "mix-4",
    name: "Late Night Drive",
    subtitle: "Daft Punk & Glass Animals",
    coverUrl: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80",
    trackIds: ["7", "10", "1"],
  },
  {
    id: "mix-5",
    name: "Fresh Finds",
    subtitle: "New Releases",
    coverUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    trackIds: ["4", "6", "10"],
  },
];
