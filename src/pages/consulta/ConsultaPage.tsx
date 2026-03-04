import { useState } from 'react';
import s from './ConsultaPage.module.css';
import PublicHeader from '../../components/layout/PublicHeader';
import PublicFooter from '../../components/layout/PublicFooter';

// ── Tipos ──────────────────────────────────────────────────────────────

type TipoConsulta = 'ot' | 'patente';

interface EstadoPaso {
  key: string;
  label: string;
  icon: string;
  fecha?: string;
}

// Estados del flujo OT en orden
const PASOS: EstadoPaso[] = [
  { key: 'recibido',            label: 'Vehículo recibido',       icon: 'login'          },
  { key: 'diagnostico',         label: 'En diagnóstico',          icon: 'troubleshoot'   },
  { key: 'en_reparacion',       label: 'En reparación',           icon: 'build'          },
  { key: 'esperando_repuestos', label: 'Esperando repuestos',     icon: 'inventory_2'    },
  { key: 'terminado',           label: 'Trabajo terminado',       icon: 'check_circle'   },
  { key: 'entregado',           label: 'Vehículo entregado',      icon: 'directions_car' },
];

// ── Datos de ejemplo (visual estático) ────────────────────────────────

const RESULTADO_EJEMPLO = {
  numero_ot:  'OT-2026-0042',
  patente:    'ABC 123',
  marca:      'Toyota',
  modelo:     'Corolla',
  anio:       2019,
  descripcion: 'Cambio de correa de distribución y service completo cada 80.000 km.',
  estado:     'en_reparacion',
  prioridad:  'normal',
  mecanico:   'Carlos Rodríguez',
  fecha_ingreso: '01/03/2026',
  fecha_estimada: '04/03/2026',
};

function badgeEstado(estado: string) {
  const map: Record<string, { label: string; cls: string }> = {
    recibido:            { label: 'Recibido',          cls: s.badgeBlue   },
    diagnostico:         { label: 'Diagnóstico',       cls: s.badgeYellow },
    en_reparacion:       { label: 'En reparación',     cls: s.badgeYellow },
    esperando_repuestos: { label: 'Esp. repuestos',    cls: s.badgeRed    },
    terminado:           { label: 'Terminado',         cls: s.badgeGreen  },
    entregado:           { label: 'Entregado',         cls: s.badgeGray   },
  };
  const { label, cls } = map[estado] ?? { label: estado, cls: s.badgeGray };
  return <span className={`${s.badge} ${cls}`}>{label}</span>;
}

// ── Componente principal ───────────────────────────────────────────────

export default function ConsultaPage() {
  const [tipo, setTipo]       = useState<TipoConsulta>('ot');
  const [query, setQuery]     = useState('');
  const [buscado, setBuscado] = useState(false);

  const handleBuscar = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) setBuscado(true);
  };

  // Índice del estado actual en el array de pasos
  const pasoActual = PASOS.findIndex((p) => p.key === RESULTADO_EJEMPLO.estado);

  return (
    <div className={s.page}>
      <PublicHeader />

      {/* ── Hero con buscador ─────────────────────────────── */}
      <div className={s.hero}>
        <h1>Consultá el estado de tu vehículo</h1>
        <p>Ingresá tu número de orden o la patente para ver el avance del trabajo.</p>
      </div>

      {/* ── Card de búsqueda (flotante sobre el hero) ─────── */}
      <div className={s.searchCard}>
        <h2>¿Cómo querés buscar?</h2>

        {/* Tabs */}
        <div className={s.tabs}>
          <button
            type="button"
            className={`${s.tab} ${tipo === 'ot' ? s.tabActive : ''}`}
            onClick={() => { setTipo('ot'); setQuery(''); setBuscado(false); }}
          >
            <span className={`material-symbols-outlined ${s.icon}`}>receipt_long</span>
            Número de OT
          </button>
          <button
            type="button"
            className={`${s.tab} ${tipo === 'patente' ? s.tabActive : ''}`}
            onClick={() => { setTipo('patente'); setQuery(''); setBuscado(false); }}
          >
            <span className={`material-symbols-outlined ${s.icon}`}>pin</span>
            Patente
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleBuscar}>
          <div className={s.inputWrap}>
            <span className={`material-symbols-outlined ${s.inputIcon}`}>
              {tipo === 'ot' ? 'receipt_long' : 'pin'}
            </span>
            <input
              className={s.input}
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setBuscado(false); }}
              placeholder={
                tipo === 'ot'
                  ? 'Ej: OT-2026-0042'
                  : 'Ej: ABC 123  ó  AB123CD'
              }
            />
          </div>
          <button type="submit" className={s.btnBuscar}>
            <span className={`material-symbols-outlined ${s.icon}`}>search</span>
            Buscar
          </button>
        </form>

        <p className={s.searchHint}>
          {tipo === 'ot'
            ? 'El número de orden figura en el comprobante que te entregamos al dejar el vehículo.'
            : 'Ingresá la patente exactamente como figura en la documentación del vehículo.'}
        </p>
      </div>

      {/* ── Resultado ─────────────────────────────────────── */}
      <div className={s.main}>
        {!buscado ? (
          <div className={s.emptyState}>
            <span className={`material-symbols-outlined ${s.icon}`}>manage_search</span>
            <h3>Ingresá los datos para buscar</h3>
            <p>
              Una vez que ingreses el número de orden o la patente,<br />
              aquí verás el estado actualizado de tu vehículo.
            </p>
          </div>
        ) : (
          /* Resultado de ejemplo — estático por ahora */
          <div className={s.resultCard}>

            {/* Cabecera resultado */}
            <div className={s.resultHeader}>
              <span className={s.resultOT}>{RESULTADO_EJEMPLO.numero_ot}</span>
              {badgeEstado(RESULTADO_EJEMPLO.estado)}
            </div>

            <div className={s.resultBody}>

              {/* Datos del vehículo */}
              <dl className={s.infoGrid}>
                <div className={s.infoItem}>
                  <dt>Vehículo</dt>
                  <dd>{RESULTADO_EJEMPLO.marca} {RESULTADO_EJEMPLO.modelo} {RESULTADO_EJEMPLO.anio}</dd>
                </div>
                <div className={s.infoItem}>
                  <dt>Patente</dt>
                  <dd>{RESULTADO_EJEMPLO.patente}</dd>
                </div>
                <div className={s.infoItem}>
                  <dt>Fecha de ingreso</dt>
                  <dd>{RESULTADO_EJEMPLO.fecha_ingreso}</dd>
                </div>
                <div className={s.infoItem}>
                  <dt>Entrega estimada</dt>
                  <dd>{RESULTADO_EJEMPLO.fecha_estimada}</dd>
                </div>
                <div className={s.infoItem}>
                  <dt>Mecánico asignado</dt>
                  <dd>{RESULTADO_EJEMPLO.mecanico}</dd>
                </div>
                <div className={s.infoItem}>
                  <dt>Prioridad</dt>
                  <dd style={{ textTransform: 'capitalize' }}>{RESULTADO_EJEMPLO.prioridad}</dd>
                </div>
                <div className={s.infoItem} style={{ gridColumn: '1 / -1' }}>
                  <dt>Descripción del trabajo</dt>
                  <dd style={{ fontWeight: 400, color: '#4b5563' }}>{RESULTADO_EJEMPLO.descripcion}</dd>
                </div>
              </dl>

              {/* Timeline de estados */}
              <div className={s.timeline}>
                <h4>Estado del trabajo</h4>
                <div className={s.timelineSteps}>
                  {PASOS.map((paso, i) => {
                    const isDone   = i < pasoActual;
                    const isActive = i === pasoActual;

                    return (
                      <div
                        key={paso.key}
                        className={`${s.timelineStep} ${isDone ? s.stepDone : ''}`}
                      >
                        <div
                          className={`${s.timelineDot} ${
                            isDone   ? s.timelineDotDone   :
                            isActive ? s.timelineDotActive : ''
                          }`}
                        >
                          <span className={`material-symbols-outlined ${s.icon}`}>
                            {isDone ? 'check' : paso.icon}
                          </span>
                        </div>
                        <div
                          className={`${s.timelineInfo} ${
                            isDone   ? s.timelineInfoDone   :
                            isActive ? s.timelineInfoActive : ''
                          }`}
                        >
                          <strong>{paso.label}</strong>
                          {isActive && <span>En progreso…</span>}
                          {isDone   && <span>Completado</span>}
                          {!isDone && !isActive && <span>Pendiente</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}
      </div>

      <PublicFooter />
    </div>
  );
}
