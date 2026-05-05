import Link from 'next/link';

export default function UnitsPage() {
  const allUnits = [
    {
      id: 1,
      title: "الوحدة الأولى: أبطال المناخ",
      description: "رحلة لاستكشاف كوكب الأرض وكيفية حمايته.",
      path: "/unit1",
      icon: "🌍",
      color: "bg-blue-600"
    },
    {
      id: 2,
      title: "الوحدة الثانية: الطاقة المتجددة",
      description: "قريباً.. تعلم كيف نحصل على طاقة نظيفة من الشمس والرياح.",
      path: "#", // لسه مجهزناش الوحدة التانية
      icon: "☀️",
      color: "bg-gray-400"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto py-16 px-6 text-right" dir="rtl">
      <h1 className="text-4xl font-black text-blue-900 mb-4">المنهج الدراسي</h1>
      <p className="text-gray-600 mb-12 text-xl font-sans">اختر الوحدة التي تريد دراستها اليوم يا بطل!</p>

      <div className="grid md:grid-cols-2 gap-8">
        {allUnits.map((unit) => (
          <div key={unit.id} className="bg-white border-2 border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all">
            <div className="text-5xl mb-6">{unit.icon}</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">{unit.title}</h2>
            <p className="text-gray-500 mb-8 font-sans">{unit.description}</p>
            
            <Link href={unit.path}>
              <button className={`w-full ${unit.color} text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:opacity-90 transition-all`}>
                {unit.id === 1 ? "دخول الوحدة ←" : "قريباً..."}
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}