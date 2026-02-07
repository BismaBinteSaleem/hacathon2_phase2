#!/usr/bin/env pwsh
# Create a new feature
[CmdletBinding()]
param(
    [switch]$Json,
    [string]$ShortName,
    [int]$Number = 0,
    [switch]$Help,

    # Naya parameter: file path se description padhne ke liye (lambi description ke liye best)
    [Parameter(Mandatory=$false)]
    [string]$FeatureDescriptionFile = $null,

    # Purana tareeka: command line se description
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$FeatureDescription
)
$ErrorActionPreference = 'Stop'

# Show help if requested
if ($Help) {
    Write-Host "Usage: ./create-new-feature.ps1 [-Json] [-ShortName <name>] [-Number N] [-FeatureDescriptionFile <path>] <feature description (optional if using file)>"
    Write-Host ""
    Write-Host "Options:"
    Write-Host "  -Json                    Output in JSON format"
    Write-Host "  -ShortName <name>        Provide a custom short name (2-4 words) for the branch"
    Write-Host "  -Number N                Specify branch number manually"
    Write-Host "  -FeatureDescriptionFile <path>  Read feature description from a text file (recommended for long descriptions)"
    Write-Host "  -Help                    Show this help message"
    Write-Host ""
    Write-Host "Examples:"
    Write-Host "  ./create-new-feature.ps1 'Add user authentication system' -ShortName 'user-auth'"
    Write-Host "  ./create-new-feature.ps1 -ShortName 'multi-user-todo' -FeatureDescriptionFile 'C:\path\to\description.txt'"
    exit 0
}

# Description lene ka logic
if ($FeatureDescriptionFile -and (Test-Path $FeatureDescriptionFile)) {
    # File se padho (yeh sabse important change hai)
    $featureDesc = Get-Content -Path $FeatureDescriptionFile -Raw -Encoding UTF8
    $featureDesc = $featureDesc.Trim()
}
elseif ($FeatureDescription -and $FeatureDescription.Count -gt 0) {
    # Command line se agar diya ho
    $featureDesc = ($FeatureDescription -join ' ').Trim()
}
else {
    Write-Error "Koi description nahi di gayi! Ya to -FeatureDescriptionFile 'path' do ya command ke end mein description likho."
    exit 1
}

# Repository root find karo
function Find-RepositoryRoot {
    param(
        [string]$StartDir,
        [string[]]$Markers = @('.git', '.specify')
    )
    $current = Resolve-Path $StartDir
    while ($true) {
        foreach ($marker in $Markers) {
            if (Test-Path (Join-Path $current $marker)) {
                return $current
            }
        }
        $parent = Split-Path $current -Parent
        if ($parent -eq $current) {
            return $null
        }
        $current = $parent
    }
}

function Get-HighestNumberFromSpecs {
    param([string]$SpecsDir)
    $highest = 0
    if (Test-Path $SpecsDir) {
        Get-ChildItem -Path $SpecsDir -Directory | ForEach-Object {
            if ($_.Name -match '^(\d+)') {
                $num = [int]$matches[1]
                if ($num -gt $highest) { $highest = $num }
            }
        }
    }
    return $highest
}

function Get-HighestNumberFromBranches {
    $highest = 0
    try {
        $branches = git branch -a 2>$null
        if ($LASTEXITCODE -eq 0) {
            foreach ($branch in $branches) {
                $cleanBranch = $branch.Trim() -replace '^\*?\s+', '' -replace '^remotes/[^/]+/', ''
                if ($cleanBranch -match '^(\d+)-') {
                    $num = [int]$matches[1]
                    if ($num -gt $highest) { $highest = $num }
                }
            }
        }
    } catch {
        Write-Verbose "Git branches check nahi ho saka: $_"
    }
    return $highest
}

function Get-NextBranchNumber {
    param([string]$SpecsDir)
    try { git fetch --all --prune 2>$null | Out-Null } catch {}
    $highestBranch = Get-HighestNumberFromBranches
    $highestSpec   = Get-HighestNumberFromSpecs -SpecsDir $specsDir
    return [Math]::Max($highestBranch, $highestSpec) + 1
}

function ConvertTo-CleanBranchName {
    param([string]$Name)
    return $Name.ToLower() -replace '[^a-z0-9]', '-' -replace '-{2,}', '-' -replace '^-', '' -replace '-$', ''
}

$fallbackRoot = Find-RepositoryRoot -StartDir $PSScriptRoot
if (-not $fallbackRoot) {
    Write-Error "Repository root nahi mila. Is script ko repository ke andar se chalao."
    exit 1
}

try {
    $repoRoot = git rev-parse --show-toplevel 2>$null
    $hasGit = ($LASTEXITCODE -eq 0)
} catch {
    $repoRoot = $fallbackRoot
    $hasGit = $false
}

Set-Location $repoRoot

$specsDir = Join-Path $repoRoot 'specs'
New-Item -ItemType Directory -Path $specsDir -Force | Out-Null

function Get-BranchName {
    param([string]$Description)
    $stopWords = @('i','a','an','the','to','for','of','in','on','at','by','with','from','is','are','was','were','be','been','being','have','has','had','do','does','did','will','would','should','could','can','may','might','must','shall','this','that','these','those','my','your','our','their','want','need','add','get','set')
    
    $cleanName = $Description.ToLower() -replace '[^a-z0-9\s]', ' '
    $words = $cleanName -split '\s+' | Where-Object { $_ }
    
    $meaningfulWords = @()
    foreach ($word in $words) {
        if ($stopWords -contains $word) { continue }
        if ($word.Length -ge 3 -or $Description -match "\b$($word.ToUpper())\b") {
            $meaningfulWords += $word
        }
    }
    
    if ($meaningfulWords.Count -gt 0) {
        $maxWords = if ($meaningfulWords.Count -ge 4) {4} else {3}
        return ($meaningfulWords | Select-Object -First $maxWords) -join '-'
    } else {
        $clean = ConvertTo-CleanBranchName -Name $Description
        return ($clean -split '-' | Select-Object -First 3) -join '-'
    }
}

# Branch name banao
if ($ShortName) {
    $branchSuffix = ConvertTo-CleanBranchName -Name $ShortName
} else {
    $branchSuffix = Get-BranchName -Description $featureDesc
}

# Number decide karo
if ($Number -eq 0) {
    $Number = if ($hasGit) { Get-NextBranchNumber -SpecsDir $specsDir } else { (Get-HighestNumberFromSpecs -SpecsDir $specsDir) + 1 }
}

$featureNum = '{0:000}' -f $Number
$branchName = "$featureNum-$branchSuffix"

# Branch name length check (GitHub limit)
$maxBranchLength = 244
if ($branchName.Length -gt $maxBranchLength) {
    $maxSuffix = $maxBranchLength - 4
    $truncated = $branchSuffix.Substring(0, [Math]::Min($branchSuffix.Length, $maxSuffix)) -replace '-$',''
    $branchName = "$featureNum-$truncated"
    Write-Warning "[specify] Branch name bohot lamba tha, truncate kiya gaya: $branchName"
}

# Git branch banao agar git hai
if ($hasGit) {
    try { git checkout -b $branchName | Out-Null } catch { Write-Warning "Git branch nahi bana saka: $branchName" }
} else {
    Write-Warning "[specify] Git nahi mila, branch creation skip ki gayi"
}

# Spec folder banao
$featureDir = Join-Path $specsDir $branchName
New-Item -ItemType Directory -Path $featureDir -Force | Out-Null

$template = Join-Path $repoRoot '.specify/templates/spec-template.md'
$specFile = Join-Path $featureDir 'spec.md'
if (Test-Path $template) {
    Copy-Item $template $specFile -Force
} else {
    New-Item -ItemType File -Path $specFile -Force | Out-Null
}

# Prompts history folder bhi banao
$promptsDir = Join-Path $repoRoot 'history' 'prompts' $branchName
New-Item -ItemType Directory -Path $promptsDir -Force | Out-Null

# Environment variable set karo
$env:SPECIFY_FEATURE = $branchName

# Output
if ($Json) {
    [PSCustomObject]@{
        BRANCH_NAME = $branchName
        SPEC_FILE   = $specFile
        FEATURE_NUM = $featureNum
        HAS_GIT     = $hasGit
    } | ConvertTo-Json -Compress
} else {
    Write-Output "BRANCH_NAME: $branchName"
    Write-Output "SPEC_FILE: $specFile"
    Write-Output "FEATURE_NUM: $featureNum"
    Write-Output "HAS_GIT: $hasGit"
    Write-Output "SPECIFY_FEATURE set to: $branchName"
}