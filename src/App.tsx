import { useState } from 'react';
import { HERO_IMAGE, RegionFilter, SPECIALTIES, SpecialtyDish } from './data/specialties';
import { DishImage } from './components/DishImage';
import { DishModal } from './components/DishModal';

export default function App() {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [selectedDish, setSelectedDish] = useState<SpecialtyDish | null>(null);

  const filteredDishes = SPECIALTIES.filter((dish) =>
    regionFilter === 'all' ? true : dish.region === regionFilter
  );

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] font-sans flex flex-col">
      {/* Thanh điều hướng đơn giản: 3 vùng rõ ràng */}
      <header className="sticky top-0 z-40 bg-[#14532D] text-[#FBF9F5] border-b border-[#166534]">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#trang-chu"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('trang-chu');
            }}
            className="font-serif text-lg sm:text-xl font-semibold whitespace-nowrap shrink-0"
          >
            Đặc Sản Trà Vinh – Vĩnh Long
          </a>

          <nav aria-label="Menu chính" className="flex items-center gap-5 sm:gap-7 text-sm font-medium">
            <a
              href="#trang-chu"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('trang-chu');
              }}
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-2"
            >
              Trang chủ
            </a>
            <a
              href="#gioi-thieu"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('gioi-thieu');
              }}
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-2"
            >
              Giới thiệu
            </a>
            <a
              href="#hinh-anh-mon-an"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hinh-anh-mon-an');
              }}
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-2"
            >
              Hình ảnh món ăn
            </a>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('hinh-anh-mon-an')}
            className="hidden md:inline-flex items-center px-4 py-2 text-sm font-medium bg-[#FBF9F5] text-[#14532D] rounded-lg hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
          >
            Xem món ngon
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 space-y-16">
        {/* MỤC 1: TRANG CHỦ */}
        <section id="trang-chu" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          <div className="md:col-span-5 flex flex-col justify-center space-y-4">
            <p className="text-xs font-medium text-[#9A3412]">
              Miền Tây Sông Nước · Trà Vinh & Vĩnh Long
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 leading-tight [text-wrap:balance]">
              Hương vị đặc sản Trà Vinh - Vĩnh Long
            </h1>
            <p className="text-base text-stone-700 leading-relaxed">
              Chào mừng bạn đến với trang web giới thiệu những món ăn ngon, trái cây miệt vườn và
              đặc sản nổi tiếng của hai tỉnh Trà Vinh và Vĩnh Long bên dòng sông Cửu Long.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('hinh-anh-mon-an')}
                className="px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
              >
                Khám phá hình ảnh món ăn
              </button>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
              <DishImage
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                title="Ẩm thực Trà Vinh – Vĩnh Long"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* MỤC 2: GIỚI THIỆU */}
        <section
          id="gioi-thieu"
          className="bg-[#F3EFE6] border border-stone-200 rounded-2xl p-6 sm:p-10 space-y-6"
        >
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
              Giới thiệu chung
            </h2>
            <p className="text-stone-700 leading-relaxed mt-3 max-w-3xl">
              Nằm ở vùng hạ lưu sông Tiền và sông Hậu, Trà Vinh và Vĩnh Long được thiên nhiên ưu ái
              ban tặng nguồn phù sa trù phú. Hiện nay, các món đặc sản nơi đây không chỉ giữ trọn nét
              dân dã truyền thống mà còn trở thành niềm tự hào du lịch ẩm thực của miền Tây Nam Bộ.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="bg-[#FBF9F5] border border-stone-200 rounded-xl p-5 space-y-2">
              <h3 className="font-serif text-xl font-semibold text-[#14532D]">
                Đặc sản Trà Vinh
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                Mang đậm nét giao thoa văn hóa Kinh – Khmer – Hoa với hương vị đặc trưng từ mắm bò
                hóc, nước cốt dừa béo ngậy. Nổi bật nhất là bún nước lèo, dừa sáp Cầu Kè và bánh tét
                Trà Cuôn.
              </p>
            </div>

            <div className="bg-[#FBF9F5] border border-stone-200 rounded-xl p-5 space-y-2">
              <h3 className="font-serif text-xl font-semibold text-[#14532D]">
                Đặc sản Vĩnh Long
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                Là vùng đất miệt vườn cây trái bốn mùa giữa hai nhánh sông lớn, nổi tiếng với cá lóc
                nướng trui thơm mùi rơm mới, thanh trà Bình Minh vàng óng và chôm chôm cù lao An Bình.
              </p>
            </div>
          </div>
        </section>

        {/* MỤC 3: HÌNH ẢNH MÓN ĂN */}
        <section id="hinh-anh-mon-an" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                Hình ảnh món ăn đặc sản
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                Nhấp vào từng món để xem mô tả chi tiết và cách thưởng thức.
              </p>
            </div>

            <div
              role="group"
              aria-label="Lọc món ăn theo tỉnh"
              className="inline-flex items-center gap-1 p-1 bg-[#F1ECE3] border border-stone-200 rounded-lg self-start"
            >
              <button
                type="button"
                onClick={() => setRegionFilter('all')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  regionFilter === 'all'
                    ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Tất cả (5)
              </button>
              <button
                type="button"
                onClick={() => setRegionFilter('tra-vinh')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  regionFilter === 'tra-vinh'
                    ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Trà Vinh (3)
              </button>
              <button
                type="button"
                onClick={() => setRegionFilter('vinh-long')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  regionFilter === 'vinh-long'
                    ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Vĩnh Long (2)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDishes.map((dish) => (
              <article
                key={dish.id}
                className="bg-[#FBF9F5] border border-stone-200 rounded-xl overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => setSelectedDish(dish)}
                  className="text-left flex flex-col flex-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                >
                  <div className="aspect-[4/3] w-full bg-stone-100 overflow-hidden">
                    <DishImage
                      src={dish.imageUrl}
                      alt={dish.name}
                      title={dish.name}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2 flex-1">
                    <p className="text-xs text-stone-500">
                      <span className="font-medium text-[#14532D]">{dish.regionLabel}</span>
                      {' · '}
                      <span>{dish.category}</span>
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-stone-900">{dish.name}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{dish.shortDesc}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-[#F3EFE6]/70">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-600">
          <p>© 2026 — Đặc Sản Trà Vinh & Vĩnh Long</p>
          <div className="flex items-center gap-6">
            <a href="#trang-chu" className="hover:text-[#14532D]">
              Trang chủ
            </a>
            <a href="#gioi-thieu" className="hover:text-[#14532D]">
              Giới thiệu
            </a>
            <a href="#hinh-anh-mon-an" className="hover:text-[#14532D]">
              Hình ảnh món ăn
            </a>
          </div>
        </div>
      </footer>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
}
