@echo off
setlocal
cd /d "%~dp0"
if exist "%LOCALAPPDATA%\Programs\node-v24.22.3-win-x64\node.exe" set "PATH=%LOCALAPPDATA%\Programs\node-v24.22.3-win-x64;%PATH%"
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Node.js is required. See README.md.
  pause
  exit /b 1
)
if exist ".output\server\index.mjs" (
  set "HOST=127.0.0.1"
  set "PORT=3000"
  echo Open http://127.0.0.1:3000 in your browser.
  node.exe ".output\server\index.mjs"
) else if exist "node_modules\nuxt\bin\nuxt.mjs" (
  echo Open http://127.0.0.1:3000 in your browser.
  node.exe "node_modules\nuxt\bin\nuxt.mjs" dev --host 127.0.0.1 --port 3000
) else (
  echo Extract the complete WorkFlow archive or see README.md for source setup.
  pause
  exit /b 1
)
set "RESULT=%ERRORLEVEL%"
if not "%RESULT%"=="0" pause
exit /b %RESULT%
