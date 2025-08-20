import { v4 as uuidv4 } from 'uuid'

// simple in-memory stores
export const technicians = []
export const bookings = []

// seed sample technician (id stable)
const seedId = uuidv4()
technicians.push({ id: seedId, name: 'علی تهرانی', skills: ['ac_repair','plumbing','washing_machine'], rating: 4.8, city: 'تهران', available: true })

export function inferIntent(text=''){
  const t = (text||'').toLowerCase()
  if (t.includes('کولر') || t.includes('ac')) return { intent: 'ac_repair', base: 700000 }
  if (t.includes('پکیج')) return { intent: 'boiler_repair', base: 800000 }
  if (t.includes('لباسشویی') || t.includes('washing')) return { intent: 'washing_machine', base: 600000 }
  if (t.includes('برق')) return { intent: 'electrician', base: 500000 }
  return { intent: 'general', base: 450000 }
}

export function estimatePriceByIntent(intent){
  const map = { ac_repair: 700000, boiler_repair: 800000, washing_machine: 600000, electrician: 500000, general: 450000 }
  return map[intent] || 450000
}

export function matchTechnicians(booking){
  const pool = technicians.filter(t => t.available && (t.city === (booking.location?.city||'تهران')))
  const ranked = pool.map(t => ({
    tech: t,
    score: (t.skills.includes(booking.intent)?0.6:0) + (t.rating/5)*0.3 + (t.city===booking.location.city?0.1:0)
  })).sort((a,b)=>b.score-a.score).slice(0,5)
  return ranked
}

export function createBooking({customer_id='anon', text='', location={city:'تهران'}, preferred_time='هر زمان'}){
  const { intent, base } = inferIntent(text)
  const id = uuidv4()
  const booking = { id, customer_id, text, intent, location, preferred_time, status:'requested', price: base, escrow_status:'pending' }
  bookings.push(booking)
  return booking
}
