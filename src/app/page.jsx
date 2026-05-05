"use client";
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-right font-sans mb-20" dir="rtl">
      
      {/* قسم الترحيب (Hero Section) مع صورة الخلفية */}
      <header 
        className="relative py-24 px-6 text-center text-white overflow-hidden bg-cover bg-center"
        style={{ 
          backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.75), rgba(15, 23, 42, 0.75)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200')" 
        }}
      >
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            مرحباً بكِ في منصة أبطال المناخ
          </h1>
          <p className="text-lg md:text-2xl text-blue-100 mb-10 leading-relaxed">
            استكشفي دروسك وتفاعلي مع المحتوى التعليمي بطريقة ممتعة ومبتكرة.
          </p>
          <div className="flex justify-center">
            {/* تعديل: جعل الزر يفتح الوحدة الثانية مباشرة */}
            <Link href="/unit2/lesson1">
              <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-12 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300">
                ابدئي التعلم الآن
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* قسم ماذا ستتعلمين */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-900 text-center mb-16 font-sans">ماذا ستتعلمين اليوم؟</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
            <div className="text-5xl mb-4">🌍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 font-sans">علوم البيئة</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-sans">فهم عميق لكيفية عمل نظامنا البيئي وتوازنه.</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center border-t-4 border-t-green-400">
            <div className="text-5xl mb-4 text-yellow-500">💡</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 font-sans">حلول مبتكرة</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-sans">تعلم كيفية ابتكار حلول لمشاكل التغير المناخي العالمية.</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center border-t-4 border-t-orange-400">
            <div className="text-5xl mb-4 text-orange-500">🏗️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 font-sans">مشاريع عملية</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-sans">تطبيق ما تعلمتيه في مشاريع حقيقية ومؤثرة.</p>
          </div>
        </div>
      </section>

      {/* أزرار التنقل الثابتة في الأسفل */}
      <div className="fixed bottom-6 left-0 right-0 px-8 flex justify-between items-center z-50 pointer-events-none">
        <div className="pointer-events-auto">
          <button className="bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-400 py-2 px-8 rounded-full font-bold shadow-md cursor-not-allowed font-sans">
            ← السابق
          </button>
        </div>

        <div className="pointer-events-auto">
          {/* تعديل: جعل زر التالي ينقل للوحدة الثانية الدرس الأول */}
          <Link href="/unit2/lesson1">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-10 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all flex items-center gap-2 font-sans">
              التالي (بداية الوحدة 2) →
            </button>
          </Link>
        </div>
      </div>

    </main>
  );
}