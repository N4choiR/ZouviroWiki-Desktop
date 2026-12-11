import { useEffect } from "react";
import { Outlet } from "react-router-dom";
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
      <Outlet />
    </MainLayout>
  );
}

export default App;
