export default function Unit2Lesson1() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 text-right" dir="rtl">
      {/* عنوان الدرس */}
      <header className="border-b-2 border-blue-100 pb-6 mb-8">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">الدرس الأول: مقدمة في الطاقة المتجددة</h1>
        <p className="text-gray-500 text-lg">في هذا الدرس، سنتعرف على مصادر الطاقة التي لا تنفد وكيف تحمي كوكبنا.</p>
      </header>

      {/* محتوى الدرس */}
      <section className="space-y-8">
        <div className="bg-green-50 p-6 rounded-2xl border-r-8 border-green-500">
          <h2 className="text-xl font-bold text-green-800 mb-3">ما هي الطاقة المتجددة؟</h2>
          <p className="text-gray-700 leading-relaxed">
            هي الطاقة المستمدة من الموارد الطبيعية التي تتجدد باستمرار ولا تنفد، مثل ضوء الشمس، والرياح، والمياه. 
            على عكس الوقود الحفري، فهي لا تلوث الهواء ولا تسبب الاحتباس الحراري.
          </p>
        </div>

        {/* مكان لصورة توضيحية */}
        <div className="relative w-full h-64 bg-gray-200 rounded-3xl overflow-hidden shadow-inner flex items-center justify-center">
           {/* تقدري هنا تستخدمي نفس فكرة الصور اللي عملناها وتسميها مثلا solar.jpg */}
           <p className="text-gray-400 font-bold">[هنا نضع صورة تعبر عن الطاقة الشمسية أو الرياح]</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white shadow-sm border border-gray-100 p-5 rounded-xl">
            <h3 className="font-bold text-blue-700 mb-2">☀️ الطاقة الشمسية</h3>
            <p className="text-sm text-gray-600">تحويل ضوء الشمس إلى كهرباء باستخدام الألواح الشمسية.</p>
          </div>
          <div className="bg-white shadow-sm border border-gray-100 p-5 rounded-xl">
            <h3 className="font-bold text-blue-700 mb-2">🌬️ طاقة الرياح</h3>
            <p className="text-sm text-gray-600">استخدام مراوح ضخمة لتوليد الطاقة من حركة الهواء.</p>
          </div>
        </div>
      </section>

      {/* زرار العودة للوحدة */}
      <footer className="mt-12 pt-8 border-t border-gray-100 text-center">
        <button className="text-blue-600 font-bold hover:underline">
          ← العودة لفهرس الوحدة الثانية
        </button>
      </footer>
    </div>
  );
}