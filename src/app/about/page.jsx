"use client";
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6 text-right font-sans mb-20" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* عنوان الصفحة الرئيسي مع أيقونة */}
        <div className="text-center mb-12">
          <span className="text-6xl mb-4 block">🌱</span>
          <h1 className="text-4xl font-bold text-blue-900">عن منصة أبطال المناخ</h1>
          <p className="text-gray-500 mt-2">رحلتنا نحو كوكب أخضر ومستدام</p>
        </div>
        
        {/* صندوق الرؤية والأهداف */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-8 rounded-3xl shadow-sm border-t-8 border-green-500 hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-bold text-green-700 mb-4 flex items-center gap-2">
               <span>🎯</span> رؤيتنا
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              نطمح لبناء جيل واعي ومثقف بيئياً، من خلال تبسيط مفاهيم التغير المناخي المعقدة وتحويلها إلى مغامرات تعليمية ممتعة تجعل من الأطفال أبطالاً حقيقيين في حماية كوكبنا.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border-t-8 border-blue-500 hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">
              <span>📚</span> ماذا سيتعلم الطالب؟
            </h2>
            <ul className="space-y-3 text-gray-700 text-lg">
              <li className="flex items-center gap-2">✅ فهم ظاهرة الاحتباس الحراري ببساطة.</li>
              <li className="flex items-center gap-2">✅ اكتشاف طرق التكيف مع التغيرات البيئية.</li>
              <li className="flex items-center gap-2">✅ تعلم كيفية تصميم مدن مستدامة وصديقة للبيئة.</li>
              <li className="flex items-center gap-2">✅ أهمية الطاقة المتجددة في حياتنا اليومية.</li>
            </ul>
          </div>
        </div>

        {/* قسم التواصل - البريد الإلكتروني */}
        <div className="bg-linear-to-br from-blue-900 to-blue-800 text-white p-10 rounded-3xl shadow-xl text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-4">واجهتِك مشكلة تقنية؟</h2>
            <p className="text-blue-100 mb-8 text-lg">
              فريق "أبطال المناخ" جاهز لمساعدتكِ في أي وقت، راسلينا على الإيميل التالي:
            </p>
            <a 
              href="mailto:support@climateheroes.com" 
              className="inline-block bg-white text-blue-900 font-bold py-4 px-10 rounded-full hover:bg-blue-50 transition-all text-xl shadow-lg"
              style={{ direction: 'ltr' }}
            >
              support@climateheroes.com
            </a>
          </div>
          {/* لمسة جمالية خلفية */}
          <div className="absolute top-0 right-0 opacity-10 text-9xl transform translate-x-10 -translate-y-10">✉️</div>
        </div>

        {/* أزرار التنقل الثابتة (Navigation) */}
        <footer className="fixed bottom-6 left-0 right-0 px-8 flex justify-between items-center z-50">
          <div className="pointer-events-auto">
            <Link href="/exam">
              <button className="bg-white border border-blue-200 text-blue-600 py-2 px-8 rounded-full font-bold shadow-md hover:bg-blue-50 transition-all">
                ← العودة للاختبار
              </button>
            </Link>
          </div>

          <div className="pointer-events-auto">
            <Link href="/">
              <button className="bg-green-600 hover:bg-green-700 text-white py-2 px-10 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all flex items-center gap-2">
                الرئيسية 🏠
              </button>
            </Link>
          </div>
        </footer>

      </div>
    </main>
  );
}