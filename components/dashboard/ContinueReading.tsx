import MangaCard from "@/components/manga/MangaCard";

import { mangaData } from "@/data/manga";

export default function ContinueReading() {

  const continueReading = mangaData.slice(0, 3);

  return (

    <section className="mb-12">

      {/* Section Header */}

      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Continue Reading
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Pick up where you left off.
          </p>

        </div>

        <button className="text-sm text-gray-400 transition hover:text-[#F04427]">
          See all
        </button>

      </div>


      {/* Manga Cards */}

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3">

        {continueReading.map((manga) => (

          <MangaCard
            key={manga.id}
            manga={manga}
          />

        ))}

      </div>

    </section>

  );
}