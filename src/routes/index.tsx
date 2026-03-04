import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { lazy, Suspense } from 'react';

// ── Páginas públicas ─────────────────────────────────────────────────
const LandingPage        = lazy(() => import('../pages/landing/LandingPage'));
const ConsultaPage       = lazy(() => import('../pages/consulta/ConsultaPage'));
const StorefrontPage     = lazy(() => import('../pages/storefront/StorefrontPage'));
const LoginPage          = lazy(() => import('../pages/auth/LoginPage'));
const UnauthorizedPage   = lazy(() => import('../pages/UnauthorizedPage'));

// ── Páginas del panel de administración ─────────────────────────────
const DashboardPage      = lazy(() => import('../pages/dashboard/DashboardPage'));
const ClientesPage       = lazy(() => import('../pages/clientes/ClientesPage'));
const ClienteDetallePage = lazy(() => import('../pages/clientes/ClienteDetallePage'));
const VehiculosPage      = lazy(() => import('../pages/vehiculos/VehiculosPage'));
const OrdenesPage        = lazy(() => import('../pages/ordenes/OrdenesPage'));
const OrdenDetallePage   = lazy(() => import('../pages/ordenes/OrdenDetallePage'));
const RepuestosPage      = lazy(() => import('../pages/repuestos/RepuestosPage'));
const FacturacionPage    = lazy(() => import('../pages/facturacion/FacturacionPage'));

const Loading = () => (
  <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
    Cargando…
  </div>
);

const router = createBrowserRouter([
  // ── Rutas públicas ─────────────────────────────────────────────
  {
    path: '/',
    element: <Suspense fallback={<Loading />}><LandingPage /></Suspense>,
  },
  {
    path: '/consulta',
    element: <Suspense fallback={<Loading />}><ConsultaPage /></Suspense>,
  },
  {
    path: '/tienda',
    element: <Suspense fallback={<Loading />}><StorefrontPage /></Suspense>,
  },
  {
    path: '/login',
    element: <Suspense fallback={<Loading />}><LoginPage /></Suspense>,
  },
  {
    path: '/unauthorized',
    element: <Suspense fallback={<Loading />}><UnauthorizedPage /></Suspense>,
  },
  // ── Rutas protegidas (todos los roles) ─────────────────────────
  {
    element: <ProtectedRoute />,
    children: [
      { path: '/admin', element: <Navigate to="/admin/dashboard" replace /> },
      {
        path: '/admin/dashboard',
        element: <Suspense fallback={<Loading />}><DashboardPage /></Suspense>,
      },
      {
        path: '/admin/clientes',
        element: <Suspense fallback={<Loading />}><ClientesPage /></Suspense>,
      },
      {
        path: '/admin/clientes/:id',
        element: <Suspense fallback={<Loading />}><ClienteDetallePage /></Suspense>,
      },
      {
        path: '/admin/vehiculos',
        element: <Suspense fallback={<Loading />}><VehiculosPage /></Suspense>,
      },
      {
        path: '/admin/ordenes',
        element: <Suspense fallback={<Loading />}><OrdenesPage /></Suspense>,
      },
      {
        path: '/admin/ordenes/:id',
        element: <Suspense fallback={<Loading />}><OrdenDetallePage /></Suspense>,
      },
    ],
  },
  // ── Solo admin y recepcion ─────────────────────────────────────
  {
    element: <ProtectedRoute allowedRoles={['admin', 'recepcion']} />,
    children: [
      {
        path: '/admin/facturacion',
        element: <Suspense fallback={<Loading />}><FacturacionPage /></Suspense>,
      },
    ],
  },
  // ── Solo admin ────────────────────────────────────────────────
  {
    element: <ProtectedRoute allowedRoles={['admin']} />,
    children: [
      {
        path: '/admin/repuestos',
        element: <Suspense fallback={<Loading />}><RepuestosPage /></Suspense>,
      },
    ],
  },
  // Catch-all → landing pública
  { path: '*', element: <Navigate to="/" replace /> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
