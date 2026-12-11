import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import HomePage from "../features/home/HomePage";
import ExplorePage from "../features/explore/ExplorePage";
import SettingsPage from "../features/settings/SettingsPage";

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/explore",
        element: <ExplorePage />,
      },
      {
        path: "/settings",
        element: <SettingsPage />,
      },
    ],
  },
]);
