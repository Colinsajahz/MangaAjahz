"use client";

import { useState } from "react";

import {
  Search,
  SlidersHorizontal,
  X,
  Star,
} from "lucide-react";

import { mangaData } from "@/data/manga";

const genres = [
  "Action",
  "Adventure",
  "Fantasy",
  "Romance",
  "Horror",
  "Comedy",
];

export default function MangaSearch() {

  const [search, setSearch] = useState("");

  const [showFilter, setShowFilter] = useState(false);

  const [selectedGenre, setSelectedGenre] = useState("");

  const [selectedStatus, setSelectedStatus] = useState("");

  // Filter Manga
  const filteredManga = mangaData.filter((manga) => {

    const matchesSearch = manga.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre = selectedGenre
      ? manga.genre.includes(selectedGenre)
      : true;

    const matchesStatus = selectedStatus
      ? manga.status === selectedStatus
      : true;

    return (
      matchesSearch &&
      matchesGenre &&
      matchesStatus
    );

  });

  return (

    <div className="relative mb-10">

      {/* Search Input */}

      <div className="flex items-center gap-3 rounded-full border border-[#34343F] bg-[#252530] px-5 py-4">

        <Search
          size={22}
          className="shrink-0 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search manga, manhwa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
        />

        {search && (

          <button onClick={() => setSearch("")}>
            <X size={18} className="text-gray-400" />
          </button>

        )}

        <button
          onClick={() => setShowFilter(!showFilter)}
          className={`flex items-center gap-2 rounded-full px-4 py-2 transition ${
            showFilter
              ? "bg-[#F04427] text-white"
              : "bg-[#34343F] text-gray-300 hover:bg-[#454550]"
          }`}
        >

          <SlidersHorizontal size={18} />

          <span className="hidden sm:block text-sm">
            Filter
          </span>

        </button>

      </div>


      {/* Filter Dropdown */}

      {showFilter && (

        <div className="absolute right-0 top-16 z-40 w-full max-w-sm rounded-2xl border border-[#34343F] bg-[#252530] p-5 shadow-2xl">

          <div className="mb-5 flex items-center justify-between">

            <h3 className="font-bold text-white">
              Filter Manga
            </h3>

            <button onClick={() => setShowFilter(false)}>
              <X size={19} className="text-gray-400" />
            </button>

          </div>


          {/* Genre Filter */}

          <div className="mb-6">

            <h4 className="mb-3 text-sm font-semibold text-gray-300">
              Genres
            </h4>

            <div className="flex flex-wrap gap-2">

              {genres.map((genre) => (

                <button
                  key={genre}
                  onClick={() =>
                    setSelectedGenre(
                      selectedGenre === genre ? "" : genre
                    )
                  }
                  className={`rounded-lg border px-3 py-2 text-xs transition ${
                    selectedGenre === genre
                      ? "border-[#F04427] bg-[#F04427] text-white"
                      : "border-[#34343F] text-gray-400 hover:text-white"
                  }`}
                >
                  {genre}
                </button>

              ))}

            </div>

          </div>


          {/* Status Filter */}

          <div className="mb-6">

            <h4 className="mb-3 text-sm font-semibold text-gray-300">
              Publication Status
            </h4>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full rounded-lg border border-[#34343F] bg-[#202027] p-3 text-sm text-white outline-none"
            >

              <option value="">All Status</option>

              <option value="Ongoing">Ongoing</option>

              <option value="Completed">Completed</option>

            </select>

          </div>


          {/* Reset Filters */}

          <button
            onClick={() => {
              setSelectedGenre("");
              setSelectedStatus("");
              setSearch("");
            }}
            className="w-full rounded-lg bg-[#F04427] py-3 text-sm font-semibold text-white transition hover:bg-[#d93820]"
          >
            Reset Filters
          </button>

        </div>

      )}


      {/* Search Results */}

      {(search || selectedGenre || selectedStatus) && (

        <div className="mt-5 rounded-xl border border-[#34343F] bg-[#202027] p-5">

          <div className="mb-4 flex items-center justify-between">

            <h3 className="font-semibold text-white">
              Search Results
            </h3>

            <span className="text-xs text-gray-400">
              {filteredManga.length} results
            </span>

          </div>


          {filteredManga.length > 0 ? (

            <div className="grid gap-3 sm:grid-cols-2">

              {filteredManga.map((manga) => (

                <div
                  key={manga.id}
                  className="flex items-center justify-between rounded-lg bg-[#252530] p-3"
                >

                  <div>

                    <h4 className="text-sm font-semibold text-white">
                      {manga.title}
                    </h4>

                    <p className="mt-1 text-xs text-gray-400">
                      {manga.type} • {manga.status}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {manga.genre.join(", ")}
                    </p>

                  </div>

                  <div className="flex items-center gap-1 text-yellow-400">

                    <Star size={14} fill="currentColor" />

                    <span className="text-xs">
                      {manga.rating}
                    </span>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <p className="py-5 text-center text-sm text-gray-400">
              No manga found. Try another search.
            </p>

          )}

        </div>

      )}

    </div>

  );

}