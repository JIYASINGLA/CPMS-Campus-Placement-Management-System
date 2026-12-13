import React from "react";
import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Auth from "./pages/Auth";

import { PlacementProvider } from "./context/PlacementContext";

function App() {
  return (
    <PlacementProvider>
      <Routes>

        {/* =========================
            PUBLIC PAGES
        ========================= */}
        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<Auth />}
        />

      </Routes>
    </PlacementProvider>
  );
}

export default App;