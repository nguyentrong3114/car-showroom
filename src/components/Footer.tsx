export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">🚗 Car Showroom</h3>
            <p className="text-gray-400">
              Địa chỉ tin cậy cho những chiếc xe sang trọng và chất lượng
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Liên Kết</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Về Chúng Tôi</a></li>
              <li><a href="#" className="hover:text-white transition">Xe Nổi Bật</a></li>
              <li><a href="#" className="hover:text-white transition">Dịch Vụ</a></li>
              <li><a href="#" className="hover:text-white transition">Tin Tức</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Dịch Vụ</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Mua Xe</a></li>
              <li><a href="#" className="hover:text-white transition">Bán Xe</a></li>
              <li><a href="#" className="hover:text-white transition">Bảo Hành</a></li>
              <li><a href="#" className="hover:text-white transition">Bảo Dưỡng</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Liên Hệ</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📞 1900 1234</li>
              <li>✉️ info@carshowroom.com</li>
              <li>📍 123 Đường ABC, Quận XYZ, TP.HCM</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Car Showroom. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
}

