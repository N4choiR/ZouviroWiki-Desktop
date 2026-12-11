import { useNavigate } from "react-router-dom";
import { Compass, Library, Trash2, ExternalLink } from "lucide-react";
import { useWikiStore } from "../../stores/wiki.store";

function MyLibraryPage() {
  const installedWikis = useWikiStore((state) => state.installedWikis);
  const removeWiki = useWikiStore((state) => state.removeWiki);
  const navigate = useNavigate();

  const handleUninstall = (id: string, name: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to uninstall ${name}?`
    );

    if (confirmed) {
      removeWiki(id);
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400">
          <Library size={18} />
          <span className="font-medium">Your Collection</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          My Library
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Manage and access your installed game wikis.
        </p>
      </div>

      {installedWikis.length === 0 ? (
        <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center dark:border-gray-700 dark:bg-gray-900">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800">
            <Library size={30} className="text-gray-400 dark:text-gray-500" />
          </div>

          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Your library is empty
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
            You haven't installed any game wikis yet. Explore the available
            games and start building your collection.
          </p>

          <button
            onClick={() => navigate("/explore")}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            <Compass size={17} />
            Explore Games
          </button>
        </div>
      ) : (
        <>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Installed Wikis
            </h2>

            <span className="text-sm text-gray-500 dark:text-gray-400">
              {installedWikis.length} {installedWikis.length === 1 ? "wiki" : "wikis"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {installedWikis.map((wiki) => (
              <article
                key={wiki.id}
                className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={wiki.icon}
                    alt={`${wiki.name} icon`}
                    className="h-12 w-12 rounded-xl object-cover"
                  />

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-gray-900 dark:text-gray-100">
                      {wiki.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Version {wiki.version}
                    </p>
                  </div>
                </div>

                <p className="mt-4 line-clamp-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {wiki.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
                  <span className="text-xs font-medium text-green-600 dark:text-green-400">
                    Installed
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/wiki/${wiki.id}`)}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      <ExternalLink size={14} />
                      Open Wiki
                    </button>

                    <button
                      onClick={() => handleUninstall(wiki.id, wiki.name)}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-500/10"
                    >
                      <Trash2 size={14} />
                      Uninstall
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default MyLibraryPage;


