export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-gray-900 dark:text-white">
          🚗 Car Showroom
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">
            Trang Chủ
          </a>
          <a href="#cars" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">
            Xe Nổi Bật
          </a>
          <a href="#services" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">
            Dịch Vụ
          </a>
          <a href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">
            Liên Hệ
          </a>
        </div>
        <button className="px-6 py-2 bg-gray-900 dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition">
          Đăng Nhập
        </button>
      </nav>
    </header>
  );
}

