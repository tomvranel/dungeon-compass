const BASE = "https://www.wowhead.com/forever";

export const wowhead = {
  item: (id: number) => `${BASE}/item=${id}`,
  quest: (id: number) => `${BASE}/quest=${id}`,
  npc: (id: number) => `${BASE}/npc=${id}`,
  spell: (id: number) => `${BASE}/spell=${id}`,
  search: (q: string) => `${BASE}/search?q=${encodeURIComponent(q)}`,
};

export function iconUrl(icon: string, size: "small" | "medium" | "large" = "medium") {
  return `https://wow.zamimg.com/images/wow/icons/${size}/${icon}.jpg`;
}
