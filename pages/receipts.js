import { useState } from 'react';
import { createReceipt } from '../lib/api';
import NavBar from '../components/NavBar';

export default function ReceiptsPage() {
  const [form, setForm] = useState({
    date: new Date().toISOString().substring(0, 16),
    party_name: '',
    currency: 'ARS',
    gross_amount: 0,
    commission_percentage: 0,
    commission_amount: 0,
    expenses_amount: 0,
    payment_method: 'efectivo',
    notes: ''
  });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        gross_amount: parseFloat(form.gross_amount),
        commission_percentage: form.commission_percentage ? parseFloat(form.commission_percentage) : undefined,
        commission_amount: form.commission_amount ? parseFloat(form.commission_amount) : undefined,
        expenses_amount: form.expenses_amount ? parseFloat(form.expenses_amount) : undefined,
        date: new Date(form.date).toISOString()
      };
      const data = await createReceipt(payload);
      setMessage(`Cobro registrado (ID ${data.operation_id}, neto recibido ${data.net_received})`);
      setError(null);
    } catch (err) {
      setError(err.message);
      setMessage(null);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <NavBar />
      <h2>Registrar Cobro</h2>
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
          <label>Moneda:</label>
          <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
            <option value="ARS">ARS</option>
            <option value="USD">USD</option>
          </select>
        </div>
        <div>
          <label>Monto bruto:</label>
          <input type="number" value={form.gross_amount} onChange={(e) => setForm({ ...form, gross_amount: e.target.value })} required />
        </div>
        <div>
          <label>Comisión (%):</label>
          <input type="number" value={form.commission_percentage} onChange={(e) => setForm({ ...form, commission_percentage: e.target.value, commission_amount: 0 })} />
        </div>
        <div>
          <label>Comisión fija:</label>
          <input type="number" value={form.commission_amount} onChange={(e) => setForm({ ...form, commission_amount: e.target.value, commission_percentage: 0 })} />
        </div>
        <div>
          <label>Gastos:</label>
          <input type="number" value={form.expenses_amount} onChange={(e) => setForm({ ...form, expenses_amount: e.target.value })} />
        </div>
        <div>
          <label>Medio de pago:</label>
          <input type="text" value={form.payment_method} onChange={(e) => setForm({ ...form, payment_method: e.target.value })} />
        </div>
        <div>
          <label>Notas:</label>
          <input type="text" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}