"use client";
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6 text-right font-sans" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* عنوان الصفحة الرئيسي */}
        <h1 className="text-4xl font-bold text-blue-900 mb-10 text-center">عن منصة أبطال المناخ</h1>
        
        {/* صندوق الرؤية والأهداف */}
        <div className="space-y-8 mb-12">
          <div className="bg-white p-8 rounded-3xl shadow-sm border-r-8 border-green-500">
            <h2 className="text-2xl font-bold text-green-700 mb-4">رؤيتنا</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              نعمل على تبسيط مفاهيم التغير المناخي للأطفال ليكونوا أبطالاً حقيقيين في حماية كوكبنا.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border-r-8 border-blue-500">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">ماذا سيتعلم الطالب؟</h2>
            <ul className="list-inside space-y-3 text-gray-700 text-lg">
              <li>• فهم ظاهرة الاحتباس الحراري.</li>
              <li>• طرق التكيف مع التغيرات البيئية.</li>
              <li>• كيفية تصميم مدن مستدامة.</li>
            </ul>
          </div>
        </div>

        {/* قسم التواصل - البريد الإلكتروني */}
        <div className="bg-blue-900 text-white p-10 rounded-3xl shadow-xl text-center">
          <h2 className="text-2xl font-bold mb-4">واجهتِك مشكلة؟</h2>
          <p className="text-blue-100 mb-6 text-lg">
            فريقنا جاهز لمساعدتكِ، راسلينا على الإيميل التالي:
          </p>
          <a 
            href="mailto:support@climateheroes.com" 
            className="inline-block bg-white text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-blue-50 transition-all text-xl"
            style={{ direction: 'ltr' }}
          >
            support@climateheroes.com
          </a>
        </div>

        {/* زر الرجوع */}
        <div className="mt-12 text-center">
          <Link href="/">
            <button className="text-blue-600 font-bold hover:underline flex items-center gap-2 mx-auto">
              ← العودة للرئيسية
            </button>
          </Link>
        </div>

      </div>
    </main>
  );
}