import Image from "next/image";

const recommendations = [
  {
    title: "Hunter x Hunter",
    genre: "Shonen",
    image: "/images/manga/hunter-x-hunter.jpg",
  },
  {
    title: "Dragon Ball",
    genre: "Action",
    image: "/images/manga/dragon-ball.jpg",
  },
];

export default function RightSidebar() {
  return (
    <aside className="hidden xl:flex w-[320px] min-h-screen flex-col gap-8 border-l border-[#34343F] bg-[#202027] p-6">

      {/* Upcoming Section */}
      <section>

        <h2 className="text-lg font-bold text-white">
          Upcoming
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Coming soon to MangaVerse.
        </p>

        <div className="mt-5 relative h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-red-900">

          <div className="absolute bottom-0 p-5">
            <span className="text-xs text-white/70">
              FEATURED RELEASE
            </span>

            <h3 className="mt-2 text-xl font-bold text-white">
              New Adventures
            </h3>

            <p className="text-sm text-white/80">
              Coming soon
            </p>
          </div>

        </div>

      </section>

      {/* Discover Section */}
      <section>

        <h2 className="text-lg font-bold text-white">
          Discover
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Explore popular manga.
        </p>

        <div className="mt-5 flex flex-col gap-4">

          {recommendations.map((manga) => (
            <div
              key={manga.title}
              className="group relative h-40 overflow-hidden rounded-2xl bg-[#34343F]"
            >

              <Image
                src={manga.image}
                alt={manga.title}
                fill
                sizes="280px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <div className="absolute bottom-4 left-4">
                <h3 className="font-bold text-white">
                  {manga.title}
                </h3>

                <p className="text-sm text-gray-300">
                  {manga.genre}
                </p>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Recommendation Footer */}
      <section className="mt-auto rounded-xl border border-[#34343F] bg-[#252530] p-4">

        <h3 className="font-semibold text-white">
          Enjoying MangaVerse?
        </h3>

        <p className="mt-2 text-sm text-gray-400">
          Discover new stories and build your personal manga library.
        </p>

      </section>

    </aside>
  );
}