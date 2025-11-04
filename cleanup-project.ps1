# ============================================
# Budget App v4 - Project Cleanup Script
# ============================================
# This script identifies and optionally removes
# outdated files that are no longer needed for
# the application to function.
#
# Usage:
#   .\cleanup-project.ps1          # Dry run (shows what would be deleted)
#   .\cleanup-project.ps1 -Remove   # Actually delete files
# ============================================

param(
    [switch]$Remove = $false
)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Budget App v4 - Project Cleanup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

# List of files/directories that are outdated or irrelevant
$filesToRemove = @(
    # Old schema files (if they reappear)
    @{
        Path = "schema.sql"
        Reason = "Old schema file - replaced by CLEAN_SUPABASE_SCHEMA.sql"
        Category = "Outdated Schema"
    },
    @{
        Path = "fix_rls_policy.sql"
        Reason = "Temporary development RLS fix - not needed in production"
        Category = "Development Script"
    },
    
    # Outdated documentation
    @{
        Path = "FORM_CHANGES_AUDIT.md"
        Reason = "Historical audit document - no longer referenced"
        Category = "Outdated Documentation"
    },
    @{
        Path = "CODE_VERIFICATION_REPORT.md"
        Reason = "Historical verification report - no longer needed"
        Category = "Outdated Documentation"
    },
    @{
        Path = "QUICK_SUMMARY.md"
        Reason = "Quick summary document - information covered in README.md"
        Category = "Outdated Documentation"
    },
    
    # Duplicate files
    @{
        Path = "AOP Submissions Reporting - Empty Test Template.xlsx"
        Reason = "Duplicate - only the version in public/ folder is used"
        Category = "Duplicate File"
    },
    
    # Test files (if not configured)
    @{
        Path = "src\lib\__tests__\fy27-integration.test.ts"
        Reason = "Test file uses Jest but Jest is not configured in package.json"
        Category = "Unused Test File"
    },
    
    # GitHub templates (optional)
    @{
        Path = ".github\pull_request_template.md"
        Reason = "Only needed if using GitHub PRs - remove if not using GitHub workflows"
        Category = "Optional GitHub Template"
    }
)

# Potentially outdated files (keep for reference but flag)
$filesToReview = @(
    @{
        Path = "MIGRATION_GUIDE.md"
        Reason = "Migration documentation - may be needed if referenced in debug UI"
        Category = "Review Required"
    },
    @{
        Path = "FY27_IMPLEMENTATION_SUMMARY.md"
        Reason = "Implementation summary - may be needed if referenced in debug UI"
        Category = "Review Required"
    }
)

Write-Host "Scanning for outdated files..." -ForegroundColor Yellow
Write-Host ""

$foundFiles = @()
$reviewFiles = @()

# Check files to remove
foreach ($file in $filesToRemove) {
    $fullPath = Join-Path $ScriptDir $file.Path
    if (Test-Path $fullPath) {
        $foundFiles += @{
            File = $file
            FullPath = $fullPath
        }
    }
}

# Check files to review
foreach ($file in $filesToReview) {
    $fullPath = Join-Path $ScriptDir $file.Path
    if (Test-Path $fullPath) {
        $reviewFiles += @{
            File = $file
            FullPath = $fullPath
        }
    }
}

# Display results
if ($foundFiles.Count -eq 0 -and $reviewFiles.Count -eq 0) {
    Write-Host "✅ No outdated files found!" -ForegroundColor Green
    Write-Host ""
    exit 0
}

# Files to remove
if ($foundFiles.Count -gt 0) {
    Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Yellow
    Write-Host "FILES TO REMOVE ($($foundFiles.Count) files)" -ForegroundColor Yellow
    Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Yellow
    Write-Host ""
    
    foreach ($item in $foundFiles) {
        $file = $item.File
        $fullPath = $item.FullPath
        
        Write-Host "[$($file.Category)]" -ForegroundColor Cyan
        Write-Host "  File: $($file.Path)" -ForegroundColor White
        Write-Host "  Reason: $($file.Reason)" -ForegroundColor Gray
        
        if ($Remove) {
            try {
                Remove-Item $fullPath -Force
                Write-Host "  Status: ✅ DELETED" -ForegroundColor Green
            } catch {
                Write-Host "  Status: ❌ ERROR - $($_.Exception.Message)" -ForegroundColor Red
            }
        } else {
            Write-Host "  Status: ⏳ Would be deleted (use -Remove to delete)" -ForegroundColor Yellow
        }
        Write-Host ""
    }
}

# Files to review
if ($reviewFiles.Count -gt 0) {
    Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Magenta
    Write-Host "FILES TO REVIEW ($($reviewFiles.Count) files)" -ForegroundColor Magenta
    Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Magenta
    Write-Host ""
    
    foreach ($item in $reviewFiles) {
        $file = $item.File
        $fullPath = $item.FullPath
        
        Write-Host "[$($file.Category)]" -ForegroundColor Cyan
        Write-Host "  File: $($file.Path)" -ForegroundColor White
        Write-Host "  Reason: $($file.Reason)" -ForegroundColor Gray
        Write-Host "  Status: ⚠️  REVIEW REQUIRED - Check if still needed" -ForegroundColor Yellow
        Write-Host ""
    }
}

# Summary
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "SUMMARY" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

if ($Remove) {
    Write-Host "✅ Cleanup completed!" -ForegroundColor Green
    Write-Host "   Removed $($foundFiles.Count) outdated file(s)" -ForegroundColor Green
} else {
    Write-Host "📋 Dry run completed" -ForegroundColor Yellow
    Write-Host "   Found $($foundFiles.Count) file(s) that can be removed" -ForegroundColor Yellow
    Write-Host "   Found $($reviewFiles.Count) file(s) that need review" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To actually delete files, run:" -ForegroundColor White
    Write-Host "  .\cleanup-project.ps1 -Remove" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Cyan

# Check for schema.sql references that need updating
Write-Host ""
Write-Host "Checking for outdated schema.sql references..." -ForegroundColor Yellow

$filesToCheck = @(
    "README.md",
    "SETUP_GUIDE.md",
    "API_SETUP_GUIDE.md"
)

$referencesFound = $false
foreach ($file in $filesToCheck) {
    $fullPath = Join-Path $ScriptDir $file
    if (Test-Path $fullPath) {
        $content = Get-Content $fullPath -Raw
        if ($content -match "schema\.sql") {
            Write-Host "  ⚠️  Found 'schema.sql' reference in: $file" -ForegroundColor Yellow
            Write-Host "     Should be updated to: CLEAN_SUPABASE_SCHEMA.sql" -ForegroundColor Gray
            $referencesFound = $true
        }
    }
}

if (-not $referencesFound) {
    Write-Host "  ✅ No outdated schema.sql references found" -ForegroundColor Green
}

Write-Host ""

