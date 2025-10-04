import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:4000";

export default function MapScreen() {
  const [points, setPoints] = useState([]);
  const [buses, setBuses] = useState([]);

  useEffect(() => {
    fetchAll();
    const id = setInterval(fetchAll, 3000);
    return () => clearInterval(id);
  }, []);

  async function fetchAll() {
    try {
      const [pRes, bRes] = await Promise.all([
        axios.get(`${API_BASE}/api/points`),
        axios.get(`${API_BASE}/api/buses`)
      ]);
      setPoints(pRes.data);
      setBuses(bRes.data);
    } catch (e) {
      console.log("Erro fetch", e.message);
    }
  }

  return (
    <div style={{ position: "relative", width: "100%", height: "90vh" }}>
      <img src="/map.png" alt="Mapa" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      {points.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.x*100}%`,
          top: `${p.y*100}%`,
          transform: "translate(-50%, -50%)",
          color: "blue"
        }}>●</div>
      ))}
      {buses.map(b => (
        <div key={b.id} style={{
          position: "absolute",
          left: `${b.x*100}%`,
          top: `${b.y*100}%`,
          transform: "translate(-50%, -50%)",
          fontSize: "20px"
        }}>🚌</div>
      ))}
    </div>
  );
}