# CenterPro – Hệ thống quản lý trung tâm đào tạo CNTT

CenterPro hỗ trợ quản lý giảng viên, phòng học, lớp học và lịch giảng dạy; giảng viên gửi đề xuất lịch, nhân viên xử lý đề xuất và hệ thống kiểm tra xung đột lịch/phòng.

## Công nghệ

- Backend: ASP.NET Core MVC trên .NET 10, C# và Entity Framework Core.
- Giao diện: Razor, Bootstrap 5, jQuery và React 19 (Vite) cho trang lịch React.
- Cơ sở dữ liệu: Microsoft SQL Server; xác thực và phân quyền bằng ASP.NET Core Identity.

## Yêu cầu

- Windows với .NET 10 SDK để chạy từ mã nguồn, hoặc .NET 10 ASP.NET Core Runtime để chạy gói publish.
- Microsoft SQL Server. Mặc định dự án dùng SQL Server LocalDB tại (localdb)\MSSQLLocalDB.
- Node.js/npm chỉ cần khi sửa và build giao diện React.

## Chạy từ mã nguồn

1. Clone repository:

   git clone https://github.com/CoTie206/CoTie206-K24CNT1-G03-DT03-CenterPro.git

2. Đảm bảo SQL Server đang chạy. Nếu cần, đặt biến môi trường ConnectionStrings__CenterPro để thay connection string trong appsettings.json.
3. Mở terminal tại thư mục dự án và chạy:

   dotnet restore CenterPro.sln
   dotnet run --project CenterPro.Web

4. Mở http://127.0.0.1:5080. Khi khởi động, ứng dụng tự áp dụng EF Core migrations và tạo vai trò cùng dữ liệu mẫu. Không cần chạy script SQL thủ công trên database mới.

## Tài khoản demo

| Vai trò | Email | Mật khẩu |
|---|---|---|
| Administrator | admin@centerpro.local | CenterPro@2026 |
| Lecturer – Hoàng Công Tiến | lecturer1@centerpro.local | Lecturer@12345 |
| Lecturer – Vũ Hoàng Anh | hoanganh@centerpro.local | Lecturer@12345 |
| Lecturer – Nghiêm Văn Trọng | trong@centerpro.local | Lecturer@12345 |
| Training Staff | staff@centerpro.local | Staff@12345 |

Tài khoản khởi tạo khi chạy bằng launch profile Development. Mật khẩu demo chỉ dùng trong môi trường học tập.

## React và dữ liệu API

Trang Lịch React lấy dữ liệu lớp học từ /api/lophoc và lịch giảng dạy từ /api/lichhoc. Hai API yêu cầu đăng nhập vai trò TrainingStaff hoặc Administrator. React kết hợp dữ liệu để lọc theo lớp, ngày, từ khóa và hiển thị thống kê.

Để build lại bundle trên Windows PowerShell:

   cd CenterPro.Web/ClientApp
   npm.cmd ci
   npm.cmd run build

Bundle production được tạo trong CenterPro.Web/wwwroot/react.

## Tạo gói chạy thử Windows

Trong thư mục gốc dự án, chạy:

   dotnet publish CenterPro.Web/CenterPro.Web.csproj -c Release -o artifacts/CenterPro-Demo
   Copy-Item run-demo.cmd artifacts/CenterPro-Demo/run-demo.cmd
   Copy-Item README.md artifacts/CenterPro-Demo/README.md
   Copy-Item docs/BAO_CAO_TUAN_7_HOANG_ANH.md artifacts/CenterPro-Demo/BAO_CAO_TUAN_7_HOANG_ANH.md
   Compress-Archive -Path artifacts/CenterPro-Demo -DestinationPath artifacts/CenterPro-Demo.zip -Force

Cài .NET 10 ASP.NET Core Runtime và SQL Server LocalDB trên máy chạy thử, giải nén ZIP rồi chạy run-demo.cmd. Ứng dụng tạo/cập nhật schema bằng migrations khi khởi động.

## Vai trò

| Vai trò | Chức năng chính |
|---|---|
| Administrator | Quản lý hệ thống và tài khoản |
| TrainingStaff | Quản lý lớp, giảng viên, phòng và xử lý đề xuất lịch |
| Lecturer | Xem thông tin liên quan và gửi đề xuất lịch |

## Cấu trúc dự án

- CenterPro.Web: ứng dụng ASP.NET Core MVC và API.
- CenterPro.Web/ClientApp: mã nguồn React/Vite.
- database/CenterPro.Data: domain, DbContext và EF Core migrations.
- database/CSDL_CenterPro.sql: script SQL tham khảo.
- docs: báo cáo bàn giao.
- artifacts/CenterPro-Demo: gói publish tạo theo hướng dẫn.

## Nhóm thực hiện

Đề tài DT03 – Hệ thống quản lý trung tâm đào tạo CNTT (CenterPro), lớp K24CNT1, Trường Đại học Nguyễn Trãi.

- Hoàng Công Tiến
- Phạm Văn Thái
- Nghiêm Văn Trọng
- Vũ Hoàng Anh
