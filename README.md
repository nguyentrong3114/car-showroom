## Tổng quan dự án

**Car Showroom** là hệ thống web trưng bày và quản lý showroom ô tô, gồm 2 phần:

- **Website khách hàng**: giới thiệu thương hiệu, danh sách xe, chi tiết xe, đặt lịch xem xe, đặt lịch lái thử, đặt dịch vụ, quản lý đơn hàng cá nhân.
- **Trang quản trị (Admin)**: quản lý toàn bộ dữ liệu (xe, thương hiệu, đại lý, tin tức, khuyến mãi, phụ kiện, người dùng, đơn hàng, lịch lái thử, booking dịch vụ…).

Ứng dụng dùng **Next.js App Router**, MongoDB/Mongoose, NextAuth, Cloudinary, React Query, i18n (Vi/En) và Tailwind + shadcn/ui.

---

## Công nghệ chính

- **Frontend**
  - Next.js 16 (App Router), React 19, TypeScript.
  - Tailwind CSS 4, shadcn/ui, Radix UI cho layout và component.
  - i18next + react-i18next cho đa ngôn ngữ.
  - Global toast UI (thông báo) và smooth scroll (Lenis).

- **Backend**
  - API Routes của Next.js dưới `src/app/api/**`.
  - MongoDB + Mongoose models (`src/model/**`) cho:
    - `Car`, `Brand`, `Dealer`, `News`, `Promotion`, `Accessory`, `ServiceBooking`, `TestDrive`, `User`, `Contact`, `Order`…
  - Một số helper dùng driver MongoDB native (`src/lib/collections.ts`) cho entity cũ (users, orders, contacts…).

- **Authentication**
  - NextAuth (`auth.ts`, `auth.edge.ts`) với:
    - Đăng nhập tài khoản (Credentials).
    - Hỗ trợ OAuth (Google, Facebook – cấu hình qua `.env`).
  - Phân quyền `CUSTOMER`, `ADMIN`, `STAFF`.
  - Middleware bảo vệ route admin và API bằng `requireRole` (`src/lib/auth-guard.ts`) và `src/middleware.ts`.

- **Media & Cloudinary**
  - Cấu hình qua `.env` / `.env.local`:
    - `CLOUDINARY_URL`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_API_KEY`.
  - Upload ảnh và video bằng **next-cloudinary**:
    - `ImageUpload` (admin upload ảnh xe, phụ kiện…).
    - `VideoUpload` (upload video demo intro cho xe).

---

## Cấu trúc thư mục chính

- **`src/app`**
  - **Public pages**
    - `/` – Trang chủ, hero + **Bộ sưu tập nổi bật**, xe nổi bật (API `/api/public/cars/featured`), tin tức, khuyến mãi, đại lý, dịch vụ.
    - `/cars` – Danh sách xe (lọc theo hãng, loại, tìm kiếm) dùng `/api/public/cars`.
    - `/cars/[slug]` – Chi tiết xe:
      - Lấy dữ liệu từ `/api/public/cars/[slug]`.
      - Gallery ảnh + video intro (nếu có `introVideoUrl`).
      - Đặt lịch xem xe (`POST /api/bookings`).
      - Đặt xe giữ chỗ (`POST /api/orders`).
    - `/used-cars` – Xe qua sử dụng (filter `condition=Used` qua `/api/cars`).
    - `/test-drive` – Form đặt lịch lái thử (`POST /api/test-drive`).
    - `/services` + `/services/*` – Trang dịch vụ (bảo dưỡng, sửa chữa, booking dịch vụ).
    - `/accessories`, `/accessories/parts`, `/accessories/exterior`, `/accessories/interior`, `/accessories/packages` – Phụ tùng & phụ kiện (hiện dùng dữ liệu demo tĩnh, đã có model + API để gắn thật).
    - `/promotions` – Khuyến mãi public từ `/api/public/promotions`.
    - `/news`, `/news/[slug]` – Tin tức, chi tiết tin từ `/api/news` + `/api/public/news/[slug]`.
    - `/dealers` – Danh sách đại lý từ `/api/public/dealers` + xem bản đồ bằng `mapsUrl` (iframe Google Maps) hiển thị trực tiếp trong card.
    - `/about` – Giới thiệu, đội ngũ, timeline (nội dung tĩnh + i18n).
    - `/login`, `/register` – Đăng nhập/đăng ký (NextAuth + API `/api/auth/register`), UI đã chỉnh nền trắng, border rõ, có toast thông báo.
    - `/orders` – “Đơn của tôi”: khách xem / hủy đơn đặt xe (`GET/PATCH /api/orders`).

  - **Admin pages (`/admin`)**
    - `admin/layout.tsx` – Layout admin, check session + role (`ADMIN`/`STAFF`), nếu:
      - Chưa đăng nhập → redirect `/login`.
      - Sai role → redirect `/`.
    - `/admin` – Dashboard:
      - Thống kê tổng số xe, người dùng, đơn hàng, doanh thu tháng (dùng `/api/cars`, `/api/admin/users`, `/api/admin/orders`).
      - Bảng đơn hàng gần đây.
      - Lịch lái thử sắp tới (`/api/test-drive`).
      - Biểu đồ doanh thu 6 tháng + đơn theo trạng thái (Recharts, API `/api/admin/stats`).
    - `/admin/cars` – Danh sách xe (CRUD qua `/api/admin/cars`).
    - `/admin/cars/new` – Tạo xe:
      - Form đầy đủ trường (name, slug tuỳ chọn, brand, model, type, price, condition, fuel, seats, engine, horsepower, stock, status…).
      - Upload **ảnh xe** (Cloudinary).
      - Upload **video demo** (Cloudinary) → lưu `introVideoUrl`.
      - Nếu không nhập slug → backend tự sinh slug từ `name`.
    - `/admin/cars/[id]` – Sửa xe (cùng schema như new).
    - `/admin/brands` + `/admin/brands/new` + `/admin/brands/[id]` – Quản lý thương hiệu (API `api/brands`, `api/admin/brands/[id]`).
    - `/admin/dealers` + `/admin/dealers/new` + `/admin/dealers/[id]` – Quản lý đại lý:
      - Lưu `mapsUrl` (iframe hoặc link Google Maps) để hiển thị bản đồ trên `/dealers`.
    - `/admin/news`, `/admin/news/new`, `/admin/news/[id]` – Quản lý tin tức.
    - `/admin/promotions`, `/admin/promotions/new`, `/admin/promotions/[id]` – Quản lý khuyến mãi (public API `/api/public/promotions` chỉ trả bản đang active).
    - `/admin/accessories` + `/admin/accessories/new` + `/admin/accessories/[id]` – Quản lý phụ kiện (model `Accessory`, API `/api/admin/accessories`).
    - `/admin/users` – Danh sách user.
    - `/admin/orders` – Quản lý đơn đặt xe, cập nhật trạng thái (PENDING → CONFIRMED/COMPLETED/CANCELLED) qua `/api/admin/orders/[id]`.
    - `/admin/test-drives` – Danh sách lịch lái thử (API `/api/test-drive` có requireRole).
    - `/admin/service-bookings` – Danh sách booking dịch vụ (`/api/service-booking`).
    - `/admin/contacts` – Quản lý liên hệ từ footer (API `/api/admin/contacts`).

- **`src/components`**
  - Header, Footer, CarCard, CarShowcase, BookingModal, DealersSection, NewsSection, VideoSection…
  - Các section About (`components/about/*`).
  - `ui/*`: button, input, card, navigation-menu, sheet, separator, toast…

- **`src/model`**
  - `product.ts` – Mongoose `Car`:
    - Tự sinh `slug` từ `name` nếu không truyền.
    - Field `introVideoUrl`, `isFeatured`, `views`, `soldCount`.
  - `dealer.model.ts`, `accessory.model.ts`, `news.model.ts`, `promotion.model.ts`, `user.model.ts`, `serviceBooking.model.ts`, `testDrive.model.ts`, v.v.

- **`src/app/api`**
  - **Auth**: `/api/auth/[...nextauth]`, `/api/auth/register`.
  - **Cars**:
    - `/api/cars`, `/api/cars/[slug]` (admin / nội bộ).
    - `/api/public/cars`, `/api/public/cars/[slug]`, `/api/public/cars/featured`.
    - `/api/admin/cars`, `/api/admin/cars/[id]`.
  - **Orders**: `/api/orders`, `/api/orders/[id]`, `/api/admin/orders`, `/api/admin/orders/[id]`.
  - **Dealers**: `/api/admin/dealers`, `/api/admin/dealers/[id]`, `/api/public/dealers`.
  - **News, Promotions, Accessories, Categories, Users, Contacts, Bookings, Test-drive, Service-booking**: các route tương ứng dưới `api/admin/**`, `api/public/**`.

- **Khác**
  - `src/lib/**`: kết nối DB, auth-guard, response helper, models TS, utils.
  - `src/providers/**`: AuthProvider, QueryProvider, I18nProvider, LenisProvider.
  - `src/i18n/**`: cấu hình i18next + file dịch `en.json`, `vi.json`.

---

## Cách chạy dự án

```bash
npm install

# Chạy dev
npm run dev
```

Yêu cầu cấu hình `.env` / `.env.local` tối thiểu:

```env
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB_NAME=car-showroom

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production-min-32-chars

# Cloudinary
CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=<cloud_name>
NEXT_PUBLIC_CLOUDINARY_API_KEY=<api_key>
```

Sau khi chạy, mở `http://localhost:3000` (khách hàng) và `http://localhost:3000/admin` (admin – cần tài khoản có role ADMIN/STAFF).*** End Patch***}"/>
