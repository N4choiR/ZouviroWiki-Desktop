import { Clock3, Gamepad2, Download, Check } from "lucide-react";
import { exploreGames } from "./data/games";
import { useWikiStore } from "../../stores/wiki.store";

function ExplorePage() {
  const installedWikis = useWikiStore((state) => state.installedWikis);
  const addWiki = useWikiStore((state) => state.addWiki);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400">
          <Gamepad2 size={18} />
          <span className="font-medium">Game Wikis</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Explore
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Discover game wikis and find everything you need to know about your
          favorite games.
        </p>
      </div>

      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Available Wikis
        </h2>

        <span className="text-sm text-gray-500 dark:text-gray-400">
          {exploreGames.length} games
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {exploreGames.map((game) => {
          const isAvailable = game.availability === "available";
          const isInstalled = installedWikis.some(
            (wiki) => wiki.id === game.id
          );

          return (
            <article
              key={game.id}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-colors dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img
                  src={game.image}
                  alt={`${game.name} cover`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                <div className="absolute bottom-4 left-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold backdrop-blur-md ${
                      isAvailable
                        ? "bg-green-500/90 text-white"
                        : "bg-gray-900/80 text-gray-200"
                    }`}
                  >
                    {isAvailable ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    ) : (
                      <Clock3 size={13} />
                    )}

                    {isAvailable ? "Available" : "Coming Soon"}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {game.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {game.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
                  <span className="text-xs font-medium text-gray-400 dark:text-gray-500">
                    {isInstalled
                      ? "Installed"
                      : isAvailable
                        ? "Wiki available"
                        : "In development"}
                  </span>

                  {isAvailable ? (
                    <button
                      onClick={() =>
                        addWiki({
                          id: game.id,
                          name: game.name,
                          description: game.description,
                          version: "1.0.0",
                          icon: game.image,
                          status: "available",
                          installedAt: new Date().toISOString(),
                        })
                      }
                      disabled={isInstalled}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                        isInstalled
                          ? "cursor-default bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {isInstalled ? (
                        <>
                          <Check size={16} />
                          Installed
                        </>
                      ) : (
                        <>
                          <Download size={16} />
                          Install Wiki
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">
                      Stay tuned
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default ExplorePage;
