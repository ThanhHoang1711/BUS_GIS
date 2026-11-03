# Dot-source trong chup_main.ps1 (sau ChonModule $m): điều khiển màn hình rồi chụp thêm ảnh kết quả. Chỉ thao tác đọc/phân tích, không lưu.
$PHUONG = 'Phường Từ Liêm'
function Ctx { [Threading.SynchronizationContext]::SetSynchronizationContext((New-Object Windows.Forms.WindowsFormsSynchronizationContext)) }
function TimKieu($ctl, [string]$kieu) {
    foreach ($c in $ctl.Controls) { if ($c.GetType().Name -eq $kieu) { return $c }; $x = TimKieu $c $kieu; if ($x) { return $x } }
    return $null
}
function ChonPhuong($cbo) {
    for ($i = 0; $i -lt $cbo.Items.Count; $i++) { if ($cbo.GetItemText($cbo.Items[$i]) -eq $PHUONG) { $cbo.SelectedIndex = $i; return } }
    "khong thay $PHUONG"
}
switch ($m) {
    'THONGKE' {
        Ctx; $c = Tim $uc 'cboDonVi'; $c.SelectedIndex = 0; (Tim $uc 'btnThongKeKV').PerformClick(); Bom 12; Chup $f 'THONGKE_khuvuc'
        Ctx; (Tim $uc 'btnTabPhamVi').PerformClick(); Bom 2; Ctx; (Tim $uc 'btnThongKePV').PerformClick(); Bom 20; Chup $f 'THONGKE_phamvi'
    }
    'PHANTICH' {
        Ctx; (Tim $uc 'rdoPhuong').Checked = $true; ChonPhuong (Tim $uc 'cboPhuong'); Bom 2
        $b = Tim $uc 'btnPhanTich'; "btnPhanTich enabled=$($b.Enabled)"
        Ctx; $b.PerformClick(); Bom 40; Chup $f 'PHANTICH_phuong'
    }
    'DEXUAT' {
        $cv = TimKieu $uc 'UcChonViTri'
        if (-not $cv -or -not $cv.Visible) {   # wizard (Người quản lý)
            Ctx; (Tim $uc 'rdoPhuong').Checked = $true; ChonPhuong (Tim $uc 'cboPhuong'); Bom 2
            Ctx; (Tim $uc 'btnTiep').PerformClick(); Bom 12; Chup $f 'DEXUAT_b2'
            Ctx; (Tim $uc 'btnTiep').PerformClick(); Bom 15; Chup $f 'DEXUAT_b3'
            Ctx; (Tim $uc 'btnTiep').PerformClick(); Bom 8; Chup $f 'DEXUAT_b4'
        } else {                  # chỉ tab Chọn vị trí (Quản trị viên)
            Ctx; (Tim $cv 'rdoPhuong').Checked = $true; ChonPhuong (Tim $cv 'cboPhuong'); Bom 2
            Ctx; (Tim $cv 'btnPhanTich').PerformClick(); Bom 25; Chup $f 'CHONVITRI'
        }
    }
}
