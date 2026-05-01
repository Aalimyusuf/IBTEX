import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import Auth from "./pages/Auth";

const App = () => {
  return (
    <main className="overflow-x-hidden bg-white text-dark">

      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>

    </main>
  );
};

export default App;