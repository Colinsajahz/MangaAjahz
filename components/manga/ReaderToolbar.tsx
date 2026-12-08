
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
} from "lucide-react";

interface ReaderToolbarProps {
  mangaId: number;
  mangaTitle: string;
  chapterNumber: number;
  availableChapters: number[];
  previousChapter: number | null;
  nextChapter: number | null;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export default function ReaderToolbar({
  mangaId,
  mangaTitle,
  chapterNumber,
  availableChapters,
  previousChapter,
  nextChapter,
  isFullscreen,
  onToggleFullscreen,
}: ReaderToolbarProps) {
  const router = useRouter();

  const changeChapter = (value: string) => {
    router.push(`/manga/${mangaId}/chapter/${value}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#34343F] bg-[#202027]/95 px-4 py-3 backdrop-blur-md md:px-6">

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">

        {/* Manga Information */}
        <div className="flex items-center gap-3">

          <Link
            href={`/manga/${mangaId}`}
            aria-label="Back to manga details"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34343F] text-gray-400 transition hover:border-[#F04427] hover:text-white"
          >
            <ArrowLeft size={18} />
          </Link>

          <div>
            <h1 className="max-w-[180px] truncate text-sm font-bold text-white md:max-w-xs">
              {mangaTitle}
            </h1>

            <p className="mt-1 text-xs text-gray-500">
              Chapter {chapterNumber}
            </p>
          </div>

        </div>

        {/* Reader Controls */}
        <div className="flex items-center gap-2">

          {/* Previous Chapter */}
          <button
            type="button"
            disabled={!previousChapter}
            onClick={() => {
              if (previousChapter) {
                changeChapter(String(previousChapter));
              }
            }}
            aria-label="Previous chapter"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34343F] text-gray-300 transition hover:border-[#F04427] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft size={19} />
          </button>

          {/* Chapter Selector */}
          <select
            value={chapterNumber}
            onChange={(event) => changeChapter(event.target.value)}
            aria-label="Select chapter"
            className="max-w-[130px] rounded-lg border border-[#34343F] bg-[#252530] px-3 py-2 text-xs text-white outline-none focus:border-[#F04427]"
          >
            {availableChapters.map((chapter) => (
              <option key={chapter} value={chapter}>
                Chapter {chapter}
              </option>
            ))}
          </select>

          {/* Next Chapter */}
          <button
            type="button"
            disabled={!nextChapter}
            onClick={() => {
              if (nextChapter) {
                changeChapter(String(nextChapter));
              }
            }}
            aria-label="Next chapter"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34343F] text-gray-300 transition hover:border-[#F04427] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight size={19} />
          </button>

          {/* Fullscreen */}
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#34343F] text-gray-300 transition hover:border-[#F04427] hover:text-white sm:flex"
          >
            {isFullscreen ? (
              <Minimize size={18} />
            ) : (
              <Maximize size={18} />
            )}
          </button>

        </div>

      </div>

    </header>
  );
}
