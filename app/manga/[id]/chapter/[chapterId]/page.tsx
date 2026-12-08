
import { notFound } from "next/navigation";

import { mangaData } from "@/data/manga";
import { chapterData } from "@/data/chapters";

import ReaderExperience from "@/components/manga/ReaderExperience";

interface ChapterReaderPageProps {
  params: Promise<{
    id: string;
    chapterId: string;
  }>;
}

export default async function ChapterReaderPage({
  params,
}: ChapterReaderPageProps) {
  const { id, chapterId } = await params;

  const mangaId = Number(id);
  const selectedChapter = Number(chapterId);

  // Find the manga
  const manga = mangaData.find(
    (item) => item.id === mangaId
  );

  if (!manga) {
    notFound();
  }

  // Find the selected chapter
  const chapter = chapterData.find(
    (item) =>
      item.mangaId === mangaId &&
      item.chapterNumber === selectedChapter
  );

  if (!chapter) {
    notFound();
  }

  // Get all chapters belonging to this manga
  const availableChapters = chapterData
    .filter((item) => item.mangaId === mangaId)
    .map((item) => item.chapterNumber)
    .sort((a, b) => b - a);

  const currentIndex = availableChapters.indexOf(
    chapter.chapterNumber
  );

  // Older chapter
  const previousChapter =
    currentIndex < availableChapters.length - 1
      ? availableChapters[currentIndex + 1]
      : null;

  // Newer chapter
  const nextChapter =
    currentIndex > 0
      ? availableChapters[currentIndex - 1]
      : null;

  return (
    <ReaderExperience
      mangaId={manga.id}
      mangaTitle={manga.title}
      chapterNumber={chapter.chapterNumber}
      pages={chapter.pages}
      availableChapters={availableChapters}
      previousChapter={previousChapter}
      nextChapter={nextChapter}
    />
  );
}
