import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { HelmetProvider } from 'react-helmet-async'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Faq from './pages/Faq'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import ProtectedRoute from './components/ui/ProtectedRoute'
import MaintenancePage from './pages/MaintenancePage'

// ── Modo mantenimiento ────────────────────────────────────────────────────────
const MAINTENANCE = import.meta.env.VITE_MAINTENANCE === 'true'
const PREVIEW_KEY = import.meta.env.VITE_PREVIEW_KEY || 'vanalconcierto2024'

function isPreviewMode() {
  if (typeof window === 'undefined') return false
  const params = new URLSearchParams(window.location.search)
  if (params.get('preview') === PREVIEW_KEY) {
    sessionStorage.setItem('vac_preview', PREVIEW_KEY)
    return true
  }
  return sessionStorage.getItem('vac_preview') === PREVIEW_KEY
}

function isAdminRoute() {
  if (typeof window === 'undefined') return false
  return window.location.pathname.startsWith('/fran')
}

export default function App() {
  // Mostrar mantenimiento si está activo y no es preview ni ruta admin
  if (MAINTENANCE && !isPreviewMode() && !isAdminRoute()) {
    return <MaintenancePage />
  }

  return (
    <HelmetProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--bg-card)',
              color: 'var(--text)',
              border: '1px solid var(--border)',
              fontFamily: 'var(--font-body)',
            },
            success: { iconTheme: { primary: '#22c55e', secondary: '#0a0a0f' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#0a0a0f' } },
          }}
        />
        <Routes>
          {/* La portada y el link de cada evento comparten página: no se recarga al abrir uno */}
          <Route element={
            <>
              <Navbar />
              <Home />
              <Footer />
              <Outlet />
            </>
          }>
            <Route path="/" element={null} />
            <Route path="/evento/:slug" element={null} />
          </Route>
          <Route path="/preguntas-frecuentes" element={<><Navbar /><Faq /><Footer /></>} />
          <Route path="/fran/login" element={<AdminLogin />} />
          <Route path="/fran" element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/booking/success" element={<BookingResult type="success" />} />
          <Route path="/booking/failure" element={<BookingResult type="failure" />} />
          <Route path="/booking/pending" element={<BookingResult type="pending" />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  )
}

function BookingResult({ type }) {
  const msgs = {
    success: { icon: '✅', title: '¡Pago exitoso!', text: 'Recibirás tu ticket QR en breve.', color: '#22c55e' },
    failure: { icon: '❌', title: 'Pago fallido', text: 'Hubo un problema con tu pago. Intenta nuevamente.', color: '#ef4444' },
    pending: { icon: '⏳', title: 'Pago pendiente', text: 'Tu pago está siendo procesado. Te notificaremos pronto.', color: '#f5c518' },
  }
  const m = msgs[type]
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, background: '#0a0a0f', padding: 24 }}>
      <span style={{ fontSize: 72 }}>{m.icon}</span>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 48, color: m.color }}>{m.title}</h1>
      <p style={{ color: '#9090a8', fontSize: 18 }}>{m.text}</p>
      <a href="/" style={{ marginTop: 16, padding: '12px 28px', background: '#FFB800', color: '#0a0a0f', borderRadius: 6, fontWeight: 700 }}>
        Volver al inicio
      </a>
    </div>
  )
}