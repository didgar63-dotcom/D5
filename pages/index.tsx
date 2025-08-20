import Link from 'next/link'

export default function Home(){
  return (
    <div className="min-h-screen p-6">
      <header className="container flex justify-between items-center">
        <h1 className="text-2xl font-extrabold">دیدگر — خدمت‌رسان برتر</h1>
        <nav className="flex gap-3">
          <Link className="link" href="/book">رزرو خدمت</Link>
          <Link className="link" href="/dashboard">پنل تکنسین</Link>
        </nav>
      </header>

      <main className="container grid gap-6 mt-8">
        <section className="card">
          <h2 className="text-xl font-bold mb-2">بهترین اپ و سایت خدماتی ایران 💎</h2>
          <p className="opacity-90">عیب‌یابی هوشمند، تطبیق تکنسین، شکست هزینه‌ی شفاف، پرداخت امانی (Escrow) و گارانتی کیفیت.</p>
          <div className="mt-4 flex gap-3">
            <Link className="bg-indigo-500 hover:bg-indigo-600 rounded-xl px-4 py-2" href="/book">شروع رزرو</Link>
            <Link className="bg-white/10 hover:bg-white/20 rounded-xl px-4 py-2" href="/pitch">چرا ما؟</Link>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-4">
          {[
            ["عیب‌یابی خودکار", "متن/عکس/ویدئو → تشخیص اولیه"],
            ["قیمت‌گذاری استاندارد", "اجرت، قطعات، ایاب‌وذهاب — شفاف"],
            ["ضد دور زدن", "امتیاز وفاداری + گارانتی + Escrow"]
          ].map((x,i)=>(
            <div key={i} className="card">
              <h3 className="font-bold mb-1">{x[0]}</h3>
              <p className="opacity-90">{x[1]}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
