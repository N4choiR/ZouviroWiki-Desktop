import { useEffect } from "react";
import MainLayout from "../components/layout/MainLayout";
import { useAppStore } from "../stores/app.store";

function App() {
  const theme = useAppStore((state) => state.theme);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const isDark = theme === "dark" || (theme === "system" && media.matches);

      document.documentElement.classList.toggle("dark", isDark);
      document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    };

    applyTheme();

    if (theme === "system") {
      media.addEventListener("change", applyTheme);

      return () => media.removeEventListener("change", applyTheme);
    }
  }, [theme]);

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Welcome to ZouviroWiki
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Explore, install, and manage your favorite game wikis.
          </p>
        </div>

        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center dark:border-gray-700 dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Your wiki workspace
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Discover available wikis and build your personal library.
          </p>
        </div>
      </div>
    </MainLayout>
  );
}

export default App;
