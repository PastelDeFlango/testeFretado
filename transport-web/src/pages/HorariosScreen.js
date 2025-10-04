import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:4000";

export default function HorariosScreen() {
  const [schedules, setSchedules] = useState([]);
  const [lines, setLines] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [sRes, lRes] = await Promise.all([
        axios.get(`${API_BASE}/api/schedules`),
        axios.get(`${API_BASE}/api/lines`)
      ]);
      setSchedules(sRes.data);
      setLines(lRes.data);
    } catch (e) {
      console.log(e.message);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Próximos Horários</h2>
      <ul>
        {schedules.map(s => {
          const line = lines.find(l => l.id === s.lineId);
          const dep = new Date(s.departure);
          return (
            <li key={s.id}>
              {line ? line.name : s.lineId} - {dep.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}
            </li>
          );
        })}
      </ul>
    </div>
  );
}