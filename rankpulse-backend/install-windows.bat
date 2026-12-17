@echo off
cd /d "%~dp0"
py -3.12 -m venv .venv || py -3 -m venv .venv || exit /b 1
.venv\Scripts\python -m pip install --upgrade pip || exit /b 1
.venv\Scripts\python -m pip install -r requirements.txt || exit /b 1
.venv\Scripts\python -m playwright install chromium || exit /b 1
pause
