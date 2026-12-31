@echo off
chcp 65001 >nul
title 海豹口语陪练 (SealSpeak PWA)
cd /d "%~dp0"
echo 正在启动海豹口语陪练本地服务器...
start "" "http://localhost:5173"
node server.mjs
pause
