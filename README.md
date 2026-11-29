# FASHION STORE

Website bán hàng thời trang – Đồ án môn Phát triển ứng dụng Web.

![Progress](https://img.shields.io/badge/Progress-25--30%25-orange)
![Node.js](https://img.shields.io/badge/Backend-Node.js-green)
![Database](https://img.shields.io/badge/Database-SQL%20Server-red)
![Status](https://img.shields.io/badge/Status-In%20Development-blue)

## 1. Giới thiệu dự án

Fashion Store là website thương mại điện tử bán quần áo và phụ kiện thời trang, được xây dựng nhằm phục vụ đồ án môn Phát triển ứng dụng Web tại Học viện Kỹ thuật Mật mã (KMA).

### Thông tin dự án

| Thông tin | Nội dung |
|---|---|
| Tên dự án | Fashion Store |
| Môn học | Phát triển ứng dụng Web |
| Hình thức | Cá nhân |
| Ngành học | Công nghệ thông tin |
| Thời gian bắt đầu | 03/11/2026 |
| Dự kiến hoàn thành | 31/12/2026 |
| Cập nhật gần nhất | 29/11/2026 |
| Tiến độ ước tính | 25–30% |

## 2. Công nghệ sử dụng

### Frontend

- HTML5
- CSS3
- JavaScript thuần
- Fetch API
- Responsive Design

### Backend

- Node.js
- Express.js
- REST API
- JSON
- ES Modules
- Kiến trúc Routes – Controllers – Models

### Database

- Microsoft SQL Server Express
- SQL Server Management Studio (SSMS)
- MSSQL Driver

### Công cụ phát triển

- Visual Studio Code
- Git và GitHub
- Thunder Client
- Postman
- Nodemon

### Công nghệ xác thực dự kiến

- bcrypt
- express-session
- Role-Based Access Control (RBAC)

## 3. Chức năng hệ thống

### Khách hàng (CUSTOMER)

- [x] Giao diện trang chủ.
- [x] Giao diện danh sách sản phẩm.
- [x] Giao diện chi tiết sản phẩm.
- [x] Tìm kiếm sản phẩm bằng dữ liệu mẫu.
- [x] Lọc và sắp xếp sản phẩm bằng dữ liệu mẫu.
- [x] Phân trang sản phẩm.
- [x] Lựa chọn kích thước và màu sắc ở chế độ demo.
- [x] Giỏ hàng demo bằng LocalStorage.
- [ ] Đăng ký tài khoản.
- [ ] Đăng nhập và đăng xuất.
- [ ] Quản lý thông tin cá nhân.
- [ ] Giỏ hàng kết nối Database.
- [ ] Đặt hàng COD.
- [ ] Xem lịch sử đơn hàng.

### Nhân viên (STAFF)

- [ ] Đăng nhập hệ thống.
- [ ] Xem danh sách đơn hàng.
- [ ] Xem chi tiết đơn hàng.
- [ ] Cập nhật trạng thái đơn hàng.
- [ ] Quản lý sản phẩm theo quyền được cấp.

### Quản trị viên (ADMIN)

- [x] Giao diện quản lý danh mục prototype.
- [x] Giao diện quản lý sản phẩm prototype.
- [x] Thêm, sửa, xóa danh mục ở chế độ demo.
- [x] Quản lý sản phẩm ở chế độ demo.
- [ ] Xác thực và phân quyền quản trị.
- [ ] Quản lý danh mục bằng API thật.
- [ ] Quản lý sản phẩm bằng API thật.
- [ ] Quản lý biến thể sản phẩm.
- [ ] Quản lý khách hàng.
- [ ] Quản lý nhân viên.
- [ ] Quản lý đơn hàng.
- [ ] Dashboard và thống kê doanh thu.

**Lưu ý:** Các chức năng được đánh dấu hoàn thành ở chế độ demo chưa đồng nghĩa với việc đã kết nối Backend và Database.

## 4. Cấu trúc thư mục

```text
fashion-store/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js
│   ├── test-db.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── frontend/
│   ├── admin/
│   ├── customer/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── css/
│   └── js/
│       ├── ad/
│       ├── cus/
│       └── common/
│
├── database/
│   ├── database.sql
│   ├── seed.sql
│   └── test.sql
│
├── docs/
│   ├── requirements.md
│   ├── database-design.md
│   ├── api-design.md
│   └── test-cases.md
│
├── .gitignore
└── README.md
```

### Giải thích

| Thư mục | Chức năng |
|---|---|
| backend/config | Cấu hình kết nối Database trong src/config |
| controllers | Xử lý request và response |
| models | Truy vấn cơ sở dữ liệu |
| routes | Định nghĩa các API |
| middlewares | Xác thực, phân quyền và xử lý trung gian |
| frontend/customer | Giao diện khách hàng |
| frontend/admin | Giao diện quản trị |
| frontend/assets | Hình ảnh và biểu tượng |
| frontend/css | Các file định dạng giao diện |
| frontend/js | Logic xử lý Frontend |
| database | Script SQL |
| docs | Tài liệu thiết kế và kiểm thử |

Một số file trong cấu trúc trên mới được khởi tạo và chưa có mã nguồn.

## 5. Kiến trúc hệ thống

Kiến trúc mục tiêu của dự án:

```text
        CLIENT / BROWSER
                |
        HTML / CSS / JS
                |
            Fetch API
                |
            REST API
                |
          Express Server
                |
           Middlewares
                |
              Routes
                |
           Controllers
                |
              Models
                |
           MSSQL Driver
                |
            SQL Server
```

Hiện tại, Backend đã kết nối thành công SQL Server và triển khai API đọc danh mục. Frontend chủ yếu sử dụng dữ liệu mẫu.

## 6. Thiết kế cơ sở dữ liệu

Tên Database:

```text
FashionStoreDB
```

Hệ quản trị cơ sở dữ liệu: Microsoft SQL Server.

### Danh sách bảng

| STT | Tên bảng | Chức năng |
|---:|---|---|
| 1 | Users | Quản lý tài khoản và vai trò |
| 2 | Categories | Quản lý danh mục |
| 3 | Products | Quản lý sản phẩm |
| 4 | ProductVariants | Quản lý size, màu sắc và tồn kho |
| 5 | CartItems | Quản lý giỏ hàng |
| 6 | Orders | Quản lý đơn hàng |
| 7 | OrderItems | Quản lý chi tiết đơn hàng |

### Quan hệ giữa các bảng

```text
Categories      1 --- N Products
Products        1 --- N ProductVariants
Users           1 --- N CartItems
ProductVariants 1 --- N CartItems
Users           1 --- N Orders
Orders          1 --- N OrderItems
ProductVariants 1 --- N OrderItems
```

### Dữ liệu hiện tại trên máy phát triển

| Bảng | Số bản ghi |
|---|---:|
| Users | 0 |
| Categories | 6 |
| Products | 5 |
| ProductVariants | 12 |
| CartItems | 0 |
| Orders | 0 |
| OrderItems | 0 |

### Trạng thái đơn hàng

- PENDING: Chờ xác nhận.
- CONFIRMED: Đã xác nhận.
- SHIPPING: Đang giao hàng.
- DELIVERED: Đã giao hàng.
- CANCELLED: Đã hủy.

Phương thức thanh toán dự kiến: COD.

## 7. Hướng dẫn cài đặt từ A–Z

### Bước 1: Cài đặt môi trường

Cần cài đặt các phần mềm sau:

- Node.js phiên bản LTS tương thích với dự án.
- Git.
- Microsoft SQL Server Express.
- SQL Server Management Studio (SSMS).
- Visual Studio Code (khuyến nghị).

Kiểm tra Node.js, npm và Git:

```bash
node -v
npm -v
git --version
```

### Bước 2: Clone dự án

Mở Terminal hoặc PowerShell:

```bash
git clone https://github.com/Tung-f/fashion-store.git
cd fashion-store
```

Nếu repository ở chế độ Private, người dùng cần được cấp quyền truy cập trước khi clone.

### Bước 3: Cài đặt dependencies

```bash
cd backend
npm ci
```

Các thư viện chính của dự án:

| Thư viện | Công dụng |
|---|---|
| express | Xây dựng Web Server và REST API |
| mssql | Kết nối SQL Server |
| dotenv | Đọc biến môi trường |
| cors | Hỗ trợ Cross-Origin Resource Sharing |
| bcrypt | Băm mật khẩu |
| express-session | Quản lý phiên đăng nhập |
| nodemon | Tự khởi động lại Server khi sửa code |

### Bước 4: Cấu hình SQL Server

Mở SQL Server Configuration Manager.

Truy cập:

```text
SQL Server Network Configuration
    > Protocols for SQLEXPRESS
```

Thực hiện:

1. Bật TCP/IP.
2. Mở Properties của TCP/IP.
3. Chọn tab IP Addresses.
4. Tìm phần IPAll.
5. Xóa giá trị TCP Dynamic Ports.
6. Đặt TCP Port thành 1433.
7. Khởi động lại dịch vụ SQL Server (SQLEXPRESS).

Cấu hình tham khảo:

```text
Server: 127.0.0.1
Port: 1433
Instance: SQLEXPRESS
```

Nếu máy sử dụng instance hoặc port khác, cần điều chỉnh cấu hình tương ứng. Đảm bảo port được chọn không bị instance SQL Server khác sử dụng.

Kiểm tra kết nối bằng PowerShell:

```powershell
Test-NetConnection 127.0.0.1 -Port 1433
```

Kết quả mong muốn:

```text
TcpTestSucceeded : True
```

### Bước 5: Bật SQL Server Authentication

Mở SSMS và đăng nhập bằng Windows Authentication.

1. Nhấn chuột phải vào Server.
2. Chọn Properties.
3. Chọn Security.
4. Chọn SQL Server and Windows Authentication mode.
5. Lưu cấu hình.
6. Khởi động lại dịch vụ SQL Server.

### Bước 6: Tạo Database

Mở SSMS bằng tài khoản có quyền tạo Database.

Sau khi các script SQL trong repository được hoàn thiện, chạy lần lượt:

```text
database/database.sql
database/seed.sql
```

Kiểm tra Database FashionStoreDB và 7 bảng đã được tạo.

**Trạng thái hiện tại:** Database đã tồn tại trên máy phát triển, nhưng script tạo bảng và dữ liệu mẫu chưa được lưu đầy đủ vào repository. Bước này sẽ được cập nhật trước khi hoàn tất bàn giao dự án.

Không chạy lại script tạo Database trên cơ sở dữ liệu đang sử dụng nếu chưa kiểm tra nội dung script.

### Bước 7: Tạo tài khoản kết nối Database

Trong SSMS, sử dụng tài khoản quản trị để tạo SQL Login riêng cho ứng dụng.

Ví dụ:

```sql
USE master;
GO

CREATE LOGIN fashion_app
WITH PASSWORD = 'REPLACE_WITH_STRONG_PASSWORD';
GO

USE FashionStoreDB;
GO

CREATE USER fashion_app
FOR LOGIN fashion_app;
GO

ALTER ROLE db_datareader
ADD MEMBER fashion_app;
GO

ALTER ROLE db_datawriter
ADD MEMBER fashion_app;
GO
```

Thay mật khẩu mẫu bằng mật khẩu riêng đủ mạnh trước khi thực thi.

Nếu Login hoặc User đã tồn tại, không chạy lại câu lệnh CREATE tương ứng.

Không cấp quyền sysadmin cho tài khoản ứng dụng.

### Bước 8: Cấu hình biến môi trường

Trong thư mục backend, tạo file `.env` từ `.env.example`.

PowerShell:

```powershell
Copy-Item .env.example .env
```

Điền thông tin kết nối SQL Server của máy đang sử dụng.

Các thông tin cần cấu hình gồm:

| Thông tin | Giá trị tham khảo |
|---|---|
| Database Server | 127.0.0.1 |
| Database Port | 1433 |
| Database Name | FashionStoreDB |
| Database User | fashion_app |
| Database Password | Mật khẩu tự thiết lập |
| Backend Port | 3000 |

Sử dụng đúng tên biến được định nghĩa trong `.env.example` và `src/config/database.js`.

Không commit file `.env` lên GitHub.

### Bước 9: Kiểm tra kết nối Database

Đứng tại thư mục backend:

```bash
node test-db.js
```

Nếu cấu hình đúng, chương trình sẽ kết nối SQL Server và hiển thị dữ liệu sản phẩm trong Terminal.

### Bước 10: Khởi động Backend

```bash
npm run dev
```

Nếu chưa có script dev, có thể chạy:

```bash
node server.js
```

Backend mặc định hoạt động tại:

```text
http://localhost:3000
```

Kiểm tra Health Check:

```text
http://localhost:3000/api/health
```

Kiểm tra API danh mục:

```text
http://localhost:3000/api/categories
```

### Bước 11: Khởi động Frontend

Hiện tại, Frontend chưa được phục vụ trực tiếp bởi Express.

Cách 1: Sử dụng Live Server trong VS Code.

Mở file:

```text
frontend/customer/index.html
```

Nhấn chuột phải và chọn Open with Live Server.

Cách 2: Sử dụng Python nếu máy đã cài đặt Python.

Đứng tại thư mục gốc dự án:

```bash
cd frontend
python -m http.server 5500
```

Truy cập:

```text
http://localhost:5500/customer/index.html
```

Khi chạy Frontend riêng trên port 5500, API danh mục có thể báo HTTP 404 do Backend đang chạy trên port 3000.

Frontend sẽ hiển thị thông báo lỗi và sử dụng dữ liệu mẫu.

Đây là giới hạn tích hợp đã biết của phiên bản hiện tại.

## 8. Danh sách API

### API đã triển khai

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | / | Kiểm tra Web Server |
| GET | /api/health | Kiểm tra trạng thái Server |
| GET | /api/categories | Lấy danh sách danh mục |
| GET | /api/categories/:id | Lấy danh mục theo ID |

### API đang chờ triển khai

| Method | Endpoint | Chức năng |
|---|---|---|
| POST | /api/categories | Thêm danh mục |
| PUT | /api/categories/:id | Cập nhật danh mục |
| DELETE | /api/categories/:id | Xóa danh mục |
| GET | /api/products | Lấy danh sách sản phẩm |
| GET | /api/products/:id | Chi tiết sản phẩm |
| POST | /api/products | Thêm sản phẩm |
| PUT | /api/products/:id | Cập nhật sản phẩm |
| DELETE | /api/products/:id | Xóa hoặc ngừng kinh doanh sản phẩm |

Các nhóm API dự kiến tiếp theo:

- /api/variants
- /api/auth
- /api/users
- /api/cart
- /api/orders
- /api/dashboard

Thiết kế các API chưa triển khai có thể được điều chỉnh trong quá trình phát triển.

## 9. Giao diện hiện tại

Frontend được thiết kế theo phong cách tối giản, sử dụng hình ảnh chụp sản phẩm thời trang thực tế.

Các giao diện chính:

- Trang chủ.
- Danh sách sản phẩm.
- Chi tiết sản phẩm.
- Giỏ hàng demo.
- Quản lý danh mục.
- Quản lý sản phẩm.

Frontend hiện sử dụng Mock Data cho phần lớn chức năng.

Giao diện đã được duyệt về phong cách thiết kế trên Desktop. Việc kiểm thử đầy đủ trên trình duyệt và thiết bị di động vẫn đang tiếp tục.

## 10. Tiến trình phát triển dự án

### Giai đoạn 1: Khởi tạo dự án

- [x] Lựa chọn đề tài Fashion Store.
- [x] Lựa chọn công nghệ.
- [x] Khởi tạo cấu trúc thư mục.
- [x] Cài đặt Node.js và Express.js.
- [x] Cài đặt dependencies.
- [x] Khởi tạo Git Repository.
- [x] Thiết lập GitHub.

### Giai đoạn 2: Xây dựng Database

- [x] Cài đặt SQL Server Express.
- [x] Cài đặt SSMS.
- [x] Cấu hình TCP/IP.
- [x] Cấu hình port 1433.
- [x] Tạo SQL Login cho ứng dụng.
- [x] Thiết kế 7 bảng.
- [x] Tạo khóa chính và khóa ngoại.
- [x] Tạo các ràng buộc dữ liệu.
- [x] Thêm dữ liệu mẫu.
- [x] Kết nối Node.js với SQL Server.
- [x] Kiểm thử kết nối Database.
- [ ] Lưu đầy đủ script SQL vào Repository.

### Giai đoạn 3: Xây dựng Backend

- [x] Khởi tạo Express Server.
- [x] Xây dựng cấu trúc Routes – Controllers – Models.
- [x] Xây dựng Health Check.
- [x] Xây dựng API GET danh mục.
- [x] Xây dựng API GET danh mục theo ID.
- [x] Kiểm thử API đọc danh mục.
- [ ] Xây dựng API POST danh mục.
- [ ] Xây dựng API PUT danh mục.
- [ ] Xây dựng API DELETE danh mục.
- [ ] Xây dựng API sản phẩm.
- [ ] Xây dựng API biến thể.
- [ ] Xây dựng Authentication.
- [ ] Xây dựng RBAC.
- [ ] Xây dựng API giỏ hàng.
- [ ] Xây dựng API đơn hàng.

### Giai đoạn 4: Xây dựng Frontend

- [x] Thiết kế giao diện tối giản.
- [x] Xây dựng giao diện khách hàng prototype.
- [x] Xây dựng giao diện quản trị prototype.
- [x] Bổ sung hình ảnh sản phẩm.
- [x] Xây dựng Mock Data.
- [x] Xây dựng chức năng tìm kiếm và lọc demo.
- [x] Xây dựng giỏ hàng demo.
- [x] Kiểm tra cú pháp JavaScript.
- [x] Đồng bộ Products.IsActive với Database.
- [x] Chuẩn hóa thông báo Mock/API.
- [x] Duyệt giao diện Desktop.
- [ ] Kiểm thử trình duyệt đầy đủ.
- [ ] Kiểm thử responsive.
- [ ] Cấu hình express.static.
- [ ] Tích hợp dữ liệu danh mục thật.
- [ ] Tích hợp dữ liệu sản phẩm thật.

### Giai đoạn 5: Hoàn thiện hệ thống

- [ ] Hoàn thiện luồng mua hàng.
- [ ] Hoàn thiện quản lý đơn hàng.
- [ ] Hoàn thiện quản trị hệ thống.
- [ ] Kiểm thử bảo mật.
- [ ] Kiểm thử toàn bộ chức năng.
- [ ] Hoàn thiện tài liệu.
- [ ] Chuẩn bị báo cáo.
- [ ] Chuẩn bị bảo vệ đồ án.

## 11. Tiến độ tổng thể

Cập nhật ngày 29/11/2026.

| Phân hệ | Tiến độ ước tính |
|---|---:|
| Môi trường phát triển | 100% |
| Cấu trúc dự án | 100% |
| Thiết kế Database | 100% |
| Kết nối Database | 100% |
| CRUD danh mục | 40% |
| Giao diện khách hàng | 70% |
| Giao diện quản trị | 45% |
| Tích hợp Frontend – Backend | 10% |
| API sản phẩm | 0% |
| Authentication | 0% |
| RBAC | 0% |
| Giỏ hàng | 20% |
| Đặt hàng COD | 0% |
| Kiểm thử tổng thể | 15% |

**Tiến độ toàn dự án: khoảng 25–30%.**

Các tỷ lệ trên là ước lượng theo phạm vi đồ án, không phải kết quả đo tự động.

## 12. Kết quả kiểm thử hiện tại

| Nội dung | Kết quả |
|---|---|
| Kết nối SQL Server | PASS |
| Khởi động Express Server | PASS |
| API Health Check | PASS |
| API đọc danh mục | PASS |
| Kiểm tra cú pháp JavaScript | 12/12 PASS |
| Kiểm tra đường dẫn tài nguyên | 10/10 PASS |
| Tìm kiếm sản phẩm demo | PASS |
| Lọc sản phẩm demo | PASS |
| Sắp xếp sản phẩm demo | PASS |
| Phân trang demo | PASS |
| Giỏ hàng demo | PASS |
| Đồng bộ IsActive | PASS |
| Kiểm thử responsive đầy đủ | NOT TESTED |
| Authentication | NOT IMPLEMENTED |
| RBAC | NOT IMPLEMENTED |
| Đặt hàng COD | NOT IMPLEMENTED |

Các kết quả kiểm thử Frontend tự động được ghi nhận từ báo cáo kiểm thử của Antigravity. Kiểm thử trực tiếp trên trình duyệt chưa hoàn tất.

## 13. Các giới hạn hiện tại

- Frontend chủ yếu sử dụng dữ liệu mẫu.
- Chưa cấu hình Express phục vụ Frontend.
- Chưa triển khai API sản phẩm và biến thể.
- Chưa triển khai xác thực và phân quyền.
- Trang quản trị chỉ phục vụ mục đích trình diễn prototype.
- Giỏ hàng chưa lưu vào SQL Server.
- ImageURL của sản phẩm trong Database chưa được cập nhật.
- Script SQL chưa được hoàn thiện trong Repository.
- Chưa kiểm thử đầy đủ trên thiết bị di động.

Phiên bản hiện tại chỉ dành cho phát triển và trình diễn cục bộ, chưa phù hợp triển khai Production.

## 14. Kế hoạch phát triển tiếp theo

| Thời gian | Công việc |
|---|---|
| 30/11 – 01/12 | Kiểm thử Frontend, củng cố Node.js, tích hợp Express |
| 02/12 – 06/12 | Hoàn thành API danh mục, sản phẩm và biến thể |
| 07/12 – 11/12 | Authentication và RBAC |
| 12/12 – 17/12 | Giỏ hàng và đặt hàng COD |
| 18/12 – 22/12 | Hoàn thiện quản trị hệ thống |
| 23/12 – 26/12 | Kiểm thử và sửa lỗi |
| 27/12 – 31/12 | Báo cáo, demo và chuẩn bị bảo vệ |

### Công việc ưu tiên tiếp theo

1. Kiểm thử giao diện trên trình duyệt.
2. Cấu hình express.static.
3. Kết nối danh mục từ SQL Server với Frontend.
4. Lưu script Database vào Repository.
5. Hoàn thành CRUD danh mục.
6. Xây dựng API sản phẩm.
7. Hiển thị sản phẩm thật trên giao diện.

## 15. Một số lỗi thường gặp

### Không kết nối được SQL Server

Kiểm tra:

- Dịch vụ SQL Server đã khởi động chưa.
- TCP/IP đã được bật chưa.
- Port kết nối có chính xác không.
- Username và Password trong .env.
- Tài khoản ứng dụng có quyền truy cập FashionStoreDB không.

### Lỗi Cannot find module

Chạy lại trong thư mục backend:

```bash
npm ci
```

### Lỗi EADDRINUSE

Port Backend đang được sử dụng bởi một tiến trình khác.

Dừng tiến trình đó hoặc thay đổi port Backend và cập nhật cấu hình liên quan.

### Lỗi HTTP 404 khi gọi /api/categories

Frontend và Backend đang chạy trên hai port khác nhau, trong khi Frontend sử dụng đường dẫn API tương đối.

Giải pháp dự kiến: sử dụng express.static để phục vụ Frontend và Backend trên cùng port 3000.

## 16. Quy định bảo mật

Không đưa các thông tin sau lên GitHub:

- File .env.
- Mật khẩu SQL Server.
- Session Secret.
- Access Token.
- Thông tin tài khoản cá nhân.
- Thư mục node_modules.

Sử dụng .env.example để chia sẻ cấu hình mẫu.

## 17. Trạng thái dự án

**IN DEVELOPMENT – ĐANG PHÁT TRIỂN**

Dự án được thực hiện phục vụ mục đích học tập, nghiên cứu và thực hành phát triển ứng dụng Web.

Các chức năng sẽ tiếp tục được cập nhật cho đến khi hoàn thành đồ án.

---

**FASHION STORE – WEB DEVELOPMENT PROJECT 2026**