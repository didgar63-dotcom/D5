import type { NextApiRequest, NextApiResponse } from 'next'
let store:any[] = []

export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method==='POST'){
    const { booking_id, filename='image.jpg', notes='' } = req.body || {}
    const lower = (notes||'').toLowerCase()
    let assessment = 'needs_inspection'
    if(filename.toLowerCase().includes('leak') || lower.includes('نشتی') || lower.includes('leak')) assessment='urgent_leak'
    else if(lower.includes('صدا') || lower.includes('گرم')) assessment='likely_repair'
    const record = { id: String(Date.now()), booking_id, filename, notes, assessment, created_at: new Date().toISOString() }
    store.push(record)
    return res.status(200).json({ ok:true, triage: record })
  }
  return res.status(405).json({ error:'method not allowed' })
}
