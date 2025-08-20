export default function Pitch(){
  return (
    <div className="min-h-screen p-6 container grid gap-6">
      <h1 className="text-2xl font-extrabold">چرا دیدگر؟ نسخهٔ جذب سرمایه‌گذار</h1>
      <div className="card">
        <h2 className="text-xl font-bold mb-2">نوآوری‌های کلیدی</h2>
        <ul className="list-disc pr-6 space-y-2">
          <li>Motor هوش مصنوعی: تشخیص عیب از متن/عکس/ویدئو + تطبیق تکنسین + پاداش وفاداری هوشمند</li>
          <li>قیمت‌گذاری استاندارد (Blue Book الهام) + شکست هزینهٔ شفاف برای اعتماد کامل</li>
          <li>پرداخت امانی و چک‌لیست QC با مدارک قبل/بعد؛ ضد تقلب و ضد دور زدن</li>
          <li>آکادمی تأمین مهارت: تربیت تکنسین + جذب مستقیم داخل پلتفرم (VIP)</li>
        </ul>
      </div>
      <div className="card">
        <h2 className="text-xl font-bold mb-2">MVP آمادهٔ دیپلوی</h2>
        <p>فرم رزرو، Intent Detection، Cost Breakdown، لیست کاندیداهای تطبیق، APIهای کاملاً Serverless روی Vercel.</p>
      </div>
    </div>
  )
}
