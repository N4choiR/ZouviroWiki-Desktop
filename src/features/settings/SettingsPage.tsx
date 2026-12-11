import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useAppStore } from "../../stores/app.store";

const themes = [
  {
    value: "light" as const,
    label: "Light",
    description: "Use the light appearance.",
    icon: Sun,
  },
  {
    value: "dark" as const,
    label: "Dark",
    description: "Use the dark appearance.",
    icon: Moon,
  },
  {
    value: "system" as const,
    label: "System",
    description: "Automatically match your system appearance.",
    icon: Monitor,
  },
];

function SettingsPage() {
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Settings
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Customize your ZouviroWiki experience.
        </p>
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Appearance
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Choose how ZouviroWiki looks on your device.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {themes.map(({ value, label, description, icon: Icon }) => {
            const isSelected = theme === value;

            return (
              <button
                key={value}
                type="button"
                onClick={() => setTheme(value)}
                aria-pressed={isSelected}
                className={`relative flex flex-col items-start rounded-xl border p-5 text-left transition-colors ${
                  isSelected
                    ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-500/10"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:hover:border-gray-600 dark:hover:bg-gray-800"
                }`}
              >
                <div className="mb-4 flex w-full items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                    <Icon size={20} />
                  </div>

                  {isSelected && (
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white">
                      <Check size={15} />
                    </div>
                  )}
                </div>

                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  {label}
                </span>

                <span className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                  {description}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default SettingsPage;
