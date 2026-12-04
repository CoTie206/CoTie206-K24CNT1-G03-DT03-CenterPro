namespace CenterPro.Web.Models;

public sealed record LichCaNhanItem(
    int MaLichHoc,
    string TenLopHoc,
    string TenPhongHoc,
    DateTime ThoiGianBatDau,
    DateTime ThoiGianKetThuc);
