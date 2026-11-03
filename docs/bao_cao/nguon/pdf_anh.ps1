# Kết xuất trang PDF thành PNG bằng Windows.Data.Pdf (không cần Poppler). powershell -File pdf_anh.ps1 -Pdf x.pdf -Ra thư_mục [-Trang "1,5,9-12"] [-Rong 900]
param([string]$Pdf, [string]$Ra, [string]$Trang = "", [int]$Rong = 900)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$asTaskA = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
function Cho($op, [type]$t) { $task = $asTask.MakeGenericMethod($t).Invoke($null, @($op)); $task.Wait(); $task.Result }
New-Item -ItemType Directory -Force $Ra | Out-Null
$f = Cho ([Windows.Storage.StorageFile]::GetFileFromPathAsync((Resolve-Path $Pdf).Path)) ([Windows.Storage.StorageFile])
$doc = Cho ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($f)) ([Windows.Data.Pdf.PdfDocument])
$n = $doc.PageCount; "so trang $n"
$ds = if ($Trang) { $Trang -split ',' | ForEach-Object { if ($_ -match '(\d+)-(\d+)') { [int]$matches[1]..[int]$matches[2] } else { [int]$_ } } } else { 1..$n }
foreach ($i in $ds) {
    if ($i -lt 1 -or $i -gt $n) { continue }
    $p = $doc.GetPage($i - 1)
    $o = New-Object Windows.Data.Pdf.PdfPageRenderOptions; $o.DestinationWidth = $Rong
    $s = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
    $t = $asTaskA.Invoke($null, @($p.RenderToStreamAsync($s, $o))); $t.Wait()
    $net = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($s.GetInputStreamAt(0))
    $out = [IO.File]::Create((Join-Path $Ra ('trang_{0:D3}.png' -f $i))); $net.CopyTo($out); $out.Close(); $p.Dispose()
}
"xong"
