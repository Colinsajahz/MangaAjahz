
export interface Chapter {
  id: number;
  mangaId: number;
  chapterNumber: number;
  title: string;
  pages: string[];
}

export const chapterData: Chapter[] = [
  {
    id: 1,
    mangaId: 1,
    chapterNumber: 179,
    title: "The Final Battle",
    pages: [
      "/images/chapters/solo-leveling/page-1.jpg",
      "/images/chapters/solo-leveling/page-2.jpg",
      "/images/chapters/solo-leveling/page-3.jpg",
      "/images/chapters/solo-leveling/page-4.jpg",
      "/images/chapters/solo-leveling/page-5.jpg",
    ],
  },
  {
    id: 2,
    mangaId: 1,
    chapterNumber: 178,
    title: "The Beginning",
    pages: [
      "/images/chapters/solo-leveling/page-1.jpg",
      "/images/chapters/solo-leveling/page-2.jpg",
      "/images/chapters/solo-leveling/page-3.jpg",
      "/images/chapters/solo-leveling/page-4.jpg",
      "/images/chapters/solo-leveling/page-5.jpg",
    ],
  },
];
