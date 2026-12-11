import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import HomePage from "../features/home/HomePage";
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
        path: "/settings",
        element: <SettingsPage />,
      },
    ],
  },
]);
