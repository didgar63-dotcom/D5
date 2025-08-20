import type { NextApiRequest, NextApiResponse } from 'next'
import { bookings, createBooking } from '../_store'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method === 'POST'){
    const booking = createBooking(req.body||{})
    return res.status(200).json({ ok:true, booking })
  }
  if(req.method === 'GET'){
    return res.status(200).json({ bookings })
  }
  return res.status(405).json({ error: 'method not allowed' })
}
