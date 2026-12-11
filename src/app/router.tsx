import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import HomePage from "../features/home/HomePage";
import ExplorePage from "../features/explore/ExplorePage";
import MyLibraryPage from "../features/library/MyLibraryPage";
import FavoritesPage from "../features/favorites/FavoritesPage";
import SettingsPage from "../features/settings/SettingsPage";
import WikiPage from "../features/wiki/WikiPage";
import CategoryPage from "../features/wiki/CategoryPage";
import ItemDetailsPage from "../features/wiki/ItemDetailsPage";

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
        path: "/library",
        element: <MyLibraryPage />,
      },
      {
        path: "/favorites",
        element: <FavoritesPage />,
      },
      {
        path: "/settings",
        element: <SettingsPage />,
      },
      {
        path: "/wiki/:wikiId",
        element: <WikiPage />,
      },
      {
        path: "/wiki/:wikiId/:category",
        element: <CategoryPage />,
      },
      {
        path: "/wiki/:wikiId/:category/:itemId",
        element: <ItemDetailsPage />,
      },
    ],
  },
]);
