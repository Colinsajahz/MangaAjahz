import Image from "next/image";
import Link from "next/link";

import {
  Star,
  Bookmark,
} from "lucide-react";

import type { Manga } from "@/data/manga";

interface MangaCardProps {
  manga: Manga;
}

export default function MangaCard({
  manga,
}: MangaCardProps) {

  return (
    <div className="group min-w-0">

      {/* Manga Cover */}

      <Link href={`/manga/${manga.id}`}>

        <div className="relative h-64 overflow-hidden rounded-xl bg-[#252530] sm:h-72">

          <Image
            src={manga.image}
            alt={manga.title}
            fill
            sizes="(max-width: 640px) 50vw, 220px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Image Overlay */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Manga Type */}

          <span className="absolute left-3 top-3 rounded-md bg-[#F04427] px-2 py-1 text-[10px] font-bold uppercase text-white">
            {manga.type}
          </span>

          {/* Rating */}

          <div className="absolute bottom-3 left-3 flex items-center gap-1 text-yellow-400">

            <Star
              size={14}
              fill="currentColor"
            />

            <span className="text-xs font-semibold text-white">
              {manga.rating}
            </span>

          </div>

        </div>

      </Link>

      {/* Manga Information */}

      <div className="mt-3">

        <div className="flex items-start justify-between gap-2">

          <div className="min-w-0">

            <Link href={`/manga/${manga.id}`}>

              <h3 className="truncate font-semibold text-white transition-colors hover:text-[#F04427]">
                {manga.title}
              </h3>

            </Link>

            <p className="mt-1 text-xs text-gray-400">
              Chapter {manga.chapter}
            </p>

          </div>

          <button
            title="Add to library"
            className="shrink-0 text-gray-400 transition hover:text-[#F04427]"
          >
            <Bookmark size={19} />
          </button>

        </div>

        {/* Reading Progress */}

        <div className="mt-3">

          <div className="mb-2 flex justify-between text-[10px] text-gray-400">

            <span>Reading Progress</span>

            <span>{manga.progress}%</span>

          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-[#34343F]">

            <div
              className="h-full rounded-full bg-[#F04427]"
              style={{
                width: `${manga.progress}%`,
              }}
            />

          </div>

        </div>

      </div>

    </div>
  );
}