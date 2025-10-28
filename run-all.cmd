@echo off
REM Runs both backend and frontend. Calls PowerShell with ExecutionPolicy bypass.
set SCRIPT_DIR=%~dp0
powershell -ExecutionPolicy Bypass -File "%SCRIPT_DIR%run-all.ps1"
