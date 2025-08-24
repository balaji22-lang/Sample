import { getMusicPath, getCoverPath } from '../utils/paths';

export const musicData = [
  {
    id: 1,
    title: "I Can Fix All Those Lies",
    artist: "Unknown Artist", // Update with actual artist name
    album: "I Can Fix All Those Lies", // Update with actual album name
    duration: "3:45", // Update with actual duration
    src: getMusicPath("i can fix all those lies.mp3"),
    cover: getCoverPath("i can fix all those lies.jpg")
  },
  {
    id: 2,
    title: "Love Story",
    artist: "Indila",
    album: "Love Story",
    duration: "3:28",
    src: getMusicPath("indila lovestory.mp3"),
    cover: getCoverPath("indila lovestory.jpg")
  },
  {
    id: 3,
    title: "Paro",
    artist: "Nej'",
    album: "Paro",
    duration: "2:47",
    src: getMusicPath("nej-paro.mp3"),
    cover: getCoverPath("nej-paro.jpg")
  },
  {
    id: 4,
    title: "Night Changes",
    artist: "One Direction",
    album: "Night Changes",
    duration: "3:46",
    src: getMusicPath("night changes.mp3"),
    cover: getCoverPath("night changes.jpg")
  },
  {
    id: 5,
    title: "Summertime Sadness",
    artist: "Lana Del Rey",
    album: "Summertime Sadness",
    duration: "4:25",
    src: getMusicPath("summertime sadness.mp3"),
    cover: getCoverPath("summertime sadness.jpg")
  },
  {
    id: 6,
    title: "Sweater Weather",
    artist: "The Neighbourhood",
    album: "Sweater Weather",
    duration: "4:00",
    src: getMusicPath("sweater weather.mp3"),
    cover: getCoverPath("sweater weather.jpg")
  },
  {
    id: 7,
    title: "Under The Influence x I Was Never There",
    artist: "Chris Brown x The Weeknd",
    album: "Under The Influence x I Was Never There",
    duration: "4:12",
    src: getMusicPath("under the influence x i was never there.mp3"),
    cover: getCoverPath("under the influence x i was never there.jpg")
  },
  {
    id: 8,
    title: "Камин",
    artist: "EMIN & JONY",
    album: "Камин",
    duration: "3:15",
    src: getMusicPath("Камин EMIN JONY.mp3"),
    cover: getCoverPath("Камин EMIN JONY.jpg")
  }
];

export const playlists = [
  {
    id: 1,
    name: "My Favorites",
    description: "Your personal collection",
    cover: getCoverPath("playlist-favorites.jpg"),
    songs: musicData.slice(0, 4)
  },
  {
    id: 2,
    name: "Chill Mix",
    description: "Relaxing vibes",
    cover: getCoverPath("playlist-chill.jpg"),
    songs: [musicData[1], musicData[4], musicData[5]]
  },
  {
    id: 3,
    name: "Pop Hits",
    description: "Popular tracks",
    cover: getCoverPath("playlist-pop.jpg"),
    songs: [musicData[2], musicData[3], musicData[6]]
  }
];
