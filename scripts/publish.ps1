# Publish ONYATTA to GitHub + Vercel
#
# Prerequisites (one-time):
#   1. gh auth login
#   2. npx vercel login   (or: npm i -g vercel && vercel login)
#
# Usage:
#   powershell -ExecutionPolicy Bypass -File scripts/publish.ps1

$ErrorActionPreference = "Stop"
$Root = Split-Path $PSScriptRoot -Parent
Set-Location $Root

Write-Host "`n==> Creating GitHub repository 'onyatta' (public)..." -ForegroundColor Cyan
gh repo create onyatta --public --source=. --remote=origin --description "ONYATTA — Digital products & enterprise software portfolio" --push

Write-Host "`n==> Deploying to Vercel (production)..." -ForegroundColor Cyan
npx vercel@latest deploy --prod --yes

Write-Host "`nDone. Add these env vars in the Vercel dashboard for contact form email:" -ForegroundColor Green
Write-Host "  RESEND_API_KEY"
Write-Host "  CONTACT_TO_EMAIL"
Write-Host "  CONTACT_FROM_EMAIL"
