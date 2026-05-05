"use client";
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans" dir="rtl">
      
      {/* قسم الترحيب (Hero Section) مع خلفية صورة */}
      <section 
        className="relative py-24 px-6 text-center text-white overflow-hidden bg-cover bg-center"
        style={{ 
          // تم استخدام صورة مع تدرج لوني غامق (Overlay) لضمان وضوح النص الأبيض
          backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200')" 
        }}
      >
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            مرحباً بكِ في منصة أبطال المناخ
          </h1>
          <p className="text-lg md:text-2xl text-blue-100 mb-10 leading-relaxed">
            استكشفي دروسك وتفاعلي مع المحتوى التعليمي بطريقة ممتعة ومبتكرة.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/unit1">
              <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-10 rounded-full shadow-xl transform hover:scale-105 transition-all duration-300">
                ابدئي التعلم الآن
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* قسم ماذا ستتعلمين (Cards Section) */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-900 text-center mb-16">ماذا ستتعلمين اليوم؟</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* كارت علوم البيئة */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
            <div className="text-5xl mb-4 text-blue-500">🌍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">علوم البيئة</h3>
            <p className="text-gray-500 text-sm leading-relaxed">فهم عميق لكيفية عمل نظامنا البيئي وتوازنه.</p>
          </div>

          {/* كارت حلول مبتكرة */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center border-t-4 border-t-green-400">
            <div className="text-5xl mb-4 text-yellow-500">💡</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">حلول مبتكرة</h3>
            <p className="text-gray-500 text-sm leading-relaxed">تعلم كيفية ابتكار حلول لمشاكل التغير المناخي العالمية.</p>
          </div>

          {/* كارت مشاريع عملية */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center border-t-4 border-t-orange-400">
            <div className="text-5xl mb-4 text-orange-500">🏗️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">مشاريع عملية</h3>
            <p className="text-gray-500 text-sm leading-relaxed">تطبيق ما تعلمته في مشاريع حقيقية ومؤثرة.</p>
          </div>
        </div>
      </section>

    </main>
  );
}