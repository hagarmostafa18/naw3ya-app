"use client";
import Link from 'next/link';

export default function LessonOne() {
  return (
    <main className="min-h-screen bg-white py-12 px-6 text-right mb-20" dir="rtl">
      
      {/* عنوان الدرس */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-3xl font-bold text-green-700 inline-block border-b-4 border-green-500 pb-2">
          ما أعرفه من قبل
        </h1>
      </div>

      {/* المحتوى النصي */}
      <div className="max-w-4xl mx-auto bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm mb-10">
        <p className="text-gray-700 leading-loose text-lg">
          لقد درستِ سابقاً أنواعاً مختلفة من صور تكيف أجسام الكائنات الحية وسلوكها. في هذه الوحدة، سنفكر كيف تؤثر العوامل غير الحية في دورة حياة الكائنات الحية. وتشمل هذه العوامل: التربة، والهواء، والماء، وضوء الشمس.
        </p>
      </div>

      {/* الكروت الصغيرة (هواء، ماء، ضوء) */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-blue-50 p-6 rounded-xl text-center border border-blue-100">
          <div className="text-4xl mb-3">🌬️</div>
          <h3 className="font-bold text-blue-800 mb-2">الهواء</h3>
          <p className="text-sm text-blue-600">عامل أساسي يؤثر في الكائنات الحية.</p>
        </div>
        <div className="bg-cyan-50 p-6 rounded-xl text-center border border-cyan-100">
          <div className="text-4xl mb-3">💧</div>
          <h3 className="font-bold text-cyan-800 mb-2">الماء</h3>
          <p className="text-sm text-cyan-600">عامل أساسي يؤثر في الكائنات الحية.</p>
        </div>
        <div className="bg-yellow-50 p-6 rounded-xl text-center border border-yellow-100">
          <div className="text-4xl mb-3">☀️</div>
          <h3 className="font-bold text-yellow-800 mb-2">الضوء</h3>
          <p className="text-sm text-yellow-600">عامل أساسي يؤثر في الكائنات الحية.</p>
        </div>
      </div>

      {/* زرار التالي الأخضر اللي في نص الصفحة (اختياري) */}
      <div className="max-w-4xl mx-auto text-left mb-20">
        <Link href="/unit1/lesson2">
          <button className="bg-green-600 hover:bg-green-700 text-white py-3 px-10 rounded-full font-bold shadow-md transition-all">
            التالي: مراقبة التغير المناخي ←
          </button>
        </Link>
      </div>

      {/* أزرار التنقل الثابتة (Navigation) اللي تحت خالص */}
      <div className="fixed bottom-6 left-0 right-0 px-8 flex justify-between items-center z-50 pointer-events-none">
        {/* زر السابق: يرجعك لصفحة الوحدات */}
        <div className="pointer-events-auto">
          <Link href="/unit1">
            <button className="bg-white/90 backdrop-blur-sm border border-blue-200 text-blue-600 py-2 px-8 rounded-full font-bold shadow-md hover:bg-blue-50 transition-all font-sans">
              ← السابق
            </button>
          </Link>
        </div>

        {/* زر التالي: يوديكي للدرس التاني */}
        <div className="pointer-events-auto">
          <Link href="/unit1/lesson2">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-10 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all font-sans">
              التالي →
            </button>
          </Link>
        </div>
      </div>

    </main>
  );
}