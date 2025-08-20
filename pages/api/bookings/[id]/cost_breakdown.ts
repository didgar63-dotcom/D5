import type { NextApiRequest, NextApiResponse } from 'next'
import { bookings, estimatePriceByIntent } from '../../_store'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query
  const b = bookings.find(x=>x.id===id)
  if(!b) return res.status(404).json({ error: 'booking not found' })
  const base = b.price || estimatePriceByIntent(b.intent)
  const urgencyMultiplier = (b.preferred_time||'').toString().includes('ASAP') ? 1.25 : 1.0
  const travel = 50000
  const parts = Math.round(base*0.35)
  const subtotal = Math.round(base*urgencyMultiplier + travel + parts)
  const platformFee = Math.round(subtotal*0.12)
  const total = subtotal + platformFee
  return res.status(200).json({ booking_id: b.id, intent: b.intent, breakdown: { base_labor: base, parts_estimate: parts, travel_fee: travel, urgency_multiplier: urgencyMultiplier, subtotal, platform_fee: platformFee, total } })
}
