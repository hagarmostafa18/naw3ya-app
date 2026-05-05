"use client";
import Link from 'next/link';

export default function ProjectPage() {
  return (
    <main className="min-h-screen bg-white py-12 px-6 text-right mb-24" dir="rtl">
      
      {/* رأس المشروع */}
      <div className="max-w-4xl mx-auto bg-blue-900 text-white p-10 rounded-3xl shadow-xl text-center mb-10">
        <p className="text-blue-300 font-bold mb-2">حل المشكلات كعالم</p>
        <h1 className="text-3xl md:text-4xl font-bold mb-6">مشروع الوحدة: بناء مدن صديقة للبيئة</h1>
        <p className="text-lg text-blue-100 leading-relaxed">
          في هذا النشاط، سنطبق ما تعلمناه عن السلوك والنشاط الإنساني وكيف يغير في البيئة. سنبتكر حلولاً لمواجهة التغير المناخي من خلال تصميم مدينة خضراء مستدامة.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 mb-12">
        {/* فكر في المشكلة */}
        <div className="border-2 border-dashed border-blue-300 p-8 rounded-3xl bg-blue-50/30">
          <h2 className="text-xl font-bold text-blue-900 mb-4">فكر في المشكلة:</h2>
          <ul className="space-y-3 text-gray-700">
            <li>• كيف يمكننا تصميم نظام بيئي أو نموذج مصغر لمدينة خضراء يقلل من تأثير التلوث على كوكب الأرض؟</li>
            <li>• ما هي الأدوات المطلوبة لمراقبة تأثيرنا؟</li>
            <li>• كيف نحقق مزيداً من الاستدامة؟</li>
          </ul>
        </div>

        {/* مهمة البطل */}
        <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 text-center flex flex-col items-center justify-center">
          <div className="text-5xl mb-4">🏗️</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">مهمة البطل</h2>
          <p className="text-gray-500">ارسم أو صمم نموذجاً لمدينتك المستقبلية التي تحمي المناخ!</p>
        </div>
      </div>

      {/* زر الاختبار الكبير في منتصف الصفحة */}
      <div className="max-w-4xl mx-auto text-center mb-20">
        <Link href="/exam">
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-4 px-12 rounded-full font-bold shadow-2xl transform hover:scale-110 transition-all flex items-center gap-3 mx-auto">
            🚀 لقد أنهيت الوحدة.. هيا نختبر معلوماتنا!
          </button>
        </Link>
      </div>

      {/* أزرار التنقل الثابتة (Navigation) */}
      <div className="fixed bottom-6 left-0 right-0 px-8 flex justify-between items-center z-50 pointer-events-none">
        {/* زر السابق: يرجعك للدرس الثاني */}
        <div className="pointer-events-auto">
          <Link href="/unit1/lesson2">
            <button className="bg-white/90 backdrop-blur-sm border border-blue-200 text-blue-600 py-2 px-8 rounded-full font-bold shadow-md hover:bg-blue-50 transition-all font-sans">
              ← السابق
            </button>
          </Link>
        </div>

        {/* زر التالي الأزرق: يوديكي لصفحة الاختبار */}
        <div className="pointer-events-auto">
          <Link href="/exam">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-10 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all font-sans">
              التالي (الاختبار) →
            </button>
          </Link>
        </div>
      </div>

    </main>
  );
}