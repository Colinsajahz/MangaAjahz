import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { chapterData } from "@/data/chapters";

import {
  ArrowLeft,
  Star,
  Bookmark,
  Heart,
  BookOpen,
  Calendar,
  User,
  Palette,
  ChevronRight,
} from "lucide-react";

import Sidebar from "@/components/layout/Sidebar";
import RightSidebar from "@/components/layout/RightSidebar";

import { mangaData } from "@/data/manga";

interface MangaDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function MangaDetailsPage({
  params,
}: MangaDetailsPageProps) {
  const { id } = await params;

  const manga = mangaData.find((item) => item.id === Number(id));

  if (!manga) {
    notFound();
  }
  const chapters = chapterData
  .filter((chapter) => chapter.mangaId === manga.id)
  .map((chapter) => chapter.chapterNumber)
  .sort((a, b) => b - a);
  // Generate the ten most recent chapter numbers
  // const chapters = Array.from(
  //   { length: 10 },
  //   (_, index) => manga.chapter - index,
  // ).filter((chapter) => chapter > 0);

  return (
    <div className="min-h-screen bg-[#17171D] text-white">
      <div className="flex min-h-screen">
        {/* <Sidebar /> */}

        <main className="ml-[80px] min-w-0 flex-1 p-5 md:p-8">
          <div className="mx-auto max-w-6xl">
            {/* Back Navigation */}
            <Link
              href="/discover"
              className="mb-7 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#F04427]"
            >
              <ArrowLeft size={17} />
              Back to Discover
            </Link>

            {/* Manga Details */}
            <section className="relative overflow-hidden rounded-2xl border border-[#34343F] bg-[#252530]">
              {/* Background Artwork */}
              <div className="absolute inset-0">
                <Image
                  src={manga.image}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 900px"
                  className="object-cover opacity-20 blur-sm"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#17171D] via-[#17171D]/95 to-[#17171D]/70" />
              </div>

              {/* Details Content */}
              <div className="relative z-10 grid gap-8 p-6 md:grid-cols-[220px_1fr] md:p-10">
                {/* Cover */}
                <div className="relative mx-auto aspect-[3/4] w-full max-w-[220px] overflow-hidden rounded-xl border border-white/10 shadow-2xl md:mx-0">
                  <Image
                    src={manga.image}
                    alt={manga.title}
                    fill
                    priority
                    sizes="220px"
                    className="object-cover"
                  />
                </div>

                {/* Information */}
                <div className="flex flex-col justify-center">
                  <span className="mb-4 w-fit rounded-full bg-[#F04427]/15 px-3 py-1.5 text-xs font-semibold text-[#F04427]">
                    {manga.type}
                  </span>

                  <h1 className="text-3xl font-bold leading-tight md:text-5xl">
                    {manga.title}
                  </h1>

                  {/* Rating and Status */}
                  <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                    <span className="flex items-center gap-1.5 text-[#F5A623]">
                      <Star size={17} fill="currentColor" />
                      {manga.rating}
                    </span>

                    <span className="text-gray-400">{manga.status}</span>

                    <span className="text-gray-400">
                      {manga.chapter} Chapters
                    </span>
                  </div>

                  {/* Genres */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {manga.genre.map((genre) => (
                      <span
                        key={genre}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-300">
                    {manga.description}
                  </p>

                  {/* Author and Artist */}
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <User size={18} className="text-[#F04427]" />

                      <div>
                        <p className="text-xs text-gray-500">Author</p>
                        <p className="text-sm font-medium">{manga.author}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Palette size={18} className="text-[#F04427]" />

                      <div>
                        <p className="text-xs text-gray-500">Artist</p>
                        <p className="text-sm font-medium">{manga.artist}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Calendar size={18} className="text-[#F04427]" />

                      <div>
                        <p className="text-xs text-gray-500">Release Year</p>
                        <p className="text-sm font-medium">
                          {manga.releaseYear}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="#chapters"
                      className="flex items-center gap-2 rounded-lg bg-[#F04427] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d9361d]"
                    >
                      <BookOpen size={18} />
                      Start Reading
                    </Link>

                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <Bookmark size={18} />
                      Add to Library
                    </button>

                    <button
                      type="button"
                      aria-label="Add to favourites"
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-gray-300 transition hover:border-[#F04427] hover:text-[#F04427]"
                    >
                      <Heart size={19} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Chapters */}
            <section id="chapters" className="mt-10 scroll-mt-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">Chapters</h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Latest chapters of {manga.title}
                  </p>
                </div>

                <span className="text-xs text-gray-500">
                  {manga.chapter} chapters available
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#34343F] bg-[#252530]">
                {chapters.map((chapterNumber) => (
                  <Link
                    key={chapterNumber}
                    href={`/manga/${manga.id}/chapter/${chapterNumber}`}
                    className="flex items-center justify-between border-b border-[#34343F] p-4 transition last:border-b-0 hover:bg-white/5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Chapter {chapterNumber}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {chapterNumber === manga.chapter
                          ? "Latest chapter"
                          : "Available chapter"}
                      </p>
                    </div>

                    <span className="flex items-center gap-2 text-xs text-gray-400">
                      Read chapter
                      <ChevronRight size={16} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </main>

        <RightSidebar />
      </div>
    </div>
  );
}
