import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/branches');
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center rounded-xl py-24 px-8 text-center text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1614026480434-9172288546b3?q=80&w=2070&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-black opacity-50 rounded-xl"></div>
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">أفضل تجربة لتأجير السيارات</h1>
          <p className="text-base sm:text-lg md:text-xl mb-8">أسطول متنوع، أسعار تنافسية، وخدمة عملاء استثنائية.</p>
          <Button onClick={() => navigate('/branches')} size="lg">
             اكتشف فروعنا وابدأ الحجز
          </Button>
        </div>
      </section>

      {/* How it works Section */}
      <section className="text-center pt-8">
        <h2 className="text-3xl font-bold mb-2">رحلتك تبدأ بثلاث خطوات بسيطة</h2>
        <p className="text-gray-500 mb-12">نظام حجز سهل وسريع مصمم لراحتك.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="flex flex-col items-center">
            <div className="bg-orange-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4">1</div>
            <h3 className="text-xl font-bold mb-2">اختر الفرع</h3>
            <p className="text-gray-600">حدد المدينة والفرع الأقرب لاستلام سيارتك.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-orange-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4">2</div>
            <h3 className="text-xl font-bold mb-2">اختر السيارة</h3>
            <p className="text-gray-600">تصفح أسطولنا المتنوع واختر ما يناسب احتياجك.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-orange-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4">3</div>
            <h3 className="text-xl font-bold mb-2">أكمل الحجز</h3>
            <p className="text-gray-600">أدخل بياناتك وأكمل حجزك في دقائق معدودة.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="text-center pt-8 bg-gray-100 py-16 rounded-lg">
        <h2 className="text-3xl font-bold mb-2">لماذا تختار مسارات؟</h2>
        <p className="text-gray-500 mb-8">نحن نقدم أكثر من مجرد سيارة.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-2">أسطول حديث</h3>
            <p>سيارات موديل السنة مجهزة بأحدث التقنيات لراحتك وأمانك.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-2">أسعار لا تقبل المنافسة</h3>
            <p>نقدم أفضل الأسعار والعروض المستمرة على جميع فئات السيارات.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-2">دعم على مدار الساعة</h3>
            <p>فريقنا جاهز لمساعدتك في أي وقت وأي مكان خلال فترة الإيجار.</p>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="text-center pt-8">
        <h2 className="text-2xl font-bold text-gray-700 mb-6">شركاء النجاح ومنصات موثوقة</h2>
        <div className="flex justify-center items-center gap-x-12 gap-y-4 flex-wrap grayscale opacity-60">
            <p className="text-2xl font-bold">Google</p>
            <p className="text-2xl font-bold">Booking.com</p>
            <p className="text-2xl font-bold">Rentalcars.com</p>
            <p className="text-2xl font-bold">Wego</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;