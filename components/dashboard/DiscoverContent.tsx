
"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import {
  Search,
  SlidersHorizontal,
  X,
  LayoutGrid,
  Star,
} from "lucide-react";

import MangaCard from "@/components/manga/MangaCard";
import { mangaData } from "@/data/manga";

export default function DiscoverContent() {
  const searchParams = useSearchParams();

  const initialGenre = searchParams.get("genre") || "";

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState(initialGenre);
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("rating");

  const genres = [
    "All",
    "Action",
    "Adventure",
    "Fantasy",
    "Romance",
    "Horror",
    "Comedy",
    "Drama",
  ];

  const filteredManga = useMemo(() => {
    let results = [...mangaData];

    // Search by title
    if (search.trim()) {
      results = results.filter((manga) =>
        manga.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by genre
    if (genre && genre !== "All") {
      results = results.filter((manga) =>
        manga.genre.includes(genre)
      );
    }

    // Filter by type
    if (type !== "All") {
      results = results.filter((manga) => manga.type === type);
    }

    // Filter by status
    if (status !== "All") {
      results = results.filter((manga) => manga.status === status);
    }

    // Sort results
    if (sort === "rating") {
      results.sort((a, b) => b.rating - a.rating);
    } else if (sort === "title") {
      results.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "chapter") {
      results.sort((a, b) => b.chapter - a.chapter);
    }

    return results;
  }, [search, genre, type, status, sort]);

  const clearFilters = () => {
    setSearch("");
    setGenre("");
    setType("All");
    setStatus("All");
    setSort("rating");
  };

  return (
    <div className="mx-auto max-w-7xl">

      {/* Page Heading */}
      <div className="mb-8">
        <p className="mb-2 text-xl font-semibold uppercase tracking-[3px] text-[#F04427]">
          AJAHZ Manga Collection
        </p>

        <h1 className="text-3xl font-bold text-white md:text-4xl">
          Discover Manga
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Explore thousands of stories and find your next favorite.
        </p>
      </div>

      {/* Search */}
      <div className="mb-6 flex items-center gap-3 rounded-xl border border-[#34343F] bg-[#252530] px-4 py-3">
        <Search size={20} className="text-gray-500" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search manga titles..."
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="text-gray-400 hover:text-white"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="mb-8 rounded-xl border border-[#34343F] bg-[#252530] p-5">

        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-[#F04427]" />
            <h2 className="font-semibold">Filters</h2>
          </div>

          <button
            onClick={clearFilters}
            className="text-xs text-[#F04427] hover:text-[#F5A623]"
          >
            Clear all
          </button>
        </div>

        {/* Genre Filter */}
        <div className="mb-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Genre
          </p>

          <div className="flex flex-wrap gap-2">
            {genres.map((item) => (
              <button
                key={item}
                onClick={() => setGenre(item === "All" ? "" : item)}
                className={`rounded-lg border px-3 py-2 text-xs transition ${
                  (item === "All" && !genre) || genre === item
                    ? "border-[#F04427] bg-[#F04427] text-white"
                    : "border-[#34343F] bg-[#202027] text-gray-400 hover:border-[#F04427] hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Type and Status Filters */}
        <div className="grid gap-5 sm:grid-cols-2">

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
              Content Type
            </label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg border border-[#34343F] bg-[#202027] px-3 py-3 text-sm text-white outline-none focus:border-[#F04427]"
            >
              <option value="All">All Types</option>
              <option value="Manga">Manga</option>
              <option value="Manhwa">Manhwa</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
              Reading Status
            </label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-lg border border-[#34343F] bg-[#202027] px-3 py-3 text-sm text-white outline-none focus:border-[#F04427]"
            >
              <option value="All">All Status</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

        </div>
      </div>

      {/* Results Heading and Sorting */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h2 className="text-lg font-bold text-white">
            Manga Collection
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            {filteredManga.length} manga found
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Star size={16} className="text-[#F5A623]" />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-[#34343F] bg-[#252530] px-3 py-2 text-xs text-white outline-none focus:border-[#F04427]"
          >
            <option value="rating">Highest Rated</option>
            <option value="title">Title: A to Z</option>
            <option value="chapter">Most Chapters</option>
          </select>
        </div>

      </div>

      {/* Manga Grid */}
      {filteredManga.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {filteredManga.map((manga) => (
            <MangaCard key={manga.id} manga={manga} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-[#34343F] bg-[#252530] p-8 text-center">

          <LayoutGrid size={40} className="mb-4 text-gray-600" />

          <h3 className="text-lg font-semibold text-white">
            No manga found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Try changing your search or filters.
          </p>

          <button
            onClick={clearFilters}
            className="mt-5 rounded-lg bg-[#F04427] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d9361d]"
          >
            Reset Filters
          </button>

        </div>
      )}

    </div>
  );
}
