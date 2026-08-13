export type Track = {
  id: string;
  title: string;
  artistLine: string;
  era: "90s" | "20s";
  /** Path under /public/audio — drop your own mp3 here. */
  src: string;
  /** Path under /public/covers — falls back to a generated disc if missing. */
  cover: string;
};

// Curated from the "Sukoon Songs — 90s & 20s" list.
// Drop matching files into /public/audio and /public/covers using each id.
export const tracks: Track[] = [
  {
    id: "pehla-nasha",
    title: "Pehla Nasha",
    artistLine: "Jo Jeeta Wohi Sikandar",
    era: "90s",
    src: "/audio/pehla-nasha.mp3",
    cover: "/covers/pehla-nasha.jpg",
  },
  {
    id: "tujhe-dekha-to",
    title: "Tujhe Dekha To",
    artistLine: "Dilwale Dulhania Le Jayenge",
    era: "90s",
    src: "/audio/tujhe-dekha-to.mp3",
    cover: "/covers/tujhe-dekha-to.jpg",
  },
  {
    id: "iktara",
    title: "Iktara",
    artistLine: "Wake Up Sid",
    era: "20s",
    src: "/audio/iktara.mp3",
    cover: "/covers/iktara.jpg",
  },
  {
    id: "kun-faya-kun",
    title: "Kun Faya Kun",
    artistLine: "Rockstar",
    era: "20s",
    src: "/audio/kun-faya-kun.mp3",
    cover: "/covers/kun-faya-kun.jpg",
  },
  {
    id: "bahon-ke-darmiyan",
    title: "Bahon Ke Darmiyan",
    artistLine: "Khamoshi",
    era: "90s",
    src: "/audio/bahon-ke-darmiyan.mp3",
    cover: "/covers/bahon-ke-darmiyan.jpg",
  },
  {
    id: "tum-se-hi",
    title: "Tum Se Hi",
    artistLine: "Jab We Met",
    era: "20s",
    src: "/audio/tum-se-hi.mp3",
    cover: "/covers/tum-se-hi.jpg",
  },
  {
    id: "lag-ja-gale",
    title: "Lag Ja Gale",
    artistLine: "Woh Kaun Thi",
    era: "90s",
    src: "/audio/lag-ja-gale.mp3",
    cover: "/covers/lag-ja-gale.jpg",
  },
  {
    id: "channa-mereya",
    title: "Channa Mereya",
    artistLine: "Ae Dil Hai Mushkil",
    era: "20s",
    src: "/audio/channa-mereya.mp3",
    cover: "/covers/channa-mereya.jpg",
  },
  {
    id: "do-pal",
    title: "Do Pal",
    artistLine: "Veer-Zaara",
    era: "90s",
    src: "/audio/do-pal.mp3",
    cover: "/covers/do-pal.jpg",
  },
  {
    id: "alag-aasmaan",
    title: "Alag Aasmaan",
    artistLine: "Anuv Jain",
    era: "20s",
    src: "/audio/alag-aasmaan.mp3",
    cover: "/covers/alag-aasmaan.jpg",
  },
];
