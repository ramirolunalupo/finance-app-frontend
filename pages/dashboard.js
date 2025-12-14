import { useState, useEffect } from 'react';
import NavBar from '../components/NavBar';
import { getPosition } from '../lib/api';

export default function Dashboard() {
  const [position, setPosition] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosition() {
      try {
        const data = await getPosition();
        setPosition(data);
      } catch (err) {
        setError(err.message);
      }
    }
    fetchPosition();
  }, []);

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!position) {
    return <p>Cargando…</p>;
  }

  const usdStatus = position.usd_position > 0 ? 'Long' : position.usd_position < 0 ? 'Short' : 'Neutral';

  return (
    <div style={{ padding: '20px' }}>
      <NavBar />
      <h2>Dashboard de posición</h2>
      <p><strong>Posición USD:</strong> {position.usd_position} ({usdStatus})</p>
      <p><strong>Saldo caja ARS:</strong> {position.ars_balance}</p>
    </div>
  );
}