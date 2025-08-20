import { useState } from 'react'

export default function Book(){
  const [text, setText] = useState('لباسشویی خطای E21 می‌دهد و صدای غیرعادی دارد')
  const [city, setCity] = useState('تهران')
  const [result, setResult] = useState<any>(null)

  async function submit(){
    const r = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, location: { city } })
    }).then(r=>r.json())
    if(r?.booking){
      const id = r.booking.id
      const [cost, match] = await Promise.all([
        fetch(`/api/bookings/${id}/cost_breakdown`).then(r=>r.json()),
        fetch(`/api/matching/${id}`).then(r=>r.json()),
      ])
      setResult({ booking: r.booking, cost, match })
    }
  }

  return (
    <div className="min-h-screen p-6 container grid gap-6">
      <h1 className="text-2xl font-extrabold">رزرو خدمت</h1>
      <div className="card grid gap-3">
        <label>شرح مشکل</label>
        <textarea value={text} onChange={e=>setText(e.target.value)} rows={4} />
        <label>شهر</label>
        <input value={city} onChange={e=>setCity(e.target.value)} />
        <button onClick={submit} className="bg-indigo-500 hover:bg-indigo-600">ثبت و برآورد</button>
      </div>

      {result && (
        <div className="grid gap-4">
          <div className="card">
            <h2 className="font-bold mb-2">نتیجهٔ تشخیص اولیه</h2>
            <p>Intent: <b>{result.booking.intent}</b></p>
          </div>
          <div className="card">
            <h2 className="font-bold mb-2">شکست هزینه</h2>
            <pre className="whitespace-pre-wrap text-sm">{JSON.stringify(result.cost.breakdown, null, 2)}</pre>
          </div>
          <div className="card">
            <h2 className="font-bold mb-2">کاندیداهای تکنسین</h2>
            <pre className="whitespace-pre-wrap text-sm">{JSON.stringify(result.match.candidates, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  )
}
