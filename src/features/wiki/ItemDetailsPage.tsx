import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { useWikiStore } from "../../stores/wiki.store";
import {
  getContentById,
  getContentImagePath,
} from "./data/wiki-content";
import type { GameContent, WikiCategory } from "./types";

const validCategories: WikiCategory[] = [
  "map",
  "weapon",
  "rank",
  "guide",
];

function ItemDetailsPage() {
  const { wikiId, category, itemId } = useParams();
  const navigate = useNavigate();

  const wiki = useWikiStore((state) =>
    state.installedWikis.find((item) => item.id === wikiId)
  );

  const [item, setItem] = useState<GameContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isValidCategory = validCategories.includes(
    category as WikiCategory
  );

  useEffect(() => {
    let cancelled = false;

    async function loadItem() {
      if (wikiId !== "counter-strike-2" || !isValidCategory || !itemId) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const result = await getContentById(itemId);

        if (!cancelled) {
          if (result && result.category === category) {
            setItem(result);
          } else {
            setItem(null);
          }
        }
      } catch {
        if (!cancelled) {
          setError("Failed to load item details.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadItem();

    return () => {
      cancelled = true;
    };
  }, [wikiId, category, itemId, isValidCategory]);

  const backToCategory = () =>
    navigate(`/wiki/${wikiId}/${category}`);

  if (!wiki || !isValidCategory) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center text-center">
        <Gamepad2 size={40} className="mb-4 text-gray-400" />
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Page Not Found
        </h1>
        <button
          onClick={() => navigate("/library")}
          className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Back to My Library
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <button
        onClick={backToCategory}
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
      >
        <ArrowLeft size={17} />
        Back to {category}
      </button>

      {loading && (
        <p className="py-16 text-center text-sm text-gray-500 dark:text-gray-400">
          Loading item details...
        </p>
      )}

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && !item && (
        <div className="flex min-h-64 flex-col items-center justify-center text-center">
          <Gamepad2 size={40} className="mb-4 text-gray-400" />
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Item Not Found
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            This item does not exist in the selected category.
          </p>
          <button
            onClick={backToCategory}
            className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Back to Category
          </button>
        </div>
      )}

      {!loading && !error && item && (
        <>
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
            {item.image && (
              <img
                src={getContentImagePath(item.image)}
                alt={item.title.en}
                className="max-h-[420px] w-full bg-gray-100 object-cover dark:bg-gray-800"
              />
            )}

            <div className="p-6 sm:p-8">
              <p className="text-sm font-medium capitalize text-blue-600 dark:text-blue-400">
                {item.category}
              </p>

              <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
                {item.title.en}
              </h1>

              <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">
                {item.description.en}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {Object.keys(item.fields).length > 0 && (
            <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-5 text-lg font-semibold text-gray-900 dark:text-gray-100">
                Details
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Object.entries(item.fields).map(([key, value]) => (
                  <div
                    key={key}
                    className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800/60"
                  >
                    <p className="text-xs font-medium capitalize text-gray-500 dark:text-gray-400">
                      {key.replace(/_/g, " ")}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default ItemDetailsPage;


