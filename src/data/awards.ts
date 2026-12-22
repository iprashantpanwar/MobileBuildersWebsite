// Winners of the community's own awards, shown as a showcase in the Opportunities section.
// Names, roles and photos come from the announcement posts; only add a winner once announced.

/** Card colour, one per category. */
export type WinnerTone = "lime" | "sage" | "lavender" | "peach" | "mint";

export type AwardWinner = {
  category: string;
  name: string;
  role: string;
  /** Square photo in public/awards/winners/, shown as a circle. */
  photo: string;
  /** Category emblem in public/awards/. */
  emblem: string;
  tone: WinnerTone;
  /** LinkedIn profile the card opens; null until confirmed, and the card then isn't clickable. */
  linkedin: string | null;
};

export type AwardResults = {
  id: string;
  title: string;
  summary: string;
  winners: AwardWinner[];
};

/** Set to null to take the showcase off the page. */
export const AWARD_RESULTS: AwardResults | null = {
  id: "builders-choice-awards-26",
  title: "The Builders Choice Awards ’26",
  summary:
    "Spotlighting the builders, engineers and creators who elevate the mobile industry through their code, products and community spirit.",
  winners: [
    {
      category: "Mobile Builder of the Year",
      name: "Kyriakos Georgiopoulos",
      role: "Senior Android Engineer",
      photo: "awards/winners/kyriakos-georgiopoulos.jpg",
      emblem: "awards/01-structured-summit.svg",
      tone: "lime",
      linkedin: "https://www.linkedin.com/in/kyriakos-georgiopoulos/",
    },
    {
      category: "Community Champion",
      name: "Zafar Ali",
      role: "Android Developer",
      photo: "awards/winners/zafar-ali.jpg",
      emblem: "awards/02-interlocking-rings.svg",
      tone: "sage",
      linkedin: "https://www.linkedin.com/in/zafar-android-dev/",
    },
    {
      category: "Open Source Contributor",
      name: "Priyanka Sharma",
      role: "Mobile App Developer · OSS Contributor",
      photo: "awards/winners/priyanka-sharma.jpg",
      emblem: "awards/03-open-module-grid.svg",
      tone: "lavender",
      linkedin: "https://www.linkedin.com/in/lassiecoder/",
    },
    {
      category: "Indie Hacker / Solo Founder",
      name: "Cesar Giupponi",
      role: "Senior iOS Engineer",
      photo: "awards/winners/cesar-giupponi.jpg",
      emblem: "awards/04-standalone-tower.svg",
      tone: "peach",
      linkedin: "https://www.linkedin.com/in/cesargiupponi/",
    },
    {
      category: "Rising Star in Mobile",
      name: "Tushar R Agrawal",
      role: "Flutter and Android Developer",
      photo: "awards/winners/tushar-r-agrawal.jpg",
      emblem: "awards/05-rising-spark.svg",
      tone: "mint",
      linkedin: "https://www.linkedin.com/in/tushar-agrawal-600628249/",
    },
  ],
};
