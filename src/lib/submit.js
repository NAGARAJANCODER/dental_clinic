import { clinic } from '../data/site'

/**
 * Sends a form to the configured endpoint (JSON POST).
 * Returns { status: 'sent' | 'not-configured' | 'error', message? }.
 * Never reports success unless the backend actually accepted the request.
 */
export async function submitToEndpoint(endpoint, payload) {
  if (!endpoint) return { status: 'not-configured' }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error(`Request failed (${res.status})`)
    return { status: 'sent' }
  } catch (err) {
    return { status: 'error', message: err.message }
  }
}

export const whatsappLink = (text) =>
  `https://wa.me/${clinic.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const BOOKING_ENDPOINT = import.meta.env.VITE_BOOKING_ENDPOINT || ''
