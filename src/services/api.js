import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
})

// Inyectar token JWT si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('vac_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Si una consulta falla por conexión o por el servidor, se repite sola hasta 2 veces.
// Solo lecturas (GET): repetir un guardado o un pago podría duplicarlo.
const MAX_RETRIES = 2
api.interceptors.response.use(undefined, async (err) => {
  const config = err.config
  const retryable = !err.response || err.response.status >= 500
  if (!config || config.method !== 'get' || !retryable || axios.isCancel(err)) return Promise.reject(err)
  config.retries = (config.retries || 0) + 1
  if (config.retries > MAX_RETRIES) return Promise.reject(err)
  await new Promise(resolve => setTimeout(resolve, config.retries * 1000))
  return api(config)
})

// Manejar errores globalmente
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('vac_token')
      if (!window.location.pathname.includes('/fran/login')) {
        window.location.href = '/fran/login'
      }
    }
    return Promise.reject(err)
  }
)

// ── Eventos ─────────────────────────────────────────────────
export const getEvents = () => api.get('/events/')
export const getEvent = (id) => api.get(`/events/${id}`)

// ── Bookings ─────────────────────────────────────────────────
export const createMPBooking = (data) => api.post('/bookings/mercadopago', data)
export const createTransferBooking = (data) => api.post('/bookings/transfer', data)
export const getPickupPoints = () => api.get('/bookings/pickup-points')

// ── Auth ──────────────────────────────────────────────────────
export const login = (email, password) => api.post('/auth/login', { email, password })

// ── Admin ─────────────────────────────────────────────────────
export const adminGetBookings = (params) => api.get('/bookings/admin/all', { params })
export const adminConfirmTransfer = (data) => api.post('/bookings/transfer/confirm', data)
export const adminGetEvents = () => api.get('/events/admin/list')
export const adminCreateEvent = (data) => api.post('/events/', data)
export const adminUpdateEvent = (id, data) => api.put(`/events/${id}`, data)
export const adminDeleteEvent = (id) => api.delete(`/events/${id}`)
export const adminUploadEventImage = (id, file) => {
  const form = new FormData()
  form.append('file', file)
  return api.post(`/events/${id}/upload-image`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
}
export const adminGetDrivers = () => api.get('/drivers/')
export const adminCreateDriver = (data) => api.post('/drivers/', data)
export const adminVerifyDriver = (id) => api.put(`/drivers/${id}/verify`)
export const adminDeleteDriver = (id) => api.delete(`/drivers/${id}`)

// ── Asignación de choferes a eventos ───────────────────────
export const adminAssignDriver = (eventId, driverId) => api.post(`/events/${eventId}/assign-driver/${driverId}`)
export const adminUnassignDriver = (eventId, driverId) => api.delete(`/events/${eventId}/assign-driver/${driverId}`)
export const adminGetEventDrivers = (eventId) => api.get(`/events/${eventId}/drivers`)

// ── Vans ─────────────────────────────────────────────────────
export const adminGetVans = () => api.get('/vans/')
export const adminGetVanAssignments = (vanId) => api.get(`/vans/${vanId}/assignments`)
export const adminCreateVan = (data) => api.post('/vans/', data)
export const adminUpdateVan = (id, data) => api.put(`/vans/${id}`, data)
export const adminDeleteVan = (id) => api.delete(`/vans/${id}`)
export const adminAssignVan = (eventId, vanId) => api.post('/vans/assign', null, { params: { event_id: eventId, van_id: vanId } })
export const adminGetEventAvailability = (eventId) => api.get(`/vans/availability/event/${eventId}`)
export const adminGetVanAvailability = (vanId, start, end) => api.get(`/vans/${vanId}/availability`, { params: { start, end } })
export const adminUnassignVan = (eventId, vanId) => api.delete('/vans/unassign', { params: { event_id: eventId, van_id: vanId } })
export const adminGetEventVans = (eventId) => api.get(`/vans/event/${eventId}`)
export const adminGetVansByEvent = () => api.get('/vans/by-event')
export const getVanEvents = (vanId) => api.get(`/vans/assigned-events/${vanId}`)

// ── Gestión de pasajeros ──────────────────────────────────────
export const adminGetEventPassengers = (eventId) => api.get(`/bookings/events/${eventId}/passengers`)
export const adminReassignPassenger = (passengerId, vanId) => api.put(`/bookings/passengers/${passengerId}/reassign`, null, { params: { van_id: vanId } })
export const adminAutoAssignPassengers = (eventId) => api.post(`/bookings/events/${eventId}/auto-assign`)
export const adminGetBookingPassengers = (bookingId) => api.get(`/bookings/bookings/${bookingId}/passengers`)

// ── PWA Chofer ────────────────────────────────────────────────
export const vanLogin = (email, password) => api.post('/vans/login', { email, password })
export const getVanPassengers = (vanId, eventId) => api.get(`/driver/van/${vanId}/passengers`, { params: { event_id: eventId } })
export const scanPassengerQR = (vanId, qrCode, tripDirection) => api.post(`/driver/van/${vanId}/scan`, null, { params: { qr_code: qrCode, trip_direction: tripDirection } })
export const getVanStats = (vanId, eventId) => api.get(`/driver/van/${vanId}/stats`, { params: { event_id: eventId } })
export const updateVanDriver = (vanId, driverName, driverPhone) => api.put(`/vans/${vanId}/driver`, null, { params: { driver_name: driverName, driver_phone: driverPhone } })

// ── Estadísticas y reenvío de tickets ────────────────────────
export const adminResendTickets = (bookingId) => api.post(`/bookings/admin/${bookingId}/resend-tickets`)
export const adminGetStats = () => api.get('/bookings/admin/stats')

// Agregar estas funciones al archivo src/services/api.js

export const adminSuspendEvent = (eventId) =>
  api.post(`/events/${eventId}/suspend`)

export const adminReactivateEvent = (eventId) =>
  api.post(`/events/${eventId}/reactivate`)

export const adminGetRefunds = () =>
  api.get('/bookings/admin/refunds')

export const adminMarkRefunded = (bookingId, notes = '') =>
  api.post(`/bookings/admin/${bookingId}/refund`, { notes })

export const adminArchiveEvent = (eventId) =>
  api.post(`/events/${eventId}/archive`)

export const adminUnarchiveEvent = (eventId) =>
  api.post(`/events/${eventId}/unarchive`)

export const adminAutoArchive = () =>
  api.post('/events/auto-archive')

export const adminGetArchivedEvents = () =>
  api.get('/events/archived')

export const adminCancelBooking = (bookingId, reason = '') =>
  api.post(`/bookings/admin/${bookingId}/cancel`, { reason })

export default api