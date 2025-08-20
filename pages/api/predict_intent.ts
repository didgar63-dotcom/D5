import type { NextApiRequest, NextApiResponse } from 'next'
import { inferIntent } from './_store'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  const { text='' } = req.body || {}
  const r = inferIntent(text)
  return res.status(200).json({ intent: r.intent, confidence: 0.7 })
}
