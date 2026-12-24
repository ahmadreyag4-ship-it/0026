@echo off
cd /d "%~dp0"
if not exist .env (
  echo Creating a private local DEMO configuration. This is not a live store.
  call node scripts\setup.mjs --local --demo
  if errorlevel 1 exit /b 1
)
call npm ci
if errorlevel 1 exit /b 1
call npm run prisma:generate
if errorlevel 1 exit /b 1
call npm run dev
