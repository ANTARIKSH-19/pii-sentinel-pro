@echo off

rem ------------------------------------------------------------
rem Combined launcher for PII Sentinel Pro
rem ------------------------------------------------------------

rem ==== Configuration ==== 
set "SITE_URL=http://localhost:5173"
set "BACKEND_HOST=127.0.0.1"
set "BACKEND_PORT=8000"
set "FRONTEND_PORT=5173"

rem ==== Backend setup ==== 
pushd "%~dp0backend"
if not exist "venv" (
    echo Creating Python virtual environment ...
    python -m venv venv
)
call venv\Scripts\activate.bat

rem Install offline wheels if needed
if exist "deps" (
    pip install --no-index --find-links=deps -r requirements.txt
)

rem Start backend (log to file, run in background)
echo Starting backend on %BACKEND_HOST%:%BACKEND_PORT% > ..\backend_log.txt
start "backend" cmd /c "uvicorn app.main:app --host %BACKEND_HOST% --port %BACKEND_PORT% ^> ^> ..\backend_log.txt 2^>^&1"
popd

rem ==== Frontend setup ==== 
pushd "%~dp0frontend"
rem Ensure node_modules exists – user should copy it offline
if not exist "node_modules" (
    echo ERROR: node_modules folder missing. Please copy it from a machine with internet.
    pause
    exit /b 1
)

rem Start Vite dev server (log to file, run in background)
echo Starting frontend on port %FRONTEND_PORT% > ..\frontend_log.txt
start "frontend" cmd /c "npm run dev ^> ^> ..\frontend_log.txt 2^>^&1"
popd

rem ==== Open site ==== 
echo Opening site %SITE_URL%
start "" "%SITE_URL%"

rem Keep the script alive for a short while so the background processes finish startup
timeout /t 5 > nul

exit /b 0