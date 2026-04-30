@echo off
title House Purchase Monitor - Avvio

echo Avvio backend...
start cmd /k "cd backend && npm start"

echo Avvio frontend...
start cmd /k "cd frontend && npm run dev"

echo Tutto avviato.
