# Báo cáo tuần 6–7 – Vũ Hoàng Anh

**Đề tài:** DT03 – Hệ thống quản lý trung tâm đào tạo CNTT (CenterPro)  
**Lớp:** K24CNT1

## Tuần 6 – Tích hợp ReactJS với dữ liệu các phân hệ

- Kết nối giao diện React với API danh sách lớp học và lịch giảng dạy hiện có.
- Kết hợp dữ liệu lớp, giảng viên, phòng và thời gian học trong một bảng lịch.
- Bổ sung tìm kiếm theo lớp/giảng viên/phòng, lọc theo lớp và khoảng ngày.
- Bổ sung thống kê theo kết quả lọc, trạng thái tải/lỗi và nút tải lại dữ liệu.
- Cập nhật giao diện responsive cho trang Lịch React.

## Tuần 7 – Hoàn thiện và bàn giao

- Đồng bộ README dự án và hướng dẫn database với cấu hình thực tế của ứng dụng.
- Ghi rõ cách chạy, tài khoản demo, API được tích hợp, yêu cầu .NET/SQL Server và cách build React.
- Thêm script run-demo.cmd để chạy bản publish Windows với tài khoản demo.
- Chuẩn bị cấu trúc để tạo gói publish và ZIP chạy thử tại artifacts/CenterPro-Demo.

## Tạo và chạy gói thử

Từ thư mục gốc dự án, publish ứng dụng, sao chép script/tài liệu theo hướng dẫn README rồi nén thư mục CenterPro-Demo thành CenterPro-Demo.zip. Máy chạy cần .NET 10 ASP.NET Core Runtime và SQL Server LocalDB hoặc SQL Server đã cấu hình.

Gói publish là framework-dependent. Tài khoản demo chỉ dành cho học tập.
