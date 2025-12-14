import { useState } from 'react';
import { createFxOperation } from '../lib/api';
import NavBar from '../components/NavBar';

export default function FxPage() {
  const [form, setForm] = useState({
    date: new Date().toISOString().substring(0, 16),
    party_name: '',
    fx_type: 'buy',
    usd_amount: 0,
    exchange_rate: 0,
    notes: ''
  });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        usd_amount: parseFloat(form.usd_amount),
        exchange_rate: parseFloat(form.exchange_rate),
        date: new Date(form.date).toISOString()
      };
      const data = await createFxOperation(payload);
      setMessage(`Operación registrada (ID ${data.operation_id})`);
      setError(null);
    } catch (err) {
      setError(err.message);
      setMessage(null);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <NavBar />
      <h2>Compras/Ventas de USD</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Fecha y hora:</label>
          <input type="datetime-local" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
        </div>
        <div>
          <label>Contraparte:</label>
          <input type="text" value={form.party_name} onChange={(e) => setForm({ ...form, party_name: e.target.value })} required />
        </div>
        <div>
          <label>Tipo:</label>
          <select value={form.fx_type} onChange={(e) => setForm({ ...form, fx_type: e.target.value })}>
            <option value="buy">Compra de USD</option>
            <option value="sell">Venta de USD</option>
          </select>
        </div>
        <div>
          <label>Monto USD:</label>
          <input type="number" value={form.usd_amount} onChange={(e) => setForm({ ...form, usd_amount: e.target.value })} required />
        </div>
        <div>
          <label>Tipo de cambio:</label>
          <input type="number" value={form.exchange_rate} onChange={(e) => setForm({ ...form, exchange_rate: e.target.value })} required />
        </div>
        <div>
          <label>Observaciones:</label>
          <input type="text" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}