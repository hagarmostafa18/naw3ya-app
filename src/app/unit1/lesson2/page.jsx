"use client";
import Link from 'next/link';

export default function LessonTwo() {
  return (
    <main className="min-h-screen bg-white py-12 px-6 text-right mb-24" dir="rtl">
      
      {/* عنوان الدرس الثاني */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-3xl font-bold text-orange-700 inline-block border-b-4 border-orange-500 pb-2">
          مراقبة التغير المناخي
        </h1>
      </div>

      {/* أثر النشاط الإنساني */}
      <div className="max-w-4xl mx-auto bg-orange-50/50 p-8 rounded-3xl border border-orange-100 mb-8">
        <h2 className="text-2xl font-bold text-orange-800 mb-4">أثر النشاط الإنساني</h2>
        <p className="text-gray-700 leading-relaxed text-lg italic">
          "تؤدي السلوكيات الإنسانية الخاطئة إلى تغيرات ملحوظة في درجات الحرارة العالمية. ومن خلال مراقبة هذه التغيرات، يمكننا تحديد مدى تأثيرنا على الكوكب."
        </p>
      </div>

      {/* من يستجيب لهذه التغيرات؟ */}
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl border-r-8 border-blue-900 shadow-sm mb-12">
        <h3 className="text-xl font-bold text-blue-900 mb-6">من يستجيب لهذه التغيرات؟</h3>
        <ul className="space-y-4">
          <li className="flex items-center gap-3 text-gray-700">
            <span>🔍</span>
            <p><strong>العلماء:</strong> يجمعون البيانات ويحللونها لفهم ما يحدث.</p>
          </li>
          <li className="flex items-center gap-3 text-gray-700">
            <span>🛠️</span>
            <p><strong>المهندسون:</strong> يبتكرون حلولاً للتخفيف من أثر السلوك الإنساني.</p>
          </li>
          <li className="flex items-center gap-3 text-gray-700">
            <span>🤝</span>
            <p><strong>المجتمع:</strong> يفكر في كيفية المساعدة في حماية البيئة.</p>
          </li>
        </ul>
      </div>

      {/* زرار التالي البرتقالي - تم تعديله ليروح للوحدة الثانية الدرس الأول */}
      <div className="max-w-4xl mx-auto text-left mb-20">
        <Link href="/unit2/lesson1">
          <button className="bg-orange-600 hover:bg-orange-700 text-white py-3 px-10 rounded-2xl font-bold shadow-md transition-all">
            التالي: مشروع الوحدة ←
          </button>
        </Link>
      </div>

      {/* أزرار التنقل الثابتة (Navigation) */}
      <div className="fixed bottom-6 left-0 right-0 px-8 flex justify-between items-center z-50 pointer-events-none">
        {/* زر السابق: يرجعك للدرس الأول */}
        <div className="pointer-events-auto">
          <Link href="/unit1/lesson1">
            <button className="bg-white/90 backdrop-blur-sm border border-blue-200 text-blue-600 py-2 px-8 rounded-full font-bold shadow-md hover:bg-blue-50 transition-all font-sans">
              ← السابق
            </button>
          </Link>
        </div>

        {/* زر التالي الأزرق - تم تعديله أيضاً ليروح للوحدة الثانية الدرس الأول */}
        <div className="pointer-events-auto">
          <Link href="/unit2/lesson1">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-10 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all font-sans">
              التالي →
            </button>
          </Link>
        </div>
      </div>

    </main>
  );
}