import { cacheLife } from "next/cache";

/* Chaîne YouTube officielle, telle que référencée par rtn.ne. */
const CHANNEL_ID = "UCgWzoWsF7GFUIE7tiBK9xug";

export const rtnChannelUrl = "https://www.youtube.com/@RTN-Niger";

export const rtnLive = [
  {
    name: "Télé Sahel",
    action: "Regarder en direct",
    href: "https://rtn.ne/direct.php?chaine=telesahel",
  },
  {
    name: "Tal TV",
    action: "Regarder en direct",
    href: "https://rtn.ne/direct.php?chaine=taltv",
  },
  {
    name: "La Voix du Sahel",
    action: "Écouter en direct",
    href: "https://rtn.ne/ecouter.php",
  },
];

export type Programme = { id: string; title: string; date: string };

const entities: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

function cleanTitle(raw: string) {
  return raw
    .replace(/&(amp|lt|gt|quot|#39);/g, (entity) => entities[entity])
    .replace(/^[^\p{L}\p{N}#]+/u, "")
    .replace(/^#?RTN\s*[-|]\s*/i, "")
    .trim();
}

const dateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Niamey",
});

function parseFeed(feed: string): Programme[] {
  const seen = new Set<string>();
  const programmes: Programme[] = [];
  for (const [, entry] of feed.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = cleanTitle(entry.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    const published = entry.match(/<published>([^<]*)<\/published>/)?.[1];
    if (!id || !title || !published || seen.has(title)) continue;
    seen.add(title);
    programmes.push({ id, title, date: dateFormat.format(new Date(published)) });
  }
  return programmes.slice(0, 5);
}

/* Les directs de la RTN sur YouTube (JT de 20h30, événements), du plus récent
   au plus ancien. À défaut, les dernières vidéos de la chaîne. Renvoie une
   liste vide si YouTube ne répond pas : la section garde alors ses boutons. */
export async function getProgrammes(): Promise<Programme[]> {
  "use cache";
  cacheLife("minutes");

  const feeds = [
    `playlist_id=${CHANNEL_ID.replace(/^UC/, "UULV")}`,
    `channel_id=${CHANNEL_ID}`,
  ];
  for (const query of feeds) {
    try {
      const response = await fetch(
        `https://www.youtube.com/feeds/videos.xml?${query}`,
        { signal: AbortSignal.timeout(8000) },
      );
      if (!response.ok) continue;
      const programmes = parseFeed(await response.text());
      if (programmes.length > 0) return programmes;
    } catch {
      // Source indisponible : on essaie la suivante.
    }
  }
  return [];
}
