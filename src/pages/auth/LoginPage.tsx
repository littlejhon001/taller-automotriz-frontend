import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import s from './LoginPage.module.css';

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

    // Si ya hay sesión activa, redirigir al panel
    if (isAuthenticated) {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return (
        <div className={s.wrapper}>

            {/* ── Panel izquierdo — Hero ─────────────────────────── */}
            <div className={s.hero}>
                <div className={s.heroImage} />
                <div className={s.heroOverlay} />

                <div className={s.heroContent}>
                    {/* Logo */}
                    <div className={s.heroLogo}>
                        <div className={s.heroLogoIcon}>
                            <span className={`material-symbols-outlined ${s.icon}`}>
                                precision_manufacturing
                            </span>
                        </div>
                        <span className={s.heroLogoName}>AutoWork Pro</span>
                    </div>

                    {/* Headline */}
                    <div className={s.heroBody}>
                        <h1>Precisión en cada servicio.</h1>
                        <p>
                            El ecosistema de gestión completo para talleres automotrices modernos.
                            Rastrea historial, administra clientes y optimiza el flujo de trabajo.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className={s.heroStats}>
                        <div className={s.heroStat}>
                            <span>99.9%</span>
                            <span>Disponibilidad garantizada</span>
                        </div>
                        <div className={s.heroStat}>
                            <span>15k+</span>
                            <span>Talleres gestionados</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Panel derecho — Formulario ─────────────────────── */}
            <div className={s.formPanel}>
                <div className={s.formInner}>

                    {/* Logo mobile */}
                    <div className={s.mobileLogo}>
                        <span className={`material-symbols-outlined ${s.icon}`}>
                            precision_manufacturing
                        </span>
                        <span>AutoWork Pro</span>
                    </div>

                    {/* Encabezado */}
                    <div className={s.formHeader}>
                        <h3>Bienvenido</h3>
                        <p>Ingresá tus credenciales para acceder al panel de control.</p>
                    </div>

                    <form className={s.form} onSubmit={(e) => e.preventDefault()}>

                        {/* Email */}
                        <div className={s.field}>
                            <label className={s.label} htmlFor="email">
                                Correo electrónico
                            </label>
                            <div className={s.inputWrap}>
                                <span className={`material-symbols-outlined ${s.inputIcon}`}>mail</span>
                                <input
                                    className={s.input}
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="nombre@taller.com"
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        {/* Contraseña */}
                        <div className={s.field}>
                            <div className={s.fieldRow}>
                                <label className={s.label} htmlFor="password">
                                    Contraseña
                                </label>
                                <a href="#" className={s.forgotLink}>
                                    ¿Olvidaste tu contraseña?
                                </a>
                            </div>
                            <div className={s.inputWrap}>
                                <span className={`material-symbols-outlined ${s.inputIcon}`}>lock</span>
                                <input
                                    className={`${s.input} ${s.inputPassword}`}
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                    required
                                />
                                <button
                                    type="button"
                                    className={s.toggleBtn}
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                >
                                    <span className="material-symbols-outlined">
                                        {showPassword ? 'visibility_off' : 'visibility'}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Recordarme */}
                        <div className={s.checkRow}>
                            <input id="remember" type="checkbox" />
                            <label htmlFor="remember">Mantener sesión iniciada por 30 días</label>
                        </div>

                        {/* Submit */}
                        <button type="submit" className={s.submitBtn}>
                            <span>Iniciar sesión</span>
                            <span className={`material-symbols-outlined ${s.icon}`}>login</span>
                        </button>
                    </form>

                    {/* Footer */}
                    <div className={s.formFooter}>
                        <p>
                            ¿No tenés una cuenta?
                            <a href="#">Contactar soporte</a>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}

