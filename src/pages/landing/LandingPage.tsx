import { Link } from 'react-router-dom';
import s from './LandingPage.module.css';
import PublicHeader from '../../components/layout/PublicHeader';
import PublicFooter from '../../components/layout/PublicFooter';


// ── Datos ──────────────────────────────────────────────────────────────

const SERVICIOS = [
    {
        icon: 'directions_car',
        title: 'Diagnóstico y Mantenimiento',
        desc: 'Diagnóstico computarizado y service completo según kilometraje del fabricante.',
    },
    {
        icon: 'tire_repair',
        title: 'Frenos y Suspensión',
        desc: 'Cambio de pastillas, discos, amortiguadores y alineación de dirección.',
    },
    {
        icon: 'electric_bolt',
        title: 'Sistema Eléctrico',
        desc: 'Diagnóstico de fallas eléctricas, batería, alternador y sistema de arranque.',
    },
    {
        icon: 'ac_unit',
        title: 'Aire Acondicionado',
        desc: 'Recarga de gas, limpieza del evaporador y revisión del compresor.',
    },
    {
        icon: 'oil_barrel',
        title: 'Motor y Transmisión',
        desc: 'Cambio de aceite, correa de distribución y revisión de caja de cambios.',
    },
    {
        icon: 'build',
        title: 'Reparaciones Generales',
        desc: 'Atendemos todo tipo de reparaciones con repuestos originales o alternativos de calidad.',
    },
];

const VENTAJAS = [
    {
        icon: 'verified',
        title: 'Técnicos certificados',
        desc: 'Nuestro equipo cuenta con certificación oficial y más de 10 años de experiencia.',
    },
    {
        icon: 'schedule',
        title: 'Entrega en tiempo',
        desc: 'Cumplimos los plazos acordados. Te notificamos en cada etapa del trabajo.',
    },
    {
        icon: 'receipt_long',
        title: 'Presupuesto sin cargo',
        desc: 'Antes de empezar cualquier trabajo te presentamos un presupuesto detallado.',
    },
    {
        icon: 'workspace_premium',
        title: 'Garantía en todos los trabajos',
        desc: 'Todos nuestros servicios incluyen garantía escrita de 6 meses o 10.000 km.',
    },
];

const GALERIA = [
    'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=900&q=75',
    'https://images.unsplash.com/photo-1619963130474-f96d7f80f2a3?w=600&q=75',
    'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=600&q=75',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=75',
];

const TESTIMONIOS = [
    {
        stars: 5,
        quote:
            'Llevé mi auto por un problema en la caja y lo resolvieron en el día. Excelente atención y precio justo.',
        name: 'Martín R.',
        vehiculo: 'Toyota Corolla 2019',
    },
    {
        stars: 5,
        quote:
            'Me dieron el presupuesto por WhatsApp antes de comenzar. Sin sorpresas en la factura. Muy recomendable.',
        name: 'Claudia V.',
        vehiculo: 'Volkswagen Vento 2021',
    },
    {
        stars: 5,
        quote:
            'Ya llevo 3 años trayendo el auto acá. Siempre prolijos, puntuales y con buena onda. No cambio por nada.',
        name: 'Gustavo M.',
        vehiculo: 'Chevrolet Cruze 2018',
    },
];

// ── Componente ─────────────────────────────────────────────────────────

export default function LandingPage() {
    return (
        <div style={{ fontFamily: "'Inter', sans-serif" }}>
            <PublicHeader />

            {/* ── Hero ────────────────────────────────────────────── */}
            <section id="inicio" className={s.hero}>
                <div className={s.heroBg} />
                <div className={s.heroOverlay} />
                <div className={s.heroContent}>
                    <div className={s.heroTag}>
                        <span className={`material-symbols-outlined ${s.icon}`}>verified</span>
                        Taller certificado · Desde 2010
                    </div>
                    <h1 className={s.heroTitle}>
                        Tu vehículo en las<br />
                        <span>mejores manos.</span>
                    </h1>
                    <p className={s.heroSub}>
                        Diagnóstico preciso, presupuesto transparente y entrega a tiempo.
                        Confías en nosotros, nosotros cuidamos tu auto.
                    </p>
                    <div className={s.heroCtas}>
                        <Link to="/consulta" className={s.btnPrimary}>
                            <span className={`material-symbols-outlined ${s.icon}`}>search</span>
                            Consultar estado de mi vehículo
                        </Link>
                        <a href="#servicios" className={s.btnOutline}>
                            Ver servicios
                        </a>
                    </div>

                    <div className={s.heroStats}>
                        <div className={s.heroStat}>
                            <strong>+5.000</strong>
                            <span>Vehículos atendidos</span>
                        </div>
                        <div className={s.heroStat}>
                            <strong>15 años</strong>
                            <span>De experiencia</span>
                        </div>
                        <div className={s.heroStat}>
                            <strong>98%</strong>
                            <span>Clientes satisfechos</span>
                        </div>
                        <div className={s.heroStat}>
                            <strong>6 meses</strong>
                            <span>De garantía</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Servicios ───────────────────────────────────────── */}
            <section id="servicios" className={`${s.section} ${s.sectionGray}`}>
                <div className={s.container}>
                    <p className={s.sectionLabel}>Lo que hacemos</p>
                    <h2 className={s.sectionTitle}>Nuestros servicios</h2>
                    <p className={s.sectionSub}>
                        Contamos con equipamiento de última generación y repuestos de primera
                        calidad para todas las marcas y modelos.
                    </p>

                    <div className={s.servGrid}>
                        {SERVICIOS.map((srv) => (
                            <div key={srv.title} className={s.servCard}>
                                <div className={s.servIcon}>
                                    <span className={`material-symbols-outlined ${s.icon}`}>{srv.icon}</span>
                                </div>
                                <h4>{srv.title}</h4>
                                <p>{srv.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Por qué elegirnos ───────────────────────────────── */}
            <section id="nosotros" className={`${s.section} ${s.sectionBlue}`}>
                <div className={s.container}>
                    <p className={s.sectionLabel}>Nuestro compromiso</p>
                    <h2 className={`${s.sectionTitle} ${s.sectionTitleWhite}`}>
                        ¿Por qué elegirnos?
                    </h2>
                    <p className={`${s.sectionSub} ${s.sectionSubWhite}`}>
                        Más de 15 años avalan nuestra trayectoria. Cada trabajo es una oportunidad
                        de superar tus expectativas.
                    </p>

                    <div className={s.ventajasGrid}>
                        {VENTAJAS.map((v) => (
                            <div key={v.title} className={s.ventajaCard}>
                                <div className={s.ventajaIcon}>
                                    <span className={`material-symbols-outlined ${s.icon}`}>{v.icon}</span>
                                </div>
                                <h4>{v.title}</h4>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Galería ─────────────────────────────────────────── */}
            <section id="galeria" className={s.section}>
                <div className={s.container}>
                    <p className={s.sectionLabel}>Nuestras instalaciones</p>
                    <h2 className={s.sectionTitle}>Conocé el taller</h2>
                    <p className={s.sectionSub}>
                        Instalaciones modernas, herramientas de última generación y un equipo
                        comprometido con la excelencia.
                    </p>

                    <div className={s.galeriaGrid}>
                        {GALERIA.map((src, i) => (
                            <div key={i} className={s.galeriaItem}>
                                <img src={src} alt={`Foto del taller ${i + 1}`} loading="lazy" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Testimonios ─────────────────────────────────────── */}
            <section id="testimonios" className={`${s.section} ${s.sectionGray}`}>
                <div className={s.container}>
                    <p className={s.sectionLabel}>Lo que dicen nuestros clientes</p>
                    <h2 className={s.sectionTitle}>Testimonios</h2>

                    <div className={s.testiGrid}>
                        {TESTIMONIOS.map((t) => (
                            <div key={t.name} className={s.testiCard}>
                                <div className={s.testiStars}>{'★'.repeat(t.stars)}</div>
                                <blockquote>"{t.quote}"</blockquote>
                                <div className={s.testiAuthor}>
                                    <div className={s.testiAvatar}>
                                        {t.name.charAt(0)}
                                    </div>
                                    <div>
                                        <strong>{t.name}</strong>
                                        <span>{t.vehiculo}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Consulta vehículo ────────────────────────────────── */}
            <section className={`${s.section} ${s.sectionBlue}`}>
                <div className={s.container} style={{ textAlign: 'center' }}>
                    <p className={s.sectionLabel}>Seguimiento en tiempo real</p>
                    <h2 className={`${s.sectionTitle} ${s.sectionTitleWhite}`}>
                        ¿Cómo va tu vehículo?
                    </h2>
                    <p className={`${s.sectionSub} ${s.sectionSubWhite}`} style={{ margin: '0 auto' }}>
                        Ingresá el número de orden o la patente y seguí el estado
                        del trabajo en tiempo real, sin necesidad de llamar.
                    </p>

                    <div className={s.consultaBox}>
                        <p>Consultá el estado de tu vehículo con tu número de orden de trabajo (ej: OT-2026-0042) o la patente.</p>
                        <div className={s.consultaInputRow}>
                            <input
                                className={s.consultaInput}
                                type="text"
                                placeholder="Ej: OT-2026-0042  ó  ABC 123"
                                readOnly
                            />
                            <Link to="/consulta" className={s.btnConsultar}>
                                <span className={`material-symbols-outlined ${s.icon}`}>search</span>
                                Consultar
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Contacto ────────────────────────────────────────── */}
            <section id="contacto" className={s.section}>
                <div className={s.container}>
                    <p className={s.sectionLabel}>Dónde encontrarnos</p>
                    <h2 className={s.sectionTitle}>Contacto</h2>

                    <div className={s.contactoGrid}>
                        <div className={s.contactoInfo}>
                            <div className={s.contactoItem}>
                                <span className={`material-symbols-outlined ${s.icon}`}>location_on</span>
                                <div>
                                    <h5>Dirección</h5>
                                    <p>Av. Corrientes 4521, Buenos Aires<br />C1195 AAD, Argentina</p>
                                </div>
                            </div>
                            <div className={s.contactoItem}>
                                <span className={`material-symbols-outlined ${s.icon}`}>phone</span>
                                <div>
                                    <h5>Teléfono</h5>
                                    <p>+54 11 4832-5500</p>
                                </div>
                            </div>
                            <div className={s.contactoItem}>
                                <span className={`material-symbols-outlined ${s.icon}`}>mail</span>
                                <div>
                                    <h5>Email</h5>
                                    <p>contacto@autoworkpro.com.ar</p>
                                </div>
                            </div>
                            <div className={s.contactoItem}>
                                <span className={`material-symbols-outlined ${s.icon}`}>schedule</span>
                                <div>
                                    <h5>Horario de atención</h5>
                                    <p>Lunes a Viernes: 8:00 — 18:00<br />Sábados: 8:00 — 13:00</p>
                                </div>
                            </div>
                        </div>

                        <div className={s.mapPlaceholder}>
                            <span className={`material-symbols-outlined ${s.icon}`}>map</span>
                            <span>Mapa — próximamente integrado</span>
                        </div>
                    </div>
                </div>
            </section>

            <PublicFooter />
        </div>
    );
}
