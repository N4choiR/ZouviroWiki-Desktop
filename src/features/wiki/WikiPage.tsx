import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Crosshair,
  Gamepad2,
  Map,
  Package,
} from "lucide-react";
import { useWikiStore } from "../../stores/wiki.store";

const sections = [
  {
    title: "Maps",
    description: "Explore maps, locations, and callouts.",
    icon: Map,
  },
  {
    title: "Weapons",
    description: "Learn about weapons and their statistics.",
    icon: Crosshair,
  },
  {
    title: "Items",
    description: "Discover equipment and in-game items.",
    icon: Package,
  },
  {
    title: "Guides",
    description: "Browse strategies, tips, and tutorials.",
    icon: BookOpen,
  },
];

function WikiPage() {
  const { wikiId } = useParams();
  const navigate = useNavigate();
  const wiki = useWikiStore((state) =>
    state.installedWikis.find((item) => item.id === wikiId)
  );

  if (!wiki) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center text-center">
        <Gamepad2 size={40} className="mb-4 text-gray-400" />
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Wiki Not Found
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          This wiki is not installed or does not exist.
        </p>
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
    <div className="mx-auto max-w-6xl">
      <button
        onClick={() => navigate("/library")}
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
      >
        <ArrowLeft size={17} />
        Back to My Library
      </button>

      <div className="mb-8 overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
          <img
            src={wiki.icon}
            alt={wiki.name}
            className="h-24 w-full rounded-xl object-cover sm:h-28 sm:w-48"
          />
          <div>
            <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
              Game Wiki
            </p>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {wiki.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 dark:text-gray-400">
              {wiki.description}
            </p>
            <span className="mt-3 inline-block text-xs text-green-600 dark:text-green-400">
              Installed · Version {wiki.version}
            </span>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Explore {wiki.name}
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Choose a category to explore.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <article
              key={section.title}
              className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <Icon size={22} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                {section.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                {section.description}
              </p>
              <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">
                Content coming soon
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default WikiPage;
