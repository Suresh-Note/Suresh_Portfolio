@echo off
setlocal
title Update Portfolio Resume
cd /d "%~dp0"
echo Choose a PDF in the resume uploader. Keep this window open until publishing finishes.
node "%~dp0scripts\publish-resume.mjs"
if errorlevel 1 (
  echo.
  echo The update could not be verified. Read the message above before retrying.
  pause
  exit /b 1
)
