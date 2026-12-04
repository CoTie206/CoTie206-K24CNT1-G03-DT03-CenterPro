# Kiểm thử CenterPro

Chạy các kiểm tra tự động không cần cài thêm gói:

```powershell
dotnet run --project tests/CenterPro.Checks/CenterPro.Checks.csproj
```

Bộ kiểm tra xác nhận quy tắc thời gian nửa mở (lịch chồng lấn bị nhận diện, lịch chạm biên được chấp nhận) và vai trò trên các màn hình lịch/đề xuất.

## Kiểm tra luồng trên giao diện

1. Đăng nhập bằng tài khoản Giảng viên: chỉ thấy lịch dạy gắn với giảng viên đang đăng nhập.
2. Tài khoản Giảng viên mở `/XuLyDeXuatLich`: phải bị từ chối.
3. Tài khoản Nhân viên đào tạo mở `/LichCaNhan`: phải bị từ chối.
4. Đề xuất lịch có thời gian kết thúc bằng hoặc trước thời gian bắt đầu: không được xác nhận.
5. Xác nhận lịch trùng giảng viên hoặc phòng: hệ thống cảnh báo và không tạo lịch.
6. Lịch mới bắt đầu đúng lúc lịch trước kết thúc: không bị báo trùng theo quy tắc SRS.

Các trường hợp giao diện cần chạy với SQL Server và tài khoản demo. Ghi lại kết quả tại buổi chạy thử cuối tuần.
