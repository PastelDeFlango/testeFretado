import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:4000";

export default function AlertasScreen() {
  const [buses, setBuses] = useState([]);

  useEffect(() => {
    fetchBuses();
    const id = setInterval(fetchBuses, 4000);
    return () => clearInterval(id);
  }, []);

  async function fetchBuses() {
    try {
      const res = await axios.get(`${API_BASE}/api/buses`);
      setBuses(res.data);
    } catch (e) {
      console.log(e.message);
    }
  }

  const alerts = buses.filter(b => b.status !== "no_horario");

  return (
    <div style={{ padding: 20 }}>
      <h2>Alertas & Atrasos</h2>
      {alerts.length === 0 ? <p>Sem alertas no momento.</p> : (
        <ul>
          {alerts.map(a => (
            <li key={a.id}>
              Ônibus {a.id}: {a.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}