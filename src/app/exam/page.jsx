"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ExamPage() {
  const router = useRouter();

  const handleFinishExam = () => {
    // رسالة التشجيع
    alert("شاطر! لقد أديت الاختبار بنجاح يا بطل المناخ 🌟");
    // الانتقال للصفحة التالية
    router.push('/about');
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 text-right mb-24" dir="rtl">
      
      <header className="text-center mb-12">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">اختبار تقييمي</h1>
        <p className="text-gray-500">قياس مدى استيعاب مفاهيم التغير المناخي</p>
      </header>

      <section className="space-y-6">
        {/* السؤال الأول */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <p className="font-bold text-gray-800 mb-4 text-lg">1. هل الغازات الدفيئة تساهم في ارتفاع درجة حرارة الأرض؟</p>
          <div className="flex gap-8 justify-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <span>خطأ</span>
              <input type="radio" name="q1" className="w-5 h-5 accent-blue-600"/>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <span>صح</span>
              <input type="radio" name="q1" className="w-5 h-5 accent-blue-600"/>
            </label>
          </div>
        </div>

        {/* السؤال الثاني */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <p className="font-bold text-gray-800 mb-4 text-lg">2. هل التشجير يساعد في تقليل نسبة الكربون في الجو؟</p>
          <div className="flex gap-8 justify-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <span>خطأ</span>
              <input type="radio" name="q2" className="w-5 h-5 accent-blue-600"/>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <span>صح</span>
              <input type="radio" name="q2" className="w-5 h-5 accent-blue-600"/>
            </label>
          </div>
        </div>

        {/* السؤال الثالث */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <p className="font-bold text-gray-800 mb-4 text-lg">3. هل استخدام البلاستيك مفيد للبيئة البحرية؟</p>
          <div className="flex gap-8 justify-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <span>خطأ</span>
              <input type="radio" name="q3" className="w-5 h-5 accent-blue-600"/>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <span>صح</span>
              <input type="radio" name="q3" className="w-5 h-5 accent-blue-600"/>
            </label>
          </div>
        </div>

        {/* زرار تأكيد الإجابات اللي بيظهر الرسالة وينقل الصفحة */}
        <button 
          onClick={handleFinishExam} 
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-md mt-4"
        >
          تأكيد الإجابات
        </button>
      </section>

      {/* أزرار التنقل السفلية */}
      <footer className="fixed bottom-6 left-0 right-0 px-8 flex justify-between items-center z-50">
        <Link href="/unit2/lesson2">
          <button className="bg-white border border-blue-200 text-blue-600 py-2 px-8 rounded-full font-bold shadow-md hover:bg-blue-50 transition-all pointer-events-auto">
            ← السابق
          </button>
        </Link>

        <Link href="/about">
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-10 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all pointer-events-auto">
            التالي →
          </button>
        </Link>
      </footer>
    </div>
  );
}