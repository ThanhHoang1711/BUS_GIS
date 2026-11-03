# Chụp trang đăng nhập (FrmDangNhap) ngoài màn hình. powershell -STA -File chup_dn.ps1 -Ra <thư mục> [-Giay 9]
param([string]$Ra, [double]$Giay = 9, [int]$Rong = 1440, [int]$Cao = 900)
$ErrorActionPreference = 'Stop'
$bin = 'D:\XeBus_GIS\XeBus_GIS\bin\Debug'
Add-Type @"
using System; using System.IO; using System.Reflection;
public static class GiaiDll {
    public static string Bin;
    public static void Bat() { AppDomain.CurrentDomain.AssemblyResolve += (s, e) => {
        var p = Path.Combine(Bin, new AssemblyName(e.Name).Name + ".dll");
        return File.Exists(p) ? Assembly.LoadFrom(p) : null; }; }
}
"@
[GiaiDll]::Bin = $bin; [GiaiDll]::Bat()
Add-Type -AssemblyName System.Windows.Forms, System.Drawing, WindowsFormsIntegration, PresentationFramework
$asm = [Reflection.Assembly]::Load([IO.File]::ReadAllBytes((Join-Path $bin 'XeBus_GIS.exe')))
Add-Type @"
using System; using System.Runtime.InteropServices;
public static class W32 { [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr dc, uint f); }
"@
New-Item -ItemType Directory -Force $Ra | Out-Null
$BF = [Reflection.BindingFlags]'NonPublic,Public,Instance,Static'
$xml = [xml](Get-Content -Raw -Encoding UTF8 'D:\XeBus_GIS\XeBus_GIS\App.local.config')
$cs = ($xml.configuration.connectionStrings.add | Where-Object { $_.name -eq 'CSDLKG' }).connectionString
$asm.GetType('XeBus_GIS.Data.Db').GetField('_connStr', $BF).SetValue($null, $cs)
$t = $asm.GetType('XeBus_GIS.Forms.FrmDangNhap')
$f = [Activator]::CreateInstance($t)
$f.WindowState = 'Normal'; $f.StartPosition = 'Manual'; $f.Location = New-Object Drawing.Point(-4000, 0); $f.Size = New-Object Drawing.Size($Rong, $Cao)
$trang = $t.GetProperty('Trang', $BF).GetValue($f)
$f.Show()
$trang.NapVideo('D:\XeBus_GIS\XeBus_GIS\Assets\nen_dangnhap.mp4')
$sw = [Diagnostics.Stopwatch]::StartNew()
while ($sw.Elapsed.TotalSeconds -lt $Giay) { [Windows.Forms.Application]::DoEvents(); Start-Sleep -Milliseconds 15 }
# vẽ thẳng cây WPF (không phụ thuộc DWM/màn hình); MediaElement không vào ảnh ⇒ thấy ảnh tĩnh nền (khung 200 của video)
$w = [int]$trang.ActualWidth; $h = [int]$trang.ActualHeight
$rtb = New-Object Windows.Media.Imaging.RenderTargetBitmap(($w * 2), ($h * 2), 192, 192, [Windows.Media.PixelFormats]::Pbgra32)
$rtb.Render($trang)
$enc = New-Object Windows.Media.Imaging.PngBitmapEncoder; $enc.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($rtb))
$p = Join-Path $Ra 'dangnhap.png'; $fs = [IO.File]::Create($p); $enc.Save($fs); $fs.Close(); "chup $p ${w}x${h} video=$($trang.ThoiGianVideo)"
$f.Close()
