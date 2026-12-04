using CenterPro.Data.Infrastructure;
using CenterPro.Web.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CenterPro.Web.Controllers;

[Authorize(Roles = "Lecturer")]
public sealed class LichCaNhanController(
    CenterProDbContext db,
    UserManager<NguoiDungUngDung> userManager) : Controller
{
    public async Task<IActionResult> Index(CancellationToken cancellationToken)
    {
        var giangVienId = (await userManager.GetUserAsync(User))?.MaGiangVien;
        if (giangVienId is null)
            return RedirectToAction("AccessDenied", "Home");

        var lichCaNhan = await db.LichHoc
            .AsNoTracking()
            .Where(x => x.LopHoc.MaGiangVien == giangVienId.Value)
            .OrderBy(x => x.ThoiGianBatDau)
            .Select(x => new LichCaNhanItem(
                x.MaLichHoc,
                x.LopHoc.TenLopHoc,
                x.PhongHoc.TenPhongHoc,
                x.ThoiGianBatDau,
                x.ThoiGianKetThuc))
            .ToListAsync(cancellationToken);

        return View(lichCaNhan);
    }
}
