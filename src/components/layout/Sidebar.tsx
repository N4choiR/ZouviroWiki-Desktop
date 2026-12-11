import {
  Compass,
  Library,
  Star,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppStore } from "../../stores/app.store";
import zouviroLogo from "../../assets/zouviro-logo.webp";

function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  const navigate = useNavigate();
  const location = useLocation();

  const navigation = [
    { label: "Explore", icon: Compass, path: "/explore" },
    { label: "My Library", icon: Library, path: "/library" },
    { label: "Favorites", icon: Star, path: "/favorites" },
  ];

  const isSettingsActive = location.pathname === "/settings";

  return (
    <aside
      className={`flex h-screen shrink-0 flex-col border-r border-gray-200 bg-white transition-all duration-200 dark:border-gray-800 dark:bg-gray-900 ${
        sidebarCollapsed ? "w-20" : "w-64"
      }`}
    >
      <div
        className={`flex shrink-0 items-center border-b border-gray-200 dark:border-gray-800 ${
          sidebarCollapsed
            ? "h-20 flex-col justify-center gap-2 px-2"
            : "h-16 justify-between px-5"
        }`}
      >
        <div className={`flex min-w-0 items-center gap-3 overflow-hidden ${sidebarCollapsed ? "w-full justify-center" : ""}`}>
          <img
            src={zouviroLogo}
            alt="ZouviroWiki"
            className="h-9 w-9 shrink-0 rounded-xl"
          />

          {!sidebarCollapsed && (
            <span className="whitespace-nowrap text-lg font-semibold text-gray-900 dark:text-gray-100">
              ZouviroWiki
            </span>
          )}
        </div>

        <button
          onClick={toggleSidebar}
          className="flex shrink-0 items-center justify-center rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          aria-label="Toggle sidebar"
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {sidebarCollapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {!sidebarCollapsed && (
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Workspace
          </p>
        )}

        {navigation.map(({ label, icon: Icon, path }) => {
          const isActive = path !== undefined && location.pathname === path;

          return (
            <button
              key={label}
              onClick={path ? () => navigate(path) : undefined}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
              } ${sidebarCollapsed ? "mx-auto h-10 w-10 justify-center p-0" : "w-full gap-3 px-3 py-2.5"}`}
              title={sidebarCollapsed ? label : undefined}
            >
              <Icon size={19} className="shrink-0" />
              {!sidebarCollapsed && <span>{label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-gray-200 p-3 dark:border-gray-800">
        <button
          onClick={() => navigate("/settings")}
          aria-current={isSettingsActive ? "page" : undefined}
          className={`flex items-center rounded-lg text-sm font-medium transition-colors ${
            isSettingsActive
              ? "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white"
              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          } ${sidebarCollapsed ? "mx-auto h-10 w-10 justify-center p-0" : "w-full gap-3 px-3 py-2.5"}`}
          title={sidebarCollapsed ? "Settings" : undefined}
        >
          <Settings size={19} className="shrink-0" />
          {!sidebarCollapsed && <span>Settings</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;



