@echo off
cd /d "%~dp0"
echo Starting Jyothika BR Portfolio...
echo Opening http://127.0.0.1:5173/ in your browser.
echo Keep this window open while viewing the website. Press Ctrl+C to stop.
echo.
node ".\node_modules\vite\bin\vite.js" --host 127.0.0.1 --port 5173 --open
pause
