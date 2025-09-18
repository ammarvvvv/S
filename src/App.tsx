import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import AbayasPage from "./pages/AbayasPage";
import NiqabPage from "./pages/NiqabPage";
import ScarvesPage from "./pages/ScarvesPage";
import CapesPage from "./pages/CapesPage";
import ReviewPage from "./pages/ReviewPage";

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <main style={{ minHeight: "80vh", padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/abayas" element={<AbayasPage />} />
          <Route path="/niqab" element={<NiqabPage />} />
          <Route path="/scarves" element={<ScarvesPage />} />
          <Route path="/capes" element={<CapesPage />} />
          <Route path="/review/:collection/:id" element={<ReviewPage />} />
          {/* Optionally add a 404 page here */}
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;