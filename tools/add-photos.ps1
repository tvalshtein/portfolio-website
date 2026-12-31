<#
  Resize photos for the web and add them to a gallery.

  From the Positron terminal, in the project folder:
    powershell -ExecutionPolicy Bypass -File tools/add-photos.ps1 -Category places -Source "D:\some\folder"

  -Category  people, streets, places, sports or sundries
  -Source    one .jpg, or a folder of them (subfolders are ignored)

  Each photo becomes a 1800px file and an 800px thumbnail. Camera metadata,
  including GPS location, is dropped. Your originals are never touched.
  A row is added to photos/captions.csv so you can write the description.
#>
param(
  [Parameter(Mandatory=$true)][ValidateSet('people','streets','places','sports','sundries')][string]$Category,
  [Parameter(Mandatory=$true)][string]$Source
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root   = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root "photos\$Category"
$thDir  = Join-Path $outDir 'thumbs'
New-Item -ItemType Directory -Force $thDir | Out-Null
$csv = Join-Path $root 'photos\captions.csv'
if (-not (Test-Path $csv)) { [IO.File]::WriteAllText($csv, "category,file,description`n") }
$known = [IO.File]::ReadAllText($csv)

$codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'

function Save-Resized($image, $icc, $longEdge, $quality, $path) {
  $k = [math]::Min([double]1, [double]($longEdge / [math]::Max($image.Width, $image.Height)))
  $w = [int][math]::Round($image.Width * $k); $h = [int][math]::Round($image.Height * $k)
  $bmp = New-Object Drawing.Bitmap $w, $h, ([Drawing.Imaging.PixelFormat]::Format24bppRgb)
  $g = [Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'; $g.CompositingQuality = 'HighQuality'
  $attr = New-Object Drawing.Imaging.ImageAttributes
  $attr.SetWrapMode([Drawing.Drawing2D.WrapMode]::TileFlipXY)
  $rect = New-Object Drawing.Rectangle 0, 0, $w, $h
  $g.DrawImage($image, $rect, 0, 0, $image.Width, $image.Height, [Drawing.GraphicsUnit]::Pixel, $attr)
  if ($icc) { $bmp.SetPropertyItem($icc) }   # keep the colour profile, nothing else
  $p = New-Object Drawing.Imaging.EncoderParameters 1
  $p.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([long]$quality)
  $bmp.Save($path, $codec, $p)
  $g.Dispose(); $bmp.Dispose()
}

$files = if (Test-Path $Source -PathType Container) { Get-ChildItem $Source -File | Where-Object Extension -match '^\.jpe?g$' } else { Get-Item $Source }
$n = 0
foreach ($f in $files) {
  # 'Name (2)' becomes name-alt2, so it cannot overwrite 'Name-2'
  $slug = (($f.BaseName.ToLower() -replace '\((\d+)\)', '-alt$1' -replace '[^a-z0-9]+', '-').Trim('-')) + '.jpg'
  $image = [Drawing.Image]::FromFile($f.FullName)
  if ($image.PropertyIdList -contains 274) {
    switch ($image.GetPropertyItem(274).Value[0]) {
      3 { $image.RotateFlip('Rotate180FlipNone') } 6 { $image.RotateFlip('Rotate90FlipNone') } 8 { $image.RotateFlip('Rotate270FlipNone') }
    }
  }
  $icc = if ($image.PropertyIdList -contains 34675) { $image.GetPropertyItem(34675) } else { $null }
  Save-Resized $image $icc 1800 82 (Join-Path $outDir $slug)
  Save-Resized $image $icc 800 80 (Join-Path $thDir $slug)
  $image.Dispose()
  if ($known -notmatch "(?m)^$Category,$([regex]::Escape($slug)),") { [IO.File]::AppendAllText($csv, "$Category,$slug,`n") }
  $n++
}
Write-Output "$n photo(s) added to photos/$Category. Now describe them in photos/captions.csv."
