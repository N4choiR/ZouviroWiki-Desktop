import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Gamepad2, Search } from "lucide-react";
import { useWikiStore } from "../../stores/wiki.store";
import {
  getContentByCategory,
  getContentImagePath,
} from "./data/wiki-content";
import type { GameContent, WikiCategory } from "./types";

const categoryTitles: Record<WikiCategory, string> = {
  map: "Maps",
  weapon: "Weapons",
  rank: "Ranks",
  guide: "Guides",
};

function CategoryPage() {
  const { wikiId, category } = useParams();
  const navigate = useNavigate();

  const wiki = useWikiStore((state) =>
    state.installedWikis.find((item) => item.id === wikiId)
  );

  const [items, setItems] = useState<GameContent[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isValidCategory =
    category === "map" ||
    category === "weapon" ||
    category === "rank" ||
    category === "guide";

  useEffect(() => {
    let cancelled = false;

    async function loadItems() {
      if (!isValidCategory || wikiId !== "counter-strike-2") {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const result = await getContentByCategory(
          category as WikiCategory
        );

        if (!cancelled) {
          setItems(result);
        }
      } catch {
        if (!cancelled) {
          setError("Failed to load category content.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadItems();

    return () => {
      cancelled = true;
    };
  }, [category, wikiId, isValidCategory]);

  if (!wiki || !isValidCategory) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center text-center">
        <Gamepad2 size={40} className="mb-4 text-gray-400" />
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Category Not Found
        </h1>
        <button
          onClick={() => navigate(`/wiki/${wikiId}`)}
          className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Back to Wiki
        </button>
      </div>
    );
  }

  const filteredItems = items.filter((item) => {
    const query = search.trim().toLocaleLowerCase();

    if (!query) return true;

    return [
      item.title.en,
      item.title.fa,
      item.description.en,
      item.description.fa,
      ...item.tags,
    ].some((value) => value.toLocaleLowerCase().includes(query));
  });

  return (
    <div className="mx-auto max-w-6xl">
      <button
        onClick={() => navigate(`/wiki/${wikiId}`)}
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
      >
        <ArrowLeft size={17} />
        Back to {wiki.name}
      </button>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {categoryTitles[category as WikiCategory]}
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          {items.length} items available in {wiki.name}.
        </p>
      </div>

      <div className="relative mb-6">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={`Search ${categoryTitles[category as WikiCategory].toLowerCase()}...`}
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition-colors focus:border-blue-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
        />
      </div>

      {loading && (
        <p className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
          Loading content...
        </p>
      )}

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && filteredItems.length === 0 && (
        <p className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
          No items found.
        </p>
      )}

      {!loading && !error && filteredItems.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                navigate(`/wiki/${wikiId}/${category}/${item.id}`)
              }
              className="overflow-hidden rounded-xl border border-gray-200 bg-white text-left transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-700"
            >
              {item.image && (
                <img
                  src={getContentImagePath(item.image)}
                  alt={item.title.en}
                  className="h-44 w-full bg-gray-100 object-cover dark:bg-gray-800"
                  loading="lazy"
                />
              )}

              <div className="p-5">
                <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                  {item.title.en}
                </h2>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {item.description.en}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-blue-50 px-2 py-1 text-xs text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryPage;


