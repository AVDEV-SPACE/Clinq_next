@echo off
cd /d "%~dp0"
echo Deploy in productie...
call vercel --prod
echo.
echo Gata. Apasa o tasta pentru a inchide.
pause >nul
