import Link from 'next/link';

export default function NavBar() {
  return (
    <nav style={{ marginBottom: '20px' }}>
      <Link href="/dashboard" style={{ marginRight: '15px' }}>Dashboard</Link>
      <Link href="/parties" style={{ marginRight: '15px' }}>Clientes/Proveedores</Link>
      <Link href="/fx" style={{ marginRight: '15px' }}>FX</Link>
      <Link href="/payments" style={{ marginRight: '15px' }}>Pagos</Link>
      <Link href="/receipts" style={{ marginRight: '15px' }}>Cobros</Link>
      <Link href="/cheques">Cheques</Link>
    </nav>
  );
}