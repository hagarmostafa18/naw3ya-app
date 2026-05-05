export default function Unit2Lesson2() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 text-right" dir="rtl">
      {/* رأس الصفحة */}
      <header className="border-b-2 border-green-100 pb-6 mb-8">
        <h1 className="text-3xl font-bold text-green-700 mb-2">الدرس الثاني: كيف نوفر الطاقة؟</h1>
        <p className="text-gray-500 text-lg">خطوات بسيطة تجعل منك بطلاً يحمي كوكب الأرض كل يوم.</p>
      </header>

      {/* محتوى الدرس */}
      <section className="grid gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-blue-800 mb-4">لماذا يجب أن نوفر الكهرباء؟</h2>
          <p className="text-gray-700 leading-relaxed">
            توفير الكهرباء يعني حرق وقود أقل في محطات الطاقة، مما يقلل من الدخان والغازات الضارة التي ترفع درجة حرارة الأرض. 
            كل لمبة تطفئها تساعد الشجر والحيوانات على العيش في بيئة أفضل.
          </p>
        </div>

        {/* نصائح عملية */}
        <div className="bg-blue-50 p-6 rounded-2xl border-r-8 border-blue-500">
          <h2 className="text-xl font-bold text-blue-900 mb-4">نصائح ذكية للترشيد:</h2>
          <ul className="list-disc list-inside space-y-3 text-gray-700 mr-4">
            <li>اطفئ الأنوار عند مغادرة الغرفة.</li>
            <li>اعتمد على ضوء الشمس في النهار بدلاً من المصابيح.</li>
            <li>لا تترك شاحن الموبايل في القابس إذا لم تكن تستخدمه.</li>
            <li>استخدم المصابيح الموفرة للطاقة (LED).</li>
          </ul>
        </div>

        {/* تحدي البطل الصغير */}
        <div className="bg-orange-100 p-6 rounded-2xl text-center">
          <h3 className="text-xl font-bold text-orange-700 mb-2">🌟 تحدي اليوم</h3>
          <p className="text-orange-900 font-medium">
            تأكد من إطفاء جميع الأجهزة غير المستخدمة في منزلك قبل النوم اليوم!
          </p>
        </div>
      </section>

      {/* التنقل */}
      <footer className="mt-12 flex justify-between items-center pt-8 border-t border-gray-100">
        <button className="text-gray-400 font-bold cursor-not-allowed">
           الدرس القادم (قريباً)
        </button>
        <button className="text-green-600 font-bold hover:underline">
          ← العودة للدرس السابق
        </button>
      </footer>
    </div>
  );
}