import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './StorefrontPage.module.css';
import PublicHeader from '../../components/layout/PublicHeader';
import PublicFooter from '../../components/layout/PublicFooter';
/* ── Types ──────────────────────────────────────────────────── */
interface Product {
    id: number;
    name: string;
    description: string;
    price: string;
    image: string;
    imageAlt: string;
    stock: 'inStock' | 'lowStock' | 'outOfStock' | null;
    stockLabel?: string;
}

interface Category {
    label: string;
    icon: string;
}

/* ── Data ────────────────────────────────────────────────────── */
const CATEGORIES: Category[] = [
    { label: 'Motor', icon: 'settings' },
    { label: 'Frenos', icon: 'minor_crash' },
    { label: 'Suspensión', icon: 'forklift' },
    { label: 'Transmisión', icon: 'speed' },
    { label: 'Eléctrico', icon: 'bolt' },
    { label: 'Neumáticos', icon: 'tire_repair' },
];

const PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'Set de Pastillas de Freno Performance',
        description: 'Compatible con la mayoría de sedanes europeos. Alta resistencia al calor.',
        price: '$89.990',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-uCwu1gMdXesa1Nz54m0QyypWr18kY12kpWA8z7n1VEj9tIlMPzyGVsE7PCnDP6u1wiR6pulocwsTxUf3ShL4DnUOhXW1ZvpWDJbrsfdGP7gjaSK7c0FlA5_DvMfNhARTtB-NNyQPfA114MW_DEzo5UmOXA_vOqmFQWukmfZ0KH0EukgPdIWLaR64ENPSvjqH_itNkVOr0dsJ96MEEL_SClbijt1EmA55vrlc-Gy9lIEFS19SID0loIHMZeTl1icB3fFiwd6GZsI',
        imageAlt: 'Pastillas de freno cerámicas de alto rendimiento',
        stock: 'inStock',
        stockLabel: 'En Stock',
    },
    {
        id: 2,
        name: 'Filtro de Aire de Alto Flujo',
        description: 'Mejora la eficiencia del motor y el flujo de aire.',
        price: '$45.500',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdbAJxaTma9DmN_NHvTz1-i0FZ5ERBYMKGyXYtbjKYsRH2KZJXitbVBLlxkRFtn80l9CJCS0cV2y83uFFzP9-0ptuX03uY70qNYZO2Msbil7td_JspV1fBbgIUFJj-6qjhyHpjck8bVUrF10f3x-gFwgkk6cLAjuTkH-xHDiJ5e2aqwtCoWvxhmx0QQrlwu4iVHyR3WH97S2XxjIRgkmOmg56WDEXIvFglnVxEvvIYRvb4qHgZ8I2hJIHNZAEgdlyJ2c6xbwWXW_c',
        imageAlt: 'Filtro de aire de automóvil en caja',
        stock: 'lowStock',
        stockLabel: 'Stock Bajo',
    },
    {
        id: 3,
        name: 'Kit Coilover Deportivo',
        description: 'Suspensión regulable completa para uso en pista.',
        price: '$1.240.000',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_81xCWGLQHPyNqhRzAU7Ik-zpnAX6MB7h4zPZ0fzMydSoUUQ_pBY7dUvn1BwFo8hS_9mRVvG8A3fSLyA9YDsT8cem_yit5wwiudxr1pgHUXCUGLmOX0oEoHtvb_DPEobeIrdaOvwt9F1AbpRd-k16_qpn6H1RTRPyIb1hKsndiaCN-k9qjjqlDI97FjOFvsDzyX3yv1rXroSxK8QEF3gll6bB3fui6bo3GXl2x45YbYLqc8NZCmM9XUDPf8402LR4SFoU0sgOXqk',
        imageAlt: 'Piezas de suspensión coilover metálicas nuevas',
        stock: null,
    },
    {
        id: 4,
        name: 'Aceite Sintético Premium 5W-40',
        description: 'Protección máxima para motores de alto kilometraje.',
        price: '$32.000',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWq0LBiogL2OyzIG8MmDLEFY3R6j_xUFrpsMiXZhyCbZPGxXiTSmpurg_PD7laT4cGXohn9tWpnZbqxf_FjOi-tgZwKl76O1TB12oGqUMRMu7TiNf__2GZGiDI74V_ZSjM2g73PQKrkafsMZ36lrJkAD0WNdfWuP1zzwlrGW5B6yxFjnG4f3eEp_NL9zjZYf3GneUNJpQwLqZbAqLax7kkOY6h6z60daskEWfdI7kxsvDBatG7oHYXy3l5vNPCnvU_x5u4JNG1PaA',
        imageAlt: 'Aceite de motor sintético siendo vertido',
        stock: null,
    },
    {
        id: 5,
        name: 'Set de Bujías de Iridio (4 pcs)',
        description: 'Ignición duradera para motores modernos.',
        price: '$58.200',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWADrl_aop1hG5vvbUebzRWcdGqhB73cyF04FxvWOMbmcYRfEyqCAnbZAZD4iZoQ8J26fundRbc56ambKjkQqtwD92wLD3Hpg1qKnKzjiKKYZN5IkEI0LjzHV0C12o-W8Fa2ZYRRCS2wTPNkTfuTQvC8CXr9akhQsgC_ENyhWPu2E0WDfgAhbevFXbqf6rmlon7dPRBQ5cQdxZFnyfknIem7-zi-oEiZ_QR3vw7oTogMnNOY_CSINIdjcPtrxNS0ByXtdFo0gVPbU',
        imageAlt: 'Set de bujías nuevas y brillantes',
        stock: null,
    },
    {
        id: 6,
        name: 'Batería Vehículo Heavy Duty',
        description: '12V 70Ah. Garantía de 2 años incluida.',
        price: '$115.000',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFFZYCY8-MhH8dSzIxBOwEGEzq6JqPZdBF-vfsQnPoAlTYK0ysXTBXa13mEW91qQn3_naSNxOklv5trf65nIMWPZpyh1o7xzERDiMxq4y2UGzv4JbHdMxnIy98l9Xg4RET6nCAQY0nr1TstNG6M4alrbIFa9u6Qr6AUoKR1Ab6jmsz4Zsjgid9y_B9QhCq2eaZgQrnHbGPGOcVY9MScXBrFWarQN58nfV4Tzfa4gnOGk99p2NcotAUMQ4mDm3hKIDZujPx7VATvw',
        imageAlt: 'Batería de auto con terminales positivo y negativo',
        stock: null,
    },
];

/* ── Component ───────────────────────────────────────────────── */
export default function StorefrontPage() {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState<number | null>(null);
    const [plateSearch, setPlateSearch] = useState('');
    const [cartCount] = useState(3);

    const handleStatusCheck = () => {
        if (plateSearch.trim()) {
            navigate(`/consulta?patente=${encodeURIComponent(plateSearch.trim())}`);
        } else {
            navigate('/consulta');
        }
    };

    return (
        <div>
            <PublicHeader showSearch showCart cartCount={cartCount} />

            {/* Category Bar */}
            <div className={styles.categoryBar}>
                <div className={styles.categoryInner}>
                    {CATEGORIES.map((cat, i) => (
                        <button
                            key={cat.label}
                            className={`${styles.categoryPill} ${activeCategory === i ? styles.active : ''}`}
                            onClick={() => setActiveCategory(activeCategory === i ? null : i)}
                        >
                            <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>
                                {cat.icon}
                            </span>
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Main ─────────────────────────────────────────── */}
            <main className={styles.main} id="productos">
                <div className={styles.layout}>

                    {/* Products */}
                    <div className={styles.productsArea}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Repuestos Destacados</h2>
                            <p className={styles.sectionSubtitle}>
                                Componentes de grado profesional para todo tipo de vehículo.
                            </p>
                        </div>

                        <div className={styles.productsGrid}>
                            {PRODUCTS.map((product) => (
                                <div key={product.id} className={styles.productCard}>
                                    <div className={styles.productImageWrap}>
                                        <img
                                            src={product.image}
                                            alt={product.imageAlt}
                                            className={styles.productImg}
                                        />
                                        {product.stock && (
                                            <span className={`${styles.stockBadge} ${styles[product.stock]}`}>
                                                {product.stockLabel}
                                            </span>
                                        )}
                                    </div>
                                    <div className={styles.productBody}>
                                        <h3 className={styles.productName}>{product.name}</h3>
                                        <p className={styles.productDescription}>{product.description}</p>
                                        <div className={styles.productFooter}>
                                            <span className={styles.productPrice}>{product.price}</span>
                                            <button className={styles.addCartBtn} aria-label="Agregar al carrito">
                                                <span className="material-symbols-outlined">add_shopping_cart</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className={styles.sidebar}>
                        <div className={styles.sidebarSticky}>

                            {/* Vehicle Status Card */}
                            <div className={styles.statusCard}>
                                <div className={styles.statusCardHeader}>
                                    <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>
                                        fact_check
                                    </span>
                                    <h3 className={styles.statusCardTitle}>Verificar Estado</h3>
                                </div>
                                <p className={styles.statusCardDesc}>
                                    Consulta el progreso de reparación o servicio de tu vehículo en tiempo real.
                                </p>
                                <label>
                                    <span className={styles.statusLabel}>Patente o número de OT</span>
                                    <div className={styles.statusInputWrap}>
                                        <input
                                            type="text"
                                            className={styles.statusInput}
                                            placeholder="ABC-1234"
                                            value={plateSearch}
                                            onChange={(e) => setPlateSearch(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleStatusCheck()}
                                        />
                                        <button
                                            className={styles.statusSubmitBtn}
                                            onClick={handleStatusCheck}
                                            aria-label="Buscar"
                                        >
                                            <span className="material-symbols-outlined">arrow_forward</span>
                                        </button>
                                    </div>
                                </label>
                                <p className={styles.statusHint}>
                                    Ingresa el número tal como aparece en tu comprobante de servicio.
                                </p>
                            </div>

                            {/* Quote Paint */}
                            <Link to="/consulta" className={styles.quoteCard}>
                                <div className={styles.quoteCardTop}>
                                    <div className={styles.quoteIconWrap}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>
                                            format_paint
                                        </span>
                                    </div>
                                    <span className={`material-symbols-outlined ${styles.quoteArrow}`}>
                                        open_in_new
                                    </span>
                                </div>
                                <h3 className={styles.quoteCardTitle}>Cotizar Pintura</h3>
                                <p className={styles.quoteCardDesc}>
                                    Servicios profesionales de carrocería y pintura personalizada para tu vehículo.
                                </p>
                            </Link>

                            {/* Quote Maintenance */}
                            <Link to="/consulta" className={styles.quoteCard}>
                                <div className={styles.quoteCardTop}>
                                    <div className={styles.quoteIconWrap}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>
                                            home_repair_service
                                        </span>
                                    </div>
                                    <span className={`material-symbols-outlined ${styles.quoteArrow}`}>
                                        open_in_new
                                    </span>
                                </div>
                                <h3 className={styles.quoteCardTitle}>Cotizar Mantenimiento</h3>
                                <p className={styles.quoteCardDesc}>
                                    Cambio de aceite, revisiones y programación de mantenimiento preventivo.
                                </p>
                            </Link>

                            {/* Contact */}
                            <div className={styles.contactCard}>
                                <h4 className={styles.contactTitle}>¿Necesitas ayuda?</h4>
                                <div>
                                    <div className={styles.contactItem}>
                                        <span className={`material-symbols-outlined ${styles.contactIcon}`}>call</span>
                                        <p className={styles.contactText}>+56 2 2345 6789</p>
                                    </div>
                                    <div className={styles.contactItem}>
                                        <span className={`material-symbols-outlined ${styles.contactIcon}`}>mail</span>
                                        <p className={styles.contactText}>soporte@autoworkpro.cl</p>
                                    </div>
                                    <div className={styles.contactItem}>
                                        <span className={`material-symbols-outlined ${styles.contactIcon}`}>location_on</span>
                                        <p className={styles.contactText}>Av. Los Talleres 123, Santiago</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </aside>
                </div>
            </main>

            <PublicFooter />
        </div>
    );
}
