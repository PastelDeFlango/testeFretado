import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MapScreen from "./pages/MapScreen";
import HorariosScreen from "./pages/HorariosScreen";
import AlertasScreen from "./pages/AlertasScreen";
import NavTabs from "./components/NavTabs";

export default function App() {
  return (
    <Router>
      <NavTabs />
      <Routes>
        <Route path="/" element={<MapScreen />} />
        <Route path="/horarios" element={<HorariosScreen />} />
        <Route path="/alertas" element={<AlertasScreen />} />
      </Routes>
    </Router>
  );
}