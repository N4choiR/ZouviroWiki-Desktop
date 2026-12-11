import { useNavigate } from "react-router-dom";
import { Compass, Star } from "lucide-react";

function FavoritesPage() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400">
          <Star size={18} />
          <span className="font-medium">Your Collection</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Favorites
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Keep your favorite wiki content close at hand.
        </p>
      </div>

      <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center dark:border-gray-700 dark:bg-gray-900">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800">
          <Star size={30} className="text-gray-400 dark:text-gray-500" />
        </div>

        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          No favorites yet
        </h2>

        <p className="mt-2 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
          You haven't added anything to your favorites yet. Explore your game
          wikis and save the content you want to find quickly.
        </p>

        <button
          onClick={() => navigate("/explore")}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <Compass size={17} />
          Explore Games
        </button>
      </div>
    </div>
  );
}

export default FavoritesPage;
