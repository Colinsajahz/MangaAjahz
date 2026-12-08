import Link from "next/link";

import {
  Sword,
  WandSparkles,
  Heart,
  Skull,
  Rocket,
  Laugh,
  Drama,
  Trophy,
} from "lucide-react";

const genres = [
  {
    name: "Action",
    icon: Sword,
    color: "bg-red-500/10 text-red-400",
  },
  {
    name: "Fantasy",
    icon: WandSparkles,
    color: "bg-purple-500/10 text-purple-400",
  },
  {
    name: "Romance",
    icon: Heart,
    color: "bg-pink-500/10 text-pink-400",
  },
  {
    name: "Horror",
    icon: Skull,
    color: "bg-gray-500/10 text-gray-400",
  },
  {
    name: "Sci-Fi",
    icon: Rocket,
    color: "bg-blue-500/10 text-blue-400",
  },
  {
    name: "Comedy",
    icon: Laugh,
    color: "bg-yellow-500/10 text-yellow-400",
  },
  {
    name: "Drama",
    icon: Drama,
    color: "bg-orange-500/10 text-orange-400",
  },
  {
    name: "Adventure",
    icon: Trophy,
    color: "bg-green-500/10 text-green-400",
  },
];

export default function PopularGenres() {
  return (
    <section className="mb-12">

      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold text-white">
            Popular Genres
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Explore stories by category
          </p>
        </div>

        <Link
          href="/discover"
          className="text-sm font-medium text-[#F04427] transition hover:text-[#F5A623]"
        >
          View all
        </Link>

      </div>


      {/* Genre Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

        {genres.map((genre) => {

          const Icon = genre.icon;

          return (
            <Link
              key={genre.name}
              href={`/discover?genre=${encodeURIComponent(genre.name)}`}
              className="group flex items-center gap-3 rounded-xl border border-[#34343F] bg-[#252530] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#F04427]"
            >

              {/* Genre Icon */}
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${genre.color}`}
              >
                <Icon size={21} />
              </div>


              {/* Genre Information */}
              <div>
                <h3 className="font-semibold text-white transition group-hover:text-[#F04427]">
                  {genre.name}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Explore genre
                </p>
              </div>

            </Link>
          );
        })}

      </div>

    </section>
  );
}