"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./globals.css";

export default function RootLayout({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // رجعتلك كل خانات البيانات اللي كانت في تصميمك الأصلي
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    country: "مصر",
    phone: "",
    password: ""
  });

  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (formData.username && formData.password === "123") {
      setIsLoggedIn(true);
    } else {
      alert("تأكد من كتابة اسمك وكلمة المرور الصحيحة (123)");
    }
  };

  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gray-50 flex flex-col min-h-screen">
        {!isLoggedIn ? (
          /* --- شاشة التسجيل الاحترافية (التصميم اللي بتحبيه) --- */
          <div className="flex items-center justify-center min-h-screen bg-blue-900 py-10 px-4">
            <div className="max-w-xl w-full bg-white p-8 rounded-3xl shadow-2xl text-right">
              <div className="text-center mb-8">
                <div className="text-5xl mb-3">🌟</div>
                <h1 className="text-2xl font-bold text-blue-900">تسجيل بطل جديد</h1>
                <p className="text-gray-500 text-sm font-bold">أدخل بياناتك بالكامل لتبدأ المغامرة</p>
              </div>

              <form onSubmit={handleLogin} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-gray-700 mb-1 font-bold italic">اسم الطالب</label>
                  <input type="text" name="username" onChange={handleChange} className="w-full p-3 border rounded-xl outline-none focus:border-green-500 bg-gray-50 text-right" placeholder="اكتب اسمك..." required />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-gray-700 mb-1 font-bold italic">البريد الإلكتروني</label>
                  <input type="email" name="email" onChange={handleChange} className="w-full p-3 border rounded-xl outline-none focus:border-green-500 bg-gray-50 text-right" placeholder="example@mail.com" required />
                </div>

                <div>
                  <label className="block text-gray-700 mb-1 font-bold italic">البلد</label>
                  <select name="country" onChange={handleChange} className="w-full p-3 border rounded-xl outline-none focus:border-green-500 bg-gray-50">
                    <option>مصر 🇪🇬</option>
                    <option>السعودية 🇸🇦</option>
                    <option>الإمارات 🇦🇪</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-1 font-bold italic">رقم التليفون</label>
                  <input type="tel" name="phone" onChange={handleChange} className="w-full p-3 border rounded-xl outline-none focus:border-green-500 bg-gray-50 text-right" placeholder="01xxxxxxxxx" />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-gray-700 mb-1 font-bold italic">كلمة المرور الخاصة بك</label>
                  <input type="password" name="password" onChange={handleChange} className="w-full p-3 border rounded-xl outline-none focus:border-green-500 bg-gray-50 text-right" placeholder="••••••••" required />
                </div>

                <button type="submit" className="md:col-span-2 bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 mt-2 transition-all shadow-lg">
                  إنشاء حساب والدخول 🚀
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* --- الموقع الرئيسي بعد الدخول --- */
          <>
            <nav className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
              <div className="flex items-center gap-4">
                <button onClick={() => setIsSidebarOpen(true)} className="text-3xl p-2 hover:bg-gray-100 rounded-lg">☰</button>
                <div className="font-black text-blue-900 text-xl">نواعية 🌍</div>
              </div>
              <div className="font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 shadow-sm">
                👋 بطلنا: {formData.username}
              </div>
            </nav>

            {/* القائمة الجانبية بالدروس التفصيلية */}
            {isSidebarOpen && (
              <div className="fixed inset-0 bg-black bg-opacity-50 z-60" onClick={() => setIsSidebarOpen(false)}>
                <div className="fixed right-0 top-0 h-full w-64 bg-white shadow-2xl z-70 p-6 text-right overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-between items-center mb-8 border-b pb-4">
                    <span className="font-bold text-blue-900">قائمة المحتوى</span>
                    <button onClick={() => setIsSidebarOpen(false)} className="text-2xl">✕</button>
                  </div>
                  
                  <nav className="flex flex-col gap-3">
                    <Link href="/" onClick={() => setIsSidebarOpen(false)} className="font-bold text-gray-700 hover:text-green-600">🏠 الرئيسية</Link>
                    
                    <div className="mt-4">
                      <p className="text-xs text-gray-400 font-bold mb-2 border-b pb-1">📖 الوحدة الأولى</p>
                      <Link href="/unit1/lesson1" onClick={() => setIsSidebarOpen(false)} className="block text-sm text-gray-600 hover:text-blue-600 py-2 pr-4 italic">← الدرس الأول</Link>
                      <Link href="/unit1/lesson2" onClick={() => setIsSidebarOpen(false)} className="block text-sm text-gray-600 hover:text-blue-600 py-2 pr-4 italic">← الدرس الثاني</Link>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs text-gray-400 font-bold mb-2 border-b pb-1">📗 الوحدة الثانية</p>
                      <Link href="/unit2/lesson1" onClick={() => setIsSidebarOpen(false)} className="block text-sm text-gray-600 hover:text-blue-600 py-2 pr-4 italic">← الدرس الأول</Link>
                      <Link href="/unit2/lesson2" onClick={() => setIsSidebarOpen(false)} className="block text-sm text-gray-600 hover:text-blue-600 py-2 pr-4 italic">← الدرس الثاني</Link>
                    </div>

                    <Link href="/exam" onClick={() => setIsSidebarOpen(false)} className="font-bold text-gray-700 hover:text-green-600 mt-6 pt-4 border-t">📝 الاختبارات</Link>
                    <Link href="/about" onClick={() => setIsSidebarOpen(false)} className="font-bold text-gray-700 hover:text-green-600">ℹ️ عن الموقع</Link>
                  </nav>
                </div>
              </div>
            )}

            {/* أزرار التنقل السفلي */}
            <div className="fixed bottom-6 left-6 right-6 flex justify-between z-50 pointer-events-none">
              <button onClick={() => router.back()} className="pointer-events-auto bg-white border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-full font-bold shadow-xl hover:bg-blue-50 transition-all active:scale-95">← السابق</button>
              <button onClick={() => window.history.forward()} className="pointer-events-auto bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-xl hover:bg-blue-700 transition-all active:scale-95">التالي →</button>
            </div>

            <main className="grow p-6 pb-24">
              {children}
            </main>
          </>
        )}
      </body>
    </html>
  );
}