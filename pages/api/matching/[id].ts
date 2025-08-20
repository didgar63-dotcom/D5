import type { NextApiRequest, NextApiResponse } from 'next'
import { bookings, matchTechnicians } from '../_store'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query
  const b = bookings.find(x=>x.id===id)
  if(!b) return res.status(404).json({ error: 'booking not found' })
  const candidates = matchTechnicians(b)
  return res.status(200).json({ booking_id: b.id, candidates })
}
