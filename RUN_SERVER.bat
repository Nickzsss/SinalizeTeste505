@echo off
:: LIBRAS Translator - Server Startup Script
:: ==========================================

echo.
echo ================================================
echo  LIBRAS Translator - Servidor Node.js + SQLite
echo ================================================
echo.

:: Check if npm exists
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: npm nao foi encontrado!
    echo Por favor, instale Node.js de https://nodejs.org
    echo.
    pause
    exit /b 1
)

:: Check if node_modules exists, if not install dependencies
if not exist "node_modules" (
    echo.
    echo ^> Instalando dependencias (primeira vez)...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Falha ao instalar dependencias!
        pause
        exit /b 1
    )
)

:: Start server
echo.
echo ^> Iniciando servidor...
echo.
echo ================================================
echo  Servidor rodando em http://localhost:3000
echo ================================================
echo.
echo Abra seu navegador e acesse:
echo   http://localhost:3000
echo   ou
echo   http://localhost:3000/index.html
echo.
echo Pressione Ctrl+C para parar o servidor
echo.

call npm start

pause
