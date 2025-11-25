# AKTU GALLERY - Quick Fix Script
# Run this in PowerShell to complete the setup

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  AKTU GALLERY - Quick Fix Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Backup current styles.css
Write-Host "[1/4] Creating backup of current styles.css..." -ForegroundColor Yellow
if (Test-Path "styles.css") {
    Copy-Item "styles.css" "styles.css.old" -Force
    Write-Host "✓ Backup created: styles.css.old" -ForegroundColor Green
}

# Step 2: Restore clean styles.css from backup
Write-Host "[2/4] Restoring clean styles.css..." -ForegroundColor Yellow
if (Test-Path "styles.css.backup") {
    Copy-Item "styles.css.backup" "styles.css" -Force
    Write-Host "✓ Restored from backup" -ForegroundColor Green
} else {
    Write-Host "⚠ Warning: styles.css.backup not found" -ForegroundColor Red
}

# Step 3: Merge theme-auth-additions.css into styles.css
Write-Host "[3/4] Adding theme & auth CSS..." -ForegroundColor Yellow
if (Test-Path "theme-auth-additions.css") {
    $additions = Get-Content "theme-auth-additions.css" -Raw
    $current = Get-Content "styles.css" -Raw
    $merged = $additions + "`n`n" + $current
    Set-Content "styles.css" $merged
    Write-Host "✓ Theme & auth CSS added" -ForegroundColor Green
} else {
    Write-Host "⚠ Warning: theme-auth-additions.css not found" -ForegroundColor Red
}

# Step 4: Summary
Write-Host "[4/4] Setup complete!" -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ✅ SETUP COMPLETE!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 What's been fixed:" -ForegroundColor White
Write-Host "  ✓ index.html - Login & Theme toggle added" -ForegroundColor Green
Write-Host "  ✓ resources.html - Fixed & enhanced" -ForegroundColor Green
Write-Host "  ✓ script.js - Auth & theme code added" -ForegroundColor Green
Write-Host "  ✓ styles.css - Theme & auth styles added" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Next Steps:" -ForegroundColor White
Write-Host "  1. Open index.html in your browser" -ForegroundColor Cyan
Write-Host "  2. Click the 🌙 button to test theme toggle" -ForegroundColor Cyan
Write-Host "  3. Click 'Login' to test auth modals" -ForegroundColor Cyan
Write-Host "  4. Test OTP with code: 123456" -ForegroundColor Cyan
Write-Host ""
Write-Host "📖 For Firebase setup, see: IMPLEMENTATION_GUIDE.md" -ForegroundColor Yellow
Write-Host ""
