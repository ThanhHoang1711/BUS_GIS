# Chụp các màn hình của FrmMain ngoài màn hình (không ghi ls_dnhap). powershell -STA -File chup_main.ps1 -Ra <thư mục> -Modules "TONGQUAN,BANDO"
param([string]$Ra, [string]$Modules = "TONGQUAN", [int]$Rong = 1600, [int]$Cao = 1000, [int]$ChoDau = 25, [int]$Cho = 8,
      [int]$Nhom = 3, [string]$KichBan = "")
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
Add-Type -AssemblyName System.Windows.Forms, System.Drawing, WindowsFormsIntegration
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

$repo = $asm.GetType('XeBus_GIS.Data.NguoiDungRepository')
$quyen = $repo.GetMethod('NapQuyen').Invoke($null, @([int]$Nhom))
$tenNhom = @{1 = 'Người quản lý'; 2 = 'Khách hàng'; 3 = 'Quản trị viên' }[$Nhom]
$asm.GetType('XeBus_GIS.Security.Session').GetMethod('BatDau').Invoke($null, @([Nullable[int]]$null, 'demo', 'Người dùng demo', [int]$Nhom, $tenNhom, $quyen))

function Bom([double]$giay) { $sw = [Diagnostics.Stopwatch]::StartNew(); while ($sw.Elapsed.TotalSeconds -lt $giay) { [Windows.Forms.Application]::DoEvents(); Start-Sleep -Milliseconds 20 } }
function Chup($f, [string]$ten) {
    # WinForms: DrawToBitmap; khung bản đồ ActiveX: ảnh do MapWinGIS tự xuất (MapManager.ChupAnh) ghép đúng vị trí
    $bmp = New-Object Drawing.Bitmap($f.Width, $f.Height)
    $f.DrawToBitmap($bmp, (New-Object Drawing.Rectangle(0, 0, $f.Width, $f.Height)))
    $ax = $t.GetField('_axMap', $BF).GetValue($f); $mm = $t.GetField('_mm', $BF).GetValue($f)
    if ($ax -and $mm -and $ax.Visible -and $ax.Width -gt 50 -and $ax.Height -gt 50) {
        $tam = Join-Path $Ra '_map.png'; $mm.ChupAnh($tam)
        $img = [Drawing.Image]::FromFile($tam)
        $pt = $ax.PointToScreen((New-Object Drawing.Point(0, 0)))
        $g = [Drawing.Graphics]::FromImage($bmp)
        $g.DrawImage($img, $pt.X - $f.Left, $pt.Y - $f.Top, $ax.Width, $ax.Height); $g.Dispose(); $img.Dispose(); Remove-Item $tam
    }
    $p = Join-Path $Ra ($ten + '.png'); $bmp.Save($p); $bmp.Dispose(); "chup $p"
}
function Tim($ctl, [string]$ten) {   # tìm control theo Name (đệ quy)
    foreach ($c in $ctl.Controls) { if ($c.Name -eq $ten) { return $c }; $x = Tim $c $ten; if ($x) { return $x } }
    return $null
}

[Threading.SynchronizationContext]::SetSynchronizationContext((New-Object Windows.Forms.WindowsFormsSynchronizationContext))
$t = $asm.GetType('XeBus_GIS.Forms.FrmMain')
$f = [Activator]::CreateInstance($t)
$f.WindowState = 'Normal'; $f.StartPosition = 'Manual'; $f.Location = New-Object Drawing.Point(-4000, 0); $f.Size = New-Object Drawing.Size($Rong, $Cao)
$f.Show(); "sau Show: $($f.Width)x$($f.Height) $($f.WindowState) $($f.Location)"
Bom $ChoDau; "sau cho: $($f.Width)x$($f.Height) $($f.WindowState) $($f.Location)"
foreach ($m in ($Modules -split ',')) {
    [Threading.SynchronizationContext]::SetSynchronizationContext((New-Object Windows.Forms.WindowsFormsSynchronizationContext))
    $uc = $f.ChonModule($m)
    Bom $Cho
    if ($KichBan) { . $KichBan }
    Chup $f $m
}
$t.GetProperty('DaDangXuat', $BF).SetValue($f, $true)
$f.Close()
