/**
 * DATA - Ventures & Initiatives
 * Startups and independent digital studios founded and actively run.
 */
export interface Venture {
  key: "kisah" | "altareka";
  name: string;
  image: string;
  status: "Active";
  website: string;
  websiteLabel: string;
  instagram: string;
  instagramHandle: string;
  tags: string[];
}

export const ventures: Venture[] = [
  {
    key: "kisah",
    name: "Kisah",
    image: "/images/experience/kisah-red.svg",
    status: "Active",
    website: "https://kisah.app",
    websiteLabel: "kisah.app",
    instagram: "https://instagram.com/kisah.app",
    instagramHandle: "@kisah.app",
    tags: ["Web Editor", "Lore Bible", "AI Continuity Checker"],
  },
  {
    key: "altareka",
    name: "Altareka",
    image: "/images/experience/altareka-emas.png",
    status: "Active",
    website: "https://altareka.com",
    websiteLabel: "altareka.com",
    instagram: "https://instagram.com/altarekaweb",
    instagramHandle: "@altarekaweb",
    tags: ["Custom Website", "SME & Enterprise", "End-to-End"],
  },
];
