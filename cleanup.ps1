# Script to consolidate Next.js project and remove Vite remnants
$ErrorActionPreference = "SilentlyContinue"

Write-Host "Iniciando consolidación de proyecto Next.js..." -ForegroundColor Cyan

# 1. Eliminar archivos y carpetas de Vite
$filesToDelete = @(
    "src", "public", "node_modules", "dist", "index.html", 
    "vite.config.ts", "tsconfig.app.json", "tsconfig.node.json", 
    "package.json", "package-lock.json", "eslint.config.js", 
    "components.json", "copy_files.mjs", ".env"
)

foreach ($file in $filesToDelete) {
    if (Test-Path $file) {
        Write-Host "Eliminando $file..."
        Remove-Item -Path $file -Recurse -Force
    }
}

# 2. Mover contenido de Next.js al nivel raíz
if (Test-Path "next-frontend-mama") {
    Write-Host "Moviendo archivos de next-frontend-mama a la raíz..."
    Get-ChildItem -Path "next-frontend-mama" -Force | Move-Item -Destination "." -Force
    
    # Eliminar carpeta ahora vacía
    Remove-Item -Path "next-frontend-mama" -Force
}

Write-Host "¡Consolidación completada!" -ForegroundColor Green
Write-Host "Ahora podés ejecutar 'npm install' y luego 'npm run dev'."
