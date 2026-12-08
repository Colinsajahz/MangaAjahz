export interface Manga {
  id: number;
  title: string;
  genre: string[];
  status: string;
  rating: number;
  type: string;
  image: string;
  chapter: number;
  progress: number;
  featuredDescription: string;
  author: string;
  artist: string;
  description: string;
  releaseYear: number;
}

export const mangaData: Manga[] = [
  {
    id: 1,
    title: "Solo Leveling",
    genre: ["Action", "Fantasy", "Adventure"],
    status: "Ongoing",
    rating: 4.9,
    type: "Manhwa",
    image: "/images/manga/solo-leveling.jpg",
    chapter: 179,
    progress: 75,
    featuredDescription:
      "In a world where hunters fight dangerous monsters, Sung Jinwoo begins his journey as the weakest hunter and discovers a mysterious power that changes his destiny.",
    author: "Chugong",
    artist: "DUBU (REDICE Studio)",
    description:
      "Sung Jinwoo, once known as the world's weakest hunter, gains access to a mysterious system that allows him to grow stronger without limits. His journey takes him from survival to becoming one of the most powerful hunters.",
    releaseYear: 2018,
  },

  {
    id: 2,
    title: "One Piece",
    genre: ["Adventure", "Fantasy", "Comedy"],
    status: "Ongoing",
    rating: 4.8,
    type: "Manga",
    image: "/images/manga/one-piece.jpg",
    chapter: 1120,
    progress: 45,
    featuredDescription:
      "Follow Monkey D. Luffy and his crew as they explore dangerous seas in search of the legendary treasure known as One Piece.",
    author: "Eiichiro Oda",
    artist: "Eiichiro Oda",
    description:
      "Monkey D. Luffy sets out on an extraordinary journey across the seas to find the legendary treasure known as One Piece and become the King of the Pirates.",
    releaseYear: 1997,
  },

  {
    id: 3,
    title: "Jujutsu Kaisen",
    genre: ["Action", "Fantasy", "Horror"],
    status: "Completed",
    rating: 4.7,
    type: "Manga",
    image: "/images/manga/jujutsu-kaisen.jpg",
    chapter: 271,
    progress: 100,
    featuredDescription:
      "Yuji Itadori enters the dangerous world of curses after becoming the host of a powerful cursed spirit.",
    author: "Gege Akutami",
    artist: "Gege Akutami",
    description:
      "Yuji Itadori enters the dangerous world of curses after swallowing a powerful cursed object. He joins a school of jujutsu sorcerers to fight supernatural threats and protect humanity.",
    releaseYear: 2018,
  },

  {
    id: 4,
    title: "The Beginning After The End",
    genre: ["Action", "Fantasy", "Adventure"],
    status: "Ongoing",
    rating: 4.9,
    type: "Manhwa",
    image: "/images/manga/beginning-after-the-end.jpg",
    chapter: 220,
    progress: 60,
    featuredDescription:
      "A powerful king is reincarnated into a magical world where he must discover what it means to live a second life.",
    author: "TurtleMe",
    artist: "Fuyuki23",
    description:
      "After living a life of power and loneliness as a king, Arthur Leywin is reincarnated into a world of magic. He gets another chance at life, friendship and adventure while facing dangers that threaten his new world.",
    releaseYear: 2018,
  },

  {
    id: 5,
    title: "Chainsaw Man",
    genre: ["Action", "Horror", "Comedy"],
    status: "Ongoing",
    rating: 4.6,
    type: "Manga",
    image: "/images/manga/chainsaw-man.jpg",
    chapter: 180,
    progress: 30,
    featuredDescription:
      "Denji's life changes when he merges with his devil companion and becomes a human capable of transforming into Chainsaw Man.",
    author: "Tatsuki Fujimoto",
    artist: "Tatsuki Fujimoto",
    description:
      "Denji lives a difficult life hunting devils to repay his debts. After a life-changing encounter with his devil companion Pochita, he becomes Chainsaw Man and enters a world of dangerous battles.",
    releaseYear: 2018,
  },

  {
    id: 6,
    title: "Tower of God",
    genre: ["Adventure", "Fantasy"],
    status: "Ongoing",
    rating: 4.5,
    type: "Manhwa",
    image: "/images/manga/tower-of-god.jpg",
    chapter: 640,
    progress: 85,
    featuredDescription:
      "A mysterious tower promises everything to those who reach its top, but every floor brings new challenges and enemies.",
    author: "SIU",
    artist: "SIU",
    description:
      "Bam enters a mysterious tower in search of his friend Rachel. Each floor presents dangerous tests, powerful opponents and secrets that challenge everything he believes.",
    releaseYear: 2010,
  },

  {
    id: 7,
    title: "Naruto",
    genre: ["Action", "Adventure"],
    status: "Completed",
    rating: 4.8,
    type: "Manga",
    image: "/images/manga/naruto.jpg",
    chapter: 700,
    progress: 100,
    featuredDescription:
      "Naruto Uzumaki dreams of becoming the strongest ninja and earning the respect of his village.",
    author: "Masashi Kishimoto",
    artist: "Masashi Kishimoto",
    description:
      "Naruto Uzumaki is a young ninja who dreams of becoming Hokage. Despite being rejected by many in his village, he works hard to prove himself and protect the people he loves.",
    releaseYear: 1999,
  },

  {
    id: 8,
    title: "Omniscient Reader",
    genre: ["Action", "Fantasy"],
    status: "Ongoing",
    rating: 4.9,
    type: "Manhwa",
    image: "/images/manga/omniscient-reader.jpg",
    chapter: 220,
    progress: 55,
    featuredDescription:
      "A reader discovers that the fictional world he followed has become reality, and his knowledge may be the key to survival.",
    author: "Sing Shong",
    artist: "Sleepy-C",
    description:
      "Kim Dokja is the only reader who has followed a novel to its end. When the world begins to resemble the novel's events, his knowledge becomes his greatest advantage in a fight for survival.",
    releaseYear: 2020,
  },
];
