import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import s from './PublicHeader.module.css';
import storeLogo from '../../assets/store_logo.png';

interface PublicHeaderProps {
  /** Muestra la barra de búsqueda (ej: en la tienda) */
  showSearch?: boolean;
  /** Muestra el botón de carrito */
  showCart?: boolean;
  cartCount?: number;
}

export default function PublicHeader({
  showSearch = false,
  showCart = false,
  cartCount = 0,
}: PublicHeaderProps) {
  const { pathname } = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className={s.header}>
      <div className={s.inner}>

        {/* ── Brand ─────────────────────────────────────────── */}
        <Link to="/" className={s.brand}>
          <img src={storeLogo} alt="AutoWork Pro" width={42} height={42} />
          <h1 className={s.brandName}>AutoWork Pro</h1>
        </Link>

        {/* ── Search (opcional) ─────────────────────────────── */}
        {showSearch && (
          <div className={s.searchWrap}>
            <span className="material-symbols-outlined" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.2rem' }}>
              search
            </span>
            <input
              type="text"
              className={s.searchInput}
              placeholder="Buscar repuestos por VIN, SKU o nombre…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        )}

        {/* ── Nav + Actions ─────────────────────────────────── */}
        <nav className={s.nav}>
          <ul className={s.navLinks}>
            <li>
              <Link to="/" className={pathname === '/' ? s.active : undefined}>
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/tienda" className={pathname === '/tienda' ? s.active : undefined}>
                Tienda
              </Link>
            </li>
            <li>
              <a href={pathname === '/' ? '#servicios' : '/#servicios'}>Servicios</a>
            </li>
            <li>
              <a href={pathname === '/' ? '#nosotros' : '/#nosotros'}>Nosotros</a>
            </li>
            <li>
              <a href={pathname === '/' ? '#contacto' : '/#contacto'}>Contacto</a>
            </li>
          </ul>

          <div className={s.divider} />

          <div className={s.actions}>
            {/* Carrito (opcional) */}
            {showCart && (
              <button className={s.cartBtn} aria-label="Carrito de compras">
                <span className="material-symbols-outlined">shopping_cart</span>
                {cartCount > 0 && (
                  <span className={s.cartBadge}>{cartCount}</span>
                )}
              </button>
            )}

            {/* Consultar vehículo */}
            <Link
              to="/consulta"
              className={s.consultaBtn}
              style={pathname === '/consulta' ? { display: 'none' } : undefined}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
                directions_car
              </span>
              Consultar OT
            </Link>

            {/* Login */}
            <Link to="/login" className={s.loginBtn}>
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
                person
              </span>
              Ingresar
            </Link>
          </div>
        </nav>

      </div>
    </header>
  );
}
