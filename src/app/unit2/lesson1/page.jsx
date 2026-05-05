"use client";
import Link from 'next/link';

export default function Unit2Lesson1() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 text-right mb-24" dir="rtl">
      {/* عنوان الدرس */}
      <header className="border-b-2 border-blue-100 pb-6 mb-8">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">الدرس الأول: مقدمة في الطاقة المتجددة</h1>
        <p className="text-gray-500 text-lg">في هذا الدرس، سنتعرف على مصادر الطاقة التي لا تنفد وكيف تحمي كوكبنا.</p>
      </header>

      {/* محتوى الدرس */}
      <section className="space-y-8">
        <div className="bg-green-50 p-6 rounded-2xl border-r-8 border-green-500">
          <h2 className="text-xl font-bold text-green-800 mb-3">ما هي الطاقة المتجددة؟</h2>
          <p className="text-gray-700 leading-relaxed">
            هي الطاقة المستمدة من الموارد الطبيعية التي تتجدد باستمرار ولا تنفد، مثل ضوء الشمس، والرياح، والمياه. 
            على عكس الوقود الحفري، فهي لا تلوث الهواء ولا تسبب الاحتباس الحراري.
          </p>
        </div>

        {/* --- قسم الصورة اللي سميتيها solar.jpg --- */}
        <div className="relative w-full h-80 bg-gray-100 rounded-3xl overflow-hidden shadow-md border-4 border-white">
           <img 
            src="/solar.jpg" 
            alt="طاقة الشمس المتجددة" 
            className="w-full h-full object-cover"
           />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white shadow-sm border border-gray-100 p-5 rounded-xl border-t-4 border-t-yellow-400">
            <h3 className="font-bold text-blue-700 mb-2">☀️ الطاقة الشمسية</h3>
            <p className="text-sm text-gray-600">تحويل ضوء الشمس إلى كهرباء باستخدام الألواح الشمسية.</p>
          </div>
          <div className="bg-white shadow-sm border border-gray-100 p-5 rounded-xl border-t-4 border-t-blue-400">
            <h3 className="font-bold text-blue-700 mb-2">🌬️ طاقة الرياح</h3>
            <p className="text-sm text-gray-600">استخدام مراوح ضخمة لتوليد الطاقة من حركة الهواء.</p>
          </div>
        </div>
      </section>

      {/* أزرار التنقل السفلية */}
      <footer className="fixed bottom-6 left-0 right-0 px-8 flex justify-between items-center z-50">
        <div className="pointer-events-auto">
          <Link href="/unit1/lesson2">
            <button className="bg-white border border-gray-200 text-gray-600 py-2 px-8 rounded-full font-bold shadow-md hover:bg-gray-50 transition-all">
              ← السابق
            </button>
          </Link>
        </div>

        <div className="pointer-events-auto">
          <Link href="/unit2/lesson2">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-10 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all">
              التالي →
            </button>
          </Link>
        </div>
      </footer>
    </div>
  );
}