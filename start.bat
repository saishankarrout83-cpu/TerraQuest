@echo off
title TerraQuest — Global Problem Tracker
cd /d "%~dp0"
echo Starting TerraQuest on http://127.0.0.1:8080 ...
python server.py
pause
