# Mở .docx bằng Word/WPS (COM), cập nhật mục lục + số trang tham chiếu, xuất PDF. File .docx gốc không bị sửa.
# powershell -File xuat_pdf.ps1 -Docx BaoCao_NCKH_XeBus.docx -Pdf ra.pdf
param([string]$Docx, [string]$Pdf)
$ErrorActionPreference = 'Stop'
$tam = Join-Path $env:TEMP ('bc_' + [guid]::NewGuid().ToString('N') + '.docx')
Copy-Item (Resolve-Path $Docx).Path $tam
$w = New-Object -ComObject Word.Application
$w.Visible = $false; $w.DisplayAlerts = 0
try {
    $doc = $w.Documents.Open($tam)
    foreach ($t in $doc.TablesOfContents) { $t.Update() }
    [void]$doc.Fields.Update()
    foreach ($t in $doc.TablesOfContents) { $t.Update() }
    "so trang: " + $doc.ComputeStatistics(2)
    $doc.SaveAs2([IO.Path]::GetFullPath($Pdf), 17)
    $doc.Close(0)
} finally { try { $w.Quit() } catch { } ; Remove-Item $tam -ErrorAction SilentlyContinue }
