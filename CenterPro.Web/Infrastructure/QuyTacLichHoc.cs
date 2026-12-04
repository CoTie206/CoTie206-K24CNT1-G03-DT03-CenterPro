namespace CenterPro.Web.Infrastructure;

/// <summary>
/// Các quy tắc thời gian được dùng khi xử lý và xác nhận lịch học.
/// Hai khoảng giao nhau theo quy ước nửa mở [bắt đầu, kết thúc).
/// </summary>
public static class QuyTacLichHoc
{
    public static bool KhoangThoiGianHopLe(DateTime batDau, DateTime ketThuc)
        => ketThuc > batDau;

    public static bool HaiKhoangThoiGianBiTrung(
        DateTime batDauA,
        DateTime ketThucA,
        DateTime batDauB,
        DateTime ketThucB)
        => batDauA < ketThucB && batDauB < ketThucA;
}
