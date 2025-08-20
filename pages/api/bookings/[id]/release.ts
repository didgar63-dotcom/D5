import type { NextApiRequest, NextApiResponse } from 'next'
import { bookings } from '../../_store'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query
  const b = bookings.find(x=>x.id===id)
  if(!b) return res.status(404).json({ error: 'booking not found' })
  if(req.method==='POST'){
    const { qc_passed = true } = req.body || {}
    b.escrow_status = qc_passed ? 'released' : 'hold'
    return res.status(200).json({ ok:true, booking: b })
  }
  return res.status(405).json({ error:'method not allowed' })
}
