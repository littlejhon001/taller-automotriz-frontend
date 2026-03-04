/**
 * Skeletons reutilizables con la paleta del proyecto.
 *
 * Uso:
 *   <CardSkeleton />               — card de producto / OT
 *   <TableSkeleton rows={5} cols={4} />  — tabla admin
 *   <TextSkeleton lines={3} />     — bloque de texto
 */
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const theme = {
    baseColor: '#e5e7eb',
    highlightColor: '#f3f4f6',
};

/* ── Card ────────────────────────────────────────────────────── */
export function CardSkeleton({ count = 1 }: { count?: number }) {
    return (
        <SkeletonTheme baseColor={theme.baseColor} highlightColor={theme.highlightColor}>
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    style={{
                        background: '#fff',
                        borderRadius: '0.75rem',
                        overflow: 'hidden',
                        border: '1px solid #e5e7eb',
                        marginBottom: '1rem',
                    }}
                >
                    <Skeleton height={180} borderRadius={0} />
                    <div style={{ padding: '1rem' }}>
                        <Skeleton height={18} width="70%" style={{ marginBottom: '0.5rem' }} />
                        <Skeleton height={14} count={2} style={{ marginBottom: '0.25rem' }} />
                        <Skeleton height={32} width="40%" style={{ marginTop: '0.75rem' }} />
                    </div>
                </div>
            ))}
        </SkeletonTheme>
    );
}

/* ── Table ───────────────────────────────────────────────────── */
export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
    return (
        <SkeletonTheme baseColor={theme.baseColor} highlightColor={theme.highlightColor}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        {Array.from({ length: cols }).map((_, i) => (
                            <th key={i} style={{ padding: '0.75rem 1rem' }}>
                                <Skeleton height={14} />
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {Array.from({ length: rows }).map((_, r) => (
                        <tr key={r} style={{ borderTop: '1px solid #f3f4f6' }}>
                            {Array.from({ length: cols }).map((_, c) => (
                                <td key={c} style={{ padding: '0.875rem 1rem' }}>
                                    <Skeleton height={14} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </SkeletonTheme>
    );
}

/* ── Text block ─────────────────────────────────────────────── */
export function TextSkeleton({ lines = 3 }: { lines?: number }) {
    return (
        <SkeletonTheme baseColor={theme.baseColor} highlightColor={theme.highlightColor}>
            <Skeleton count={lines} height={14} style={{ marginBottom: '0.4rem' }} />
        </SkeletonTheme>
    );
}

/* ── Spinner (Bootstrap) ─────────────────────────────────────── */
export function Spinner({ size = 'md', color = '#F97316' }: { size?: 'sm' | 'md'; color?: string }) {
    const dim = size === 'sm' ? '1rem' : '2rem';
    return (
        <div
            role="status"
            style={{
                width: dim,
                height: dim,
                border: `3px solid #e5e7eb`,
                borderTopColor: color,
                borderRadius: '50%',
                animation: 'ta-spin 0.7s linear infinite',
                display: 'inline-block',
            }}
        >
            <span className="visually-hidden">Cargando…</span>
        </div>
    );
}
