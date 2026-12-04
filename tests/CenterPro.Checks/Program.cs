using CenterPro.Web.Infrastructure;

var start = new DateTime(2026, 12, 1, 8, 0, 0);
var checks = new (string Name, bool Passed)[]
{
    ("Thời gian kết thúc sau bắt đầu là hợp lệ", QuyTacLichHoc.KhoangThoiGianHopLe(start, start.AddHours(2))),
    ("Thời gian kết thúc bằng bắt đầu bị từ chối", !QuyTacLichHoc.KhoangThoiGianHopLe(start, start)),
    ("Thời gian kết thúc trước bắt đầu bị từ chối", !QuyTacLichHoc.KhoangThoiGianHopLe(start, start.AddHours(-1))),
    ("Hai lịch giao nhau một phần được nhận diện", QuyTacLichHoc.HaiKhoangThoiGianBiTrung(start, start.AddHours(2), start.AddHours(1), start.AddHours(3))),
    ("Lịch nằm trọn trong lịch khác được nhận diện là trùng", QuyTacLichHoc.HaiKhoangThoiGianBiTrung(start, start.AddHours(3), start.AddHours(1), start.AddHours(2))),
    ("Hai lịch chạm biên không bị xem là trùng", !QuyTacLichHoc.HaiKhoangThoiGianBiTrung(start, start.AddHours(1), start.AddHours(1), start.AddHours(2))),
    ("Hai lịch tách rời không bị xem là trùng", !QuyTacLichHoc.HaiKhoangThoiGianBiTrung(start, start.AddHours(1), start.AddHours(2), start.AddHours(3))),
    ("Lịch cá nhân giới hạn vai trò Giảng viên", SourceHasRole("LichCaNhanController.cs", "Lecturer")),
    ("Truy vấn lịch cá nhân lọc theo giảng viên của tài khoản đăng nhập", SourceContains("LichCaNhanController.cs", ".Where(x => x.LopHoc.MaGiangVien == giangVienId.Value)")),
    ("Đề xuất cá nhân giới hạn vai trò Giảng viên", SourceHasRole("DeXuatLichController.cs", "Lecturer")),
    ("Xử lý đề xuất giới hạn Nhân viên đào tạo/Quản trị viên", SourceHasRole("XuLyDeXuatLichController.cs", "TrainingStaff,Administrator"))
};

foreach (var check in checks)
    Console.WriteLine($"{(check.Passed ? "PASS" : "FAIL")}  {check.Name}");

Console.WriteLine($"Kết quả: {checks.Count(x => x.Passed)}/{checks.Length} đạt.");
return checks.All(x => x.Passed) ? 0 : 1;

static bool SourceHasRole(string fileName, string roles)
{
    var file = Path.Combine(Environment.CurrentDirectory, "CenterPro.Web", "Controllers", fileName);
    return File.Exists(file) && File.ReadAllText(file).Contains($"[Authorize(Roles = \"{roles}\")]");
}

static bool SourceContains(string fileName, string expected)
{
    var file = Path.Combine(Environment.CurrentDirectory, "CenterPro.Web", "Controllers", fileName);
    return File.Exists(file) && File.ReadAllText(file).Contains(expected);
}
