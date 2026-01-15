@echo off
start cmd /k "python backend\flask_server.py"
timeout /t 2
start cmd /k "cd backend && node server.js"
echo Servidores iniciados. Agora abra frontend\index.html no navegador!
pause