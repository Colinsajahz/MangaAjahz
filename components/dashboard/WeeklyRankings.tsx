import Image from "next/image";
import Link from "next/link";

import {
  Star,
  TrendingUp,
} from "lucide-react";

import { mangaData } from "@/data/manga";

export default function WeeklyRankings() {

  // Sort manga by rating
  const rankedManga = [...mangaData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  return (
    <section className="mb-12">

      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold text-white">
            Weekly Rankings
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Top-rated manga this week
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-green-400">

          <TrendingUp size={15} />

          <span>Trending</span>

        </div>

      </div>


      {/* Ranking Container */}
      <div className="overflow-hidden rounded-xl border border-[#34343F] bg-[#252530]">

        {rankedManga.map((manga, index) => (

          <Link
            href={`/manga/${manga.id}`}
            key={manga.id}
            className="flex items-center gap-4 border-b border-[#34343F] p-4 transition last:border-b-0 hover:bg-white/5"
          >

            {/* Ranking Number */}
            <span className="w-6 text-lg font-bold text-gray-500">
              {String(index + 1).padStart(2, "0")}
            </span>


            {/* Manga Cover */}
            <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-md">

              <Image
                src={manga.image}
                alt={manga.title}
                fill
                sizes="48px"
                className="object-cover"
              />

            </div>


            {/* Manga Details */}
            <div className="min-w-0 flex-1">

              <h3 className="truncate font-semibold text-white">
                {manga.title}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {manga.type} • {manga.status}
              </p>

            </div>


            {/* Rating */}
            <div className="flex items-center gap-1 text-sm font-semibold text-[#F5A623]">

              <Star
                size={14}
                fill="currentColor"
              />

              <span>{manga.rating}</span>

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}