"use client";
import Link from 'next/link';

export default function Unit2Lesson2() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 text-right mb-24" dir="rtl">
      
      {/* عنوان الدرس الثاني */}
      <header className="text-center mb-12">
        <h1 className="text-3xl font-bold text-green-700 mb-2">الدرس الثاني: كيف نوفر الطاقة؟</h1>
        <p className="text-gray-500">خطوات بسيطة تجعل منك بطلاً يحمي كوكب الأرض كل يوم.</p>
      </header>

      <section className="space-y-8">
        {/* لماذا يجب أن نوفر الكهرباء؟ */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold text-blue-800 mb-4 text-center">لماذا يجب أن نوفر الكهرباء؟</h2>
          <p className="text-gray-600 leading-relaxed text-center italic">
            توفير الكهرباء يعني حرق وقود أقل في محطات الطاقة، مما يقلل من الدخان والغازات الضارة التي ترفع درجة حرارة الأرض. 
            كل لمبة تطفئها تساعد الشجر والحيوانات على العيش في بيئة أفضل.
          </p>
        </div>

        {/* نصائح ذكية للترشيد */}
        <div className="bg-blue-50/50 p-8 rounded-3xl border-r-8 border-blue-600 shadow-sm">
          <h3 className="text-xl font-bold text-blue-900 mb-6 underline">نصائح ذكية للترشيد:</h3>
          <ul className="space-y-4 text-gray-700 font-bold">
            <li className="flex items-center gap-3">✨ اطفئ الأنوار عند مغادرة الغرفة.</li>
            <li className="flex items-center gap-3">☀️ اعتمد على ضوء الشمس في النهار بدلاً من المصابيح.</li>
            <li className="flex items-center gap-3">🔌 لا تترك شاحن الموبايل في القابس إذا لم تكن تستخدمه.</li>
            <li className="flex items-center gap-3">💡 استخدم المصابيح الموفرة للطاقة (LED).</li>
          </ul>
        </div>

        {/* تحدي اليوم */}
        <div className="bg-orange-100/50 p-6 rounded-2xl text-center border-2 border-dashed border-orange-300">
          <p className="text-orange-800 font-bold text-lg">🌟 تحدي اليوم</p>
          <p className="text-orange-700 italic">تأكد من إطفاء جميع الأجهزة غير المستخدمة في منزلك قبل النوم اليوم!</p>
        </div>
      </section>

      {/* أزرار التنقل السفلية */}
      <footer className="fixed bottom-6 left-0 right-0 px-8 flex justify-between items-center z-50">
        <div className="pointer-events-auto">
          <Link href="/unit2/lesson1">
            <button className="bg-white border border-blue-200 text-blue-600 py-2 px-8 rounded-full font-bold shadow-md hover:bg-blue-50 transition-all">
              ← السابق (الدرس 1)
            </button>
          </Link>
        </div>

        <div className="pointer-events-auto">
          {/* تعديل هاجر: الزرار هنا يروح للاختبار */}
          <Link href="/exam">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-10 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all">
              ابدأ الاختبار النهائي →
            </button>
          </Link>
        </div>
      </footer>
    </div>
  );
}