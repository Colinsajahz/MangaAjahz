"use client";

import Image from "next/image";
import Link from "next/link";

import { useState } from "react";

import {
  Star,
  BookOpen,
  Bookmark,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { mangaData } from "@/data/manga";

export default function FeaturedManga() {
  const featuredManga = mangaData.slice(0, 4);

  const [currentIndex, setCurrentIndex] = useState(0);

  const currentManga = featuredManga[currentIndex];

  // Previous manga
  const previousManga = () => {
    setCurrentIndex((previousIndex) =>
      previousIndex === 0
        ? featuredManga.length - 1
        : previousIndex - 1
    );
  };

  // Next manga
  const nextManga = () => {
    setCurrentIndex((previousIndex) =>
      previousIndex === featuredManga.length - 1
        ? 0
        : previousIndex + 1
    );
  };

  return (
    <section className="mb-12">

      {/* Section Heading */}
      <div className="mb-5 flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold text-white">
            Featured Manga
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Discover stories worth reading
          </p>
        </div>

        {/* Carousel Navigation */}
        <div className="flex items-center gap-2">

          <button
            onClick={previousManga}
            aria-label="Previous manga"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34343F] text-gray-400 transition hover:border-[#F04427] hover:text-white"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextManga}
            aria-label="Next manga"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34343F] text-gray-400 transition hover:border-[#F04427] hover:text-white"
          >
            <ChevronRight size={20} />
          </button>

        </div>

      </div>


      {/* Featured Banner */}
      <div className="relative min-h-[380px] overflow-hidden rounded-2xl border border-[#34343F] bg-[#252530] md:min-h-[420px]">

        {/* Background Image */}
        <Image
          src={currentManga.image}
          alt={currentManga.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover object-center transition-all duration-700"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#17171D] via-[#17171D]/90 to-[#17171D]/20" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#17171D]/80 via-transparent to-transparent" />


        {/* Content */}
        <div className="relative z-10 flex min-h-[380px] items-center p-6 md:min-h-[420px] md:p-10">

          <div className="max-w-xl">

            {/* Featured Badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#F04427]/15 px-3 py-1.5 text-xs font-semibold text-[#F04427]">

              <Star size={14} fill="currentColor" />

              FEATURED STORY

            </div>


            {/* Manga Type */}
            <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#F5A623]">
              {currentManga.type}
            </p>


            {/* Manga Title */}
            <h1 className="mb-4 text-3xl font-bold leading-tight text-white md:text-5xl">

              {currentManga.title}

            </h1>


            {/* Rating and Status */}
            <div className="mb-5 flex flex-wrap items-center gap-4 text-sm">

              <div className="flex items-center gap-1 text-[#F5A623]">

                <Star size={16} fill="currentColor" />

                <span className="font-semibold">
                  {currentManga.rating}
                </span>

              </div>

              <span className="text-gray-400">
                {currentManga.status}
              </span>

              <span className="text-gray-400">
                Chapter {currentManga.chapter}
              </span>

            </div>


            {/* Genres */}
            <div className="mb-5 flex flex-wrap gap-2">

              {currentManga.genre.map((genre) => (

                <span
                  key={genre}
                  className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-gray-200"
                >
                  {genre}
                </span>

              ))}

            </div>


            {/* Description */}
            <p className="mb-7 max-w-lg text-sm leading-7 text-gray-300 md:text-base">

              {currentManga.featuredDescription}

            </p>


            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">

              <Link
                href={`/manga/${currentManga.id}`}
                className="flex items-center gap-2 rounded-lg bg-[#F04427] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d9361d]"
              >

                <BookOpen size={18} />

                Read Now

              </Link>


              <button
                type="button"
                className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >

                <Bookmark size={18} />

                Add to Library

              </button>

            </div>

          </div>

        </div>


        {/* Carousel Indicators */}
        <div className="absolute bottom-5 right-6 z-20 flex items-center gap-2 md:right-10">

          {featuredManga.map((manga, index) => (

            <button
              key={manga.id}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show ${manga.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-8 bg-[#F04427]"
                  : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />

          ))}

        </div>

      </div>

    </section>
  );
}