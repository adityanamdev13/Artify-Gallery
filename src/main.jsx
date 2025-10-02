import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { FavoritesProvider } from './context/Favorites.jsx';

ReactDOM.createRoot(document.getElementById("root")).render(

    <FavoritesProvider>
    <App />
  </FavoritesProvider>
);
