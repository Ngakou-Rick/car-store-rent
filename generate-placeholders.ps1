Add-Type -AssemblyName System.Drawing

$placeholderImages = @(
    'tesla-model-s.jpg',
    'bmw-x5.jpg',
    'mercedes-c-class.jpg',
    'porsche-911.jpg',
    'tesla-charger.jpg',
    'car-rental.jpg',
    'luxury-car-1.jpg',
    'electric-car.jpg',
    'bmw-maintenance-kit.jpg',
    'car-cover.jpg',
    'gps-system.jpg'
)

$outputDir = "public\images"

# Ensure output directory exists
if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir | Out-Null
}

foreach ($image in $placeholderImages) {
    $path = Join-Path $outputDir $image
    
    if (-not (Test-Path $path)) {
        # Create a 800x600 image with a gradient background
        $bitmap = New-Object System.Drawing.Bitmap(800, 600)
        $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
        
        # Create a gradient background
        $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
            [System.Drawing.Point]::new(0, 0),
            [System.Drawing.Point]::new(800, 600),
            [System.Drawing.Color]::FromArgb(100, 37, 99, 235),  # Primary color gradient
            [System.Drawing.Color]::FromArgb(255, 30, 64, 175)
        )
        
        $graphics.FillRectangle($brush, 0, 0, 800, 600)
        
        # Add text to indicate it's a placeholder
        $font = New-Object System.Drawing.Font("Arial", 36, [System.Drawing.FontStyle]::Bold)
        $brush = [System.Drawing.Brushes]::White
        $graphics.DrawString("Placeholder", $font, $brush, 250, 250)
        
        $bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Jpeg)
        $graphics.Dispose()
        $bitmap.Dispose()
        
        Write-Host "Created placeholder image: $image"
    }
}
