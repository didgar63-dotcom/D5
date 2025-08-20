import useSWR from 'swr'
const fetcher = (url:string)=>fetch(url).then(r=>r.json())

export default function Dashboard(){
  const { data } = useSWR('/api/bookings', fetcher, { refreshInterval: 3000 })
  return (
    <div className="min-h-screen p-6 container grid gap-6">
      <h1 className="text-2xl font-extrabold">پنل تکنسین (دمو)</h1>
      <div className="card">
        <pre className="whitespace-pre-wrap text-sm">{JSON.stringify(data, null, 2)}</pre>
      </div>
    </div>
  )
}
