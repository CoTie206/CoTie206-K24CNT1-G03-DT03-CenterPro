# Cơ sở dữ liệu CenterPro

CenterPro dùng Microsoft SQL Server với Entity Framework Core. Mô hình dữ liệu và migration nằm trong CenterPro.Data.

## Dữ liệu chính

- Giảng viên, phòng học, lớp học và lịch học.
- Đề xuất lịch giảng dạy và trạng thái xử lý.
- Tài khoản, vai trò và các bảng ASP.NET Core Identity.

## Cấu hình kết nối

Ứng dụng đọc connection string có tên CenterPro từ CenterPro.Web/appsettings.json hoặc biến môi trường ConnectionStrings__CenterPro. Cấu hình mặc định:

    Server=(localdb)\MSSQLLocalDB;Database=CenterProDb;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true

Với SQL Server khác, thay Server bằng tên instance phù hợp và cấp quyền kết nối cho tài khoản chạy ứng dụng.

## Khởi tạo và cập nhật schema

Khi ứng dụng khởi động, DatabaseBootstrapper gọi EF Core MigrateAsync để tạo/cập nhật schema và tạo các vai trò. Migration đầu tiên cũng thêm dữ liệu mẫu cho giảng viên, lớp, phòng, lịch và đề xuất. Database mới không cần chạy CSDL_CenterPro.sql thủ công.

CSDL_CenterPro.sql được giữ làm script tham khảo. Không chạy lại trên cơ sở dữ liệu đang có dữ liệu cần giữ.

## Migrations

Các migration nằm trong CenterPro.Data/Migrations. Khi thay đổi entity hoặc schema, tạo và rà soát migration mới trước khi cập nhật database dùng chung.
