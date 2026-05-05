"use client";
import { useState } from "react";

export default function QuizPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    alert("أحسنت يا بطل! تم استلام إجاباتك بنجاح.");
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-blue-900">اختبار تقييمي</h1>
        <p className="text-gray-500">قياس مدى استيعاب مفاهيم التغير المناخي</p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* السؤال الأول */}
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <p className="font-bold text-lg mb-4 text-right">1. هل الغازات الدفيئة تساهم في ارتفاع درجة حرارة الأرض؟</p>
            <div className="flex flex-row-reverse gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="q1" required className="w-5 h-5" /> صح
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="q1" className="w-5 h-5" /> خطأ
              </label>
            </div>
          </div>

          {/* السؤال الثاني */}
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <p className="font-bold text-lg mb-4 text-right">2. هل التشجير يساعد في تقليل نسبة الكربون في الجو؟</p>
            <div className="flex flex-row-reverse gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="q2" required className="w-5 h-5" /> صح
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="q2" className="w-5 h-5" /> خطأ
              </label>
            </div>
          </div>

          {/* السؤال الثالث */}
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <p className="font-bold text-lg mb-4 text-right">3. هل استخدام البلاستيك مفيد للبيئة البحرية؟</p>
            <div className="flex flex-row-reverse gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="q3" required className="w-5 h-5" /> صح
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="q3" className="w-5 h-5" /> خطأ
              </label>
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-800 transition-all">
            تأكيد الإجابات
          </button>
        </form>
      ) : (
        <div className="text-center p-10 bg-green-50 rounded-2xl border-2 border-green-200">
          <h2 className="text-2xl font-bold text-green-700 mb-2">تم الإرسال!</h2>
          <p className="text-green-600">شكراً لمشاركتك في حماية كوكبنا.</p>
          <button onClick={() => setSubmitted(false)} className="mt-4 text-blue-600 underline">إعادة الاختبار</button>
        </div>
      )}
    </div>
  );
}