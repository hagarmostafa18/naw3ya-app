"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  
  // حفظ بيانات الطالب في State واحدة منظمة
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    country: "مصر",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    // تأكدي إن البيانات مش فاضية
    if (formData.username && formData.email && formData.password) {
      alert(`أهلاً بك يا بطل من ${formData.country}! تم إنشاء حسابك بنجاح 🚀`);
      // بعد التسجيل نوديه لصفحة الدروس
      router.push('/unit1');
    } else {
      alert("من فضلك أكمل كل البيانات لتصبح بطلاً معنا!");
    }
  };

  return (
    <div className="max-w-xl mx-auto my-10 p-8 bg-white rounded-3xl shadow-2xl text-right" dir="rtl">
      <div className="text-center mb-10">
        <div className="text-6xl mb-4">🌟</div>
        <h1 className="text-3xl font-black text-blue-900">انضم لأبطال المناخ</h1>
        <p className="text-gray-500 mt-2">سجل بياناتك لتبدأ رحلتك التعليمية</p>
      </div>

      <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* اسم الطالب */}
        <div className="md:col-span-2 text-right">
          <label className="block text-gray-700 mb-2 font-bold">اسم الطالب بالكامل</label>
          <input 
            type="text" 
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full p-4 border-2 border-gray-100 rounded-2xl focus:border-green-500 outline-none transition-all"
            placeholder="مثال: هاجر مصطفى"
            required
          />
        </div>

        {/* البريد الإلكتروني */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 mb-2 font-bold">البريد الإلكتروني</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 border-2 border-gray-100 rounded-2xl focus:border-green-500 outline-none transition-all"
            placeholder="name@example.com"
            required
          />
        </div>

        {/* اختيار البلد */}
        <div>
          <label className="block text-gray-700 mb-2 font-bold">البلد</label>
          <select 
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="w-full p-4 border-2 border-gray-100 rounded-2xl focus:border-green-500 outline-none bg-white cursor-pointer"
          >
            <option value="مصر">مصر 🇪🇬</option>
            <option value="السعودية">السعودية 🇸🇦</option>
            <option value="الإمارات">الإمارات 🇦🇪</option>
            <option value="الكويت">الكويت 🇰🇼</option>
            <option value="المغرب">المغرب 🇲🇦</option>
          </select>
        </div>

        {/* رقم التليفون */}
        <div>
          <label className="block text-gray-700 mb-2 font-bold">رقم التليفون</label>
          <input 
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-4 border-2 border-gray-100 rounded-2xl focus:border-green-500 outline-none transition-all"
            placeholder="01xxxxxxxxx"
          />
        </div>

        {/* كلمة المرور */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 mb-2 font-bold">اختر كلمة مرور خاصة بك</label>
          <input 
            type="password" 
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-4 border-2 border-gray-100 rounded-2xl focus:border-green-500 outline-none transition-all"
            placeholder="••••••••"
            required
          />
        </div>

        {/* زر التسجيل */}
        <div className="md:col-span-2 pt-4">
          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-xl hover:bg-blue-700 transition-all shadow-lg active:scale-95"
          >
            إنشاء حسابي الآن 🚀
          </button>
        </div>
      </form>
    </div>
  );
}