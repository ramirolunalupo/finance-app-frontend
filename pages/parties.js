import { useState, useEffect } from 'react';
import { getParties, createParty } from '../lib/api';
import NavBar from '../components/NavBar';

export default function PartiesPage() {
  const [parties, setParties] = useState([]);
  const [form, setForm] = useState({ name: '', type: 'client' });
  const [error, setError] = useState(null);

  const fetchParties = async () => {
    try {
      const data = await getParties();
      setParties(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchParties();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createParty(form);
      setForm({ name: '', type: 'client' });
      fetchParties();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <NavBar />
      <h2>Clientes/Proveedores</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="client">Cliente</option>
          <option value="supplier">Proveedor</option>
        </select>
        <button type="submit">Agregar</button>
      </form>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Tipo</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {parties.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.type}</td>
              <td>{p.email || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}