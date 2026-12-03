@echo off
setlocal
cd /d "%~dp0"

if not defined ASPNETCORE_ENVIRONMENT set "ASPNETCORE_ENVIRONMENT=Development"
if not defined ASPNETCORE_URLS set "ASPNETCORE_URLS=http://127.0.0.1:5080"
if not defined ConnectionStrings__CenterPro set "ConnectionStrings__CenterPro=Server=(localdb)\MSSQLLocalDB;Database=CenterProDb;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true"

if not defined BootstrapUsers__0__Email set "BootstrapUsers__0__Email=admin@centerpro.local"
if not defined BootstrapUsers__0__Password set "BootstrapUsers__0__Password=CenterPro@2026"
if not defined BootstrapUsers__0__Role set "BootstrapUsers__0__Role=Administrator"
if not defined BootstrapUsers__1__Email set "BootstrapUsers__1__Email=lecturer1@centerpro.local"
if not defined BootstrapUsers__1__Password set "BootstrapUsers__1__Password=Lecturer@12345"
if not defined BootstrapUsers__1__Role set "BootstrapUsers__1__Role=Lecturer"
if not defined BootstrapUsers__1__MaGiangVien set "BootstrapUsers__1__MaGiangVien=1"
if not defined BootstrapUsers__2__Email set "BootstrapUsers__2__Email=hoanganh@centerpro.local"
if not defined BootstrapUsers__2__Password set "BootstrapUsers__2__Password=Lecturer@12345"
if not defined BootstrapUsers__2__Role set "BootstrapUsers__2__Role=Lecturer"
if not defined BootstrapUsers__2__MaGiangVien set "BootstrapUsers__2__MaGiangVien=2"
if not defined BootstrapUsers__3__Email set "BootstrapUsers__3__Email=trong@centerpro.local"
if not defined BootstrapUsers__3__Password set "BootstrapUsers__3__Password=Lecturer@12345"
if not defined BootstrapUsers__3__Role set "BootstrapUsers__3__Role=Lecturer"
if not defined BootstrapUsers__3__MaGiangVien set "BootstrapUsers__3__MaGiangVien=3"
if not defined BootstrapUsers__4__Email set "BootstrapUsers__4__Email=staff@centerpro.local"
if not defined BootstrapUsers__4__Password set "BootstrapUsers__4__Password=Staff@12345"
if not defined BootstrapUsers__4__Role set "BootstrapUsers__4__Role=TrainingStaff"

echo CenterPro demo: http://127.0.0.1:5080
echo Press Ctrl+C to stop the application.
dotnet CenterPro.Web.dll
pause
