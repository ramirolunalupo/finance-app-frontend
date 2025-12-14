import { useState, useEffect } from 'react';
import { listCheques, createChequeBuy } from '../lib/api';
import NavBar from '../components/NavBar';

export default function ChequesPage() {
  const [cheques, setCheques] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [form, setForm] = useState({
    date: new Date().toISOString().substring(0, 16),
    party_name: '',
    currency: 'ARS',
    bank: '',
    number: '',
    nominal_amount: 0,
    due_date: '',
    interest_rate: 0,
    interest_base: 365,
    commissions_amount: 0,
    expenses_amount: 0
  });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const fetchCheques = async (status) => {
    try {
      const data = await listCheques(status);
      setCheques(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchCheques(statusFilter);
  }, [statusFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        nominal_amount: parseFloat(form.nominal_amount),
        interest_rate: parseFloat(form.interest_rate),
        commissions_amount: form.commissions_amount ? parseFloat(form.commissions_amount) : undefined,
        expenses_amount: form.expenses_amount ? parseFloat(form.expenses_amount) : undefined,
        date: new Date(form.date).toISOString(),
        due_date: new Date(form.due_date).toISOString()
      };
      const data = await createChequeBuy(payload);
      setMessage(`Cheque registrado (ID ${data.operation_id})`);
      setError(null);
      fetchCheques(statusFilter);
    } catch (err) {
      setError(err.message);
      setMessage(null);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <NavBar />
      <h2>Cheques</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ marginBottom: '20px' }}>
        <label>Filtrar por estado:</label>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Todos</option>
          <option value="pending">Pendiente</option>
          <option value="accredited">Acreditado</option>
          <option value="expired">Vencido</option>
          <option value="rejected">Rechazado</option>
          <option value="cancelled">Cancelado</option>
        </select>
      </div>
      <table border="1" cellPadding="5" style={{ marginBottom: '20px' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Banco</th>
            <th>Número</th>
            <th>Importe nominal</th>
            <th>Vencimiento</th>
            <th>Neto</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {cheques.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.bank}</td>
              <td>{c.number}</td>
              <td>{c.nominal_amount}</td>
              <td>{c.due_date}</td>
              <td>{c.net_amount}</td>
              <td>{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Comprar cheque</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Fecha de operación:</label>
          <input type="datetime-local" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
        </div>
        <div>
          <label>Cliente:</label>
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
          <label>Banco:</label>
          <input type="text" value={form.bank} onChange={(e) => setForm({ ...form, bank: e.target.value })} required />
        </div>
        <div>
          <label>Número:</label>
          <input type="text" value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} required />
        </div>
        <div>
          <label>Importe nominal:</label>
          <input type="number" value={form.nominal_amount} onChange={(e) => setForm({ ...form, nominal_amount: e.target.value })} required />
        </div>
        <div>
          <label>Vencimiento:</label>
          <input type="date" value={form.due_date} onChange={(e) => setForm({ ...form, due_date: e.target.value })} required />
        </div>
        <div>
          <label>Tasa de interés (% anual):</label>
          <input type="number" value={form.interest_rate} onChange={(e) => setForm({ ...form, interest_rate: e.target.value })} required />
        </div>
        <div>
          <label>Comisiones:</label>
          <input type="number" value={form.commissions_amount} onChange={(e) => setForm({ ...form, commissions_amount: e.target.value })} />
        </div>
        <div>
          <label>Gastos:</label>
          <input type="number" value={form.expenses_amount} onChange={(e) => setForm({ ...form, expenses_amount: e.target.value })} />
        </div>
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}