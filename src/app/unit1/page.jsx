"use client";
import Link from 'next/link';

export default function UnitOnePage() {
  const lessons = [
    {
      id: "lesson1",
      title: "الموضوع الأول: ما أعرفه من قبل",
      description: "تعرف على كيفية تفاعل الكائنات الحية مع العوامل غير الحية في البيئة.",
      image: "https://images.unsplash.com/photo-1500829243541-74b677fecc30?auto=format&fit=crop&q=80&w=400", 
      color: "border-green-500",
      btnColor: "bg-green-600",
      path: "/unit1/lesson1"
    },
    {
      id: "lesson2",
      title: "الموضوع الثاني: مراقبة التغير المناخي",
      description: "دراسة أثر النشاط البشري على درجات الحرارة العالمية ودور العلماء.",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400", 
      color: "border-blue-500",
      btnColor: "bg-blue-600",
      path: "/unit1/lesson2"
    },
    {
      id: "project",
      title: "مشروع الوحدة: مدن مستدامة",
      description: "ابتكار حلول عملية لبناء مدن خضراء صديقة للبيئة.",
      image: "/project.jpg", 
      color: "border-orange-500",
      btnColor: "bg-orange-600",
      path: "/unit1/project"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 text-right mb-24" dir="rtl">
      <h1 className="text-4xl font-bold text-blue-900 mb-12 text-center font-sans">الوحدات الدراسية</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lessons.map((lesson) => (
          <div 
            key={lesson.id} 
            className={`bg-white rounded-3xl shadow-lg overflow-hidden border-b-8 ${lesson.color} hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2`}
          >
            <div className="h-48 w-full bg-gray-100 overflow-hidden">
              <img 
                src={lesson.image} 
                alt={lesson.title} 
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = "https://via.placeholder.com/400x200?text=تحميل+الصورة..."; }}
              />
            </div>

            <div className="p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-800 h-14 overflow-hidden font-sans">
                {lesson.title}
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed h-12 overflow-hidden font-sans">
                {lesson.description}
              </p>
              
              <div className="pt-4">
                <Link href={lesson.path}>
                  <button className={`w-full ${lesson.btnColor} text-white py-3 rounded-xl font-bold hover:opacity-90 transition-opacity font-sans`}>
                    عرض الوحدة ←
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* الجزء اللي محتاجة تزوديه: أزرار التالي والسابق الثابتة */}
      <div className="fixed bottom-6 left-0 right-0 px-8 flex justify-between items-center z-50 pointer-events-none">
        {/* زر السابق: هيرجعك للصفحة الرئيسية */}
        <div className="pointer-events-auto">
          <Link href="/">
            <button className="bg-white/90 backdrop-blur-sm border border-blue-200 text-blue-600 py-2 px-8 rounded-full font-bold shadow-md hover:bg-blue-50 transition-all font-sans">
              ← السابق
            </button>
          </Link>
        </div>

        {/* زر التالي: هيوديكي لأول درس (الموضوع الأول) */}
        <div className="pointer-events-auto">
          <Link href="/unit1/lesson1">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-10 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all font-sans">
              التالي →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}