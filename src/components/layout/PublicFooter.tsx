import { Link } from 'react-router-dom';
import s from './PublicFooter.module.css';
import storeLogo from '../../assets/store_logo.png';

export default function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={s.footer}>
      <div className={s.inner}>

        {/* ── Brand ─────────────────────────────────────────── */}
        <div>
          <Link to="/" className={s.brand}>
            <img src={storeLogo} alt="AutoWork Pro" width={38} height={38} />
            <span className={s.brandName}>AutoWork Pro</span>
          </Link>
          <p className={s.tagline}>
            Tu destino premium en repuestos automotrices y servicios mecánicos de calidad.
            Más de 25 años atendiendo vehículos de todas las marcas.
          </p>
        </div>

        {/* ── Quick Links ───────────────────────────────────── */}
        <div>
          <h4 className={s.colTitle}>Información</h4>
          <ul className={s.list}>
            <li><a href="#">Términos de servicio</a></li>
            <li><a href="#">Política de privacidad</a></li>
            <li><a href="#">Centro de devoluciones</a></li>
            <li><a href="#">Programa mayorista</a></li>
          </ul>
        </div>

        {/* ── Services ──────────────────────────────────────── */}
        <div>
          <h4 className={s.colTitle}>Servicios</h4>
          <ul className={s.list}>
            <li><a href="#">Diagnóstico computarizado</a></li>
            <li><a href="#">Frenos y suspensión</a></li>
            <li><a href="#">Sistema eléctrico</a></li>
            <li><a href="#">Pintura y carrocería</a></li>
            <li><Link to="/tienda">Tienda de repuestos</Link></li>
          </ul>
        </div>

        {/* ── Newsletter ────────────────────────────────────── */}
        <div>
          <h4 className={s.colTitle}>Novedades</h4>
          <p className={s.newsletterDesc}>
            Suscríbete para recibir ofertas y consejos de mantenimiento directamente en tu correo.
          </p>
          <div className={s.newsletterForm}>
            <input
              type="email"
              className={s.newsletterInput}
              placeholder="tu@correo.com"
            />
            <button className={s.newsletterBtn}>Suscribir</button>
          </div>
        </div>

      </div>

      {/* ── Bottom bar ────────────────────────────────────────── */}
      <div className={s.bottom}>
        <p className={s.copy}>
          © {year} AutoWork Pro — Todos los derechos reservados.
        </p>
        <Link to="/login" className={s.adminLink}>
          Acceso administración
        </Link>
      </div>
    </footer>
  );
}
