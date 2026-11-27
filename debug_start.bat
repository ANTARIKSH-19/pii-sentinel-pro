@echo off
rem --------------------------------------------------------------
rem   Debug starter – runs backend & frontend and saves logs
rem --------------------------------------------------------------

set "PROJECT_ROOT=%~dp0"
set "BACKEND_DIR=%PROJECT_ROOT%backend"
set "FRONTEND_DIR=%PROJECT_ROOT%frontend"

rem ---------- 1️⃣ Backend ----------
pushd "%BACKEND_DIR%"

rem Activate virtual‑env (create if missing)
if not exist venv (
    echo Creating Python virtual‑env...
    python -m venv venv
)
call venv\Scripts\activate.bat

rem Install wheels from local deps folder (offline)
if exist deps (
    echo Installing backend packages from local wheels...
    pip install --no-index --find-links deps *.whl > "..\backend_log.txt" 2>&1
) else (
    echo WARNING: No local "deps" folder – attempting normal install...
    pip install -r requirements.txt > "..\backend_log.txt" 2>&1
)

rem Start FastAPI and pipe all output to a log file
echo Starting FastAPI... > "..\backend_log.txt"
uvicorn app.main:app --host 127.0.0.1 --port 8000 >> "..\backend_log.txt" 2>&1
popd

rem ---------- 2️⃣ Frontend ----------
pushd "%FRONTEND_DIR%"

rem Install npm deps if missing
if not exist node_modules (
    echo Installing npm dependencies...
    npm install > "..\frontend_log.txt" 2>&1
)

rem Start Vite dev server and log everything
echo Starting Vite... > "..\frontend_log.txt"
npm run dev >> "..\frontend_log.txt" 2>&1
popd

rem --------------------------------------------------------------
echo.
echo ==============================================================
echo   DEBUG RUN COMPLETE
echo   Two log files have been created in the project root:
echo   • backend_log.txt
echo   • frontend_log.txt
echo   Open them, copy the full contents, and paste them here.
echo ==============================================================
pause