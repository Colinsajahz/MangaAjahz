
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import ReaderToolbar from "@/components/manga/ReaderToolbar";

interface ReaderExperienceProps {
  mangaId: number;
  mangaTitle: string;
  chapterNumber: number;
  pages: string[];
  availableChapters: number[];
  previousChapter: number | null;
  nextChapter: number | null;
}

export default function ReaderExperience({
  mangaId,
  mangaTitle,
  chapterNumber,
  pages,
  availableChapters,
  previousChapter,
  nextChapter,
}: ReaderExperienceProps) {
  const [progress, setProgress] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Track reading progress
  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) {
        setProgress(100);
        return;
      }

      const currentProgress =
        (window.scrollY / scrollableHeight) * 100;

      setProgress(
        Math.min(100, Math.max(0, Math.round(currentProgress)))
      );
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
    };
  }, [chapterNumber]);

  // Track fullscreen changes
  useEffect(() => {
    const updateFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", updateFullscreen);

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        updateFullscreen
      );
    };
  }, []);

  // Toggle fullscreen
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Unable to change fullscreen mode:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#17171D] text-white">

      {/* Reading Progress */}
      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-[#34343F]">
        <div
          className="h-full bg-[#F04427] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Toolbar */}
      <ReaderToolbar
        mangaId={mangaId}
        mangaTitle={mangaTitle}
        chapterNumber={chapterNumber}
        availableChapters={availableChapters}
        previousChapter={previousChapter}
        nextChapter={nextChapter}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Reader Information */}
      <div className="mx-auto max-w-4xl px-4 py-8 text-center">

        <p className="text-xs font-semibold uppercase tracking-[3px] text-[#F04427]">
          MangaVerse Reader
        </p>

        <h2 className="mt-3 text-2xl font-bold">
          {mangaTitle}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Chapter {chapterNumber}
        </p>

        <p className="mt-4 text-xs text-gray-400">
          Reading progress: {progress}%
        </p>

      </div>

      {/* Manga Pages */}
      <main className="mx-auto flex max-w-3xl flex-col items-center px-2 pb-12">

        {pages.map((page, index) => (
          <div
            key={`${chapterNumber}-${index}`}
            className="relative w-full overflow-hidden"
          >
            <Image
              src={page}
              alt={`${mangaTitle} chapter ${chapterNumber}, page ${index + 1}`}
              width={900}
              height={1350}
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full"
            />
          </div>
        ))}

      </main>

      {/* Bottom Navigation */}
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 border-t border-[#34343F] px-4 py-8">

        <button
          type="button"
          disabled={!previousChapter}
          onClick={() => {
            if (previousChapter) {
              window.location.href =
                `/manga/${mangaId}/chapter/${previousChapter}`;
            }
          }}
          className="rounded-lg border border-[#34343F] px-4 py-3 text-sm text-gray-300 transition hover:border-[#F04427] disabled:cursor-not-allowed disabled:opacity-30"
        >
          Previous Chapter
        </button>

        <span className="text-xs text-gray-500">
          Chapter {chapterNumber}
        </span>

        <button
          type="button"
          disabled={!nextChapter}
          onClick={() => {
            if (nextChapter) {
              window.location.href =
                `/manga/${mangaId}/chapter/${nextChapter}`;
            }
          }}
          className="rounded-lg bg-[#F04427] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#d9361d] disabled:cursor-not-allowed disabled:opacity-30"
        >
          Next Chapter
        </button>

      </div>

    </div>
  );
}
