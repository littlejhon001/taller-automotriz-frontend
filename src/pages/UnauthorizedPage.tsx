import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4rem', gap: '1rem' }}>
      <h1>403 — Sin permisos</h1>
      <p>No tienes acceso a esta sección.</p>
      <Link to="/admin/dashboard">Volver al dashboard</Link>
    </div>
  );
}
