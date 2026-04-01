# LibrasTradutor MVP - Iniciar Servidor (PowerShell)
# Se Python não estiver disponível, use este script

param(
    [int]$Port = 8000
)

$ScriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$Url = "http://localhost:$Port/index.html"

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  🤟 LibrasTradutor MVP - Servidor Local" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "✅ Iniciando servidor em: $Url" -ForegroundColor Green
Write-Host ""
Write-Host "💡 Dicas:" -ForegroundColor Yellow
Write-Host "   - Abra $Url no navegador" -ForegroundColor Gray
Write-Host "   - Pressione Ctrl+C para parar o servidor" -ForegroundColor Gray
Write-Host ""

# Try to open in browser
try {
    Start-Process $Url
    Write-Host "🌐 Abrindo navegador..." -ForegroundColor Green
} catch {
    Write-Host "⚠️  Não foi possível abrir o navegador automaticamente" -ForegroundColor Yellow
}

Write-Host ""

# Create HTTP listener
$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add("http://localhost:$Port/")

try {
    $Listener.Start()
    Write-Host "✅ Servidor aguardando conexões..." -ForegroundColor Green
    Write-Host "============================================================" -ForegroundColor Cyan
    Write-Host ""
    
    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        $Request = $Context.Request
        $Response = $Context.Response
        
        $RequestPath = $Request.RawUrl
        if ($RequestPath -eq "/") { $RequestPath = "/index.html" }
        
        $FilePath = Join-Path $ScriptPath $RequestPath.TrimStart("/")
        $FilePath = $FilePath.Replace("/", "\")
        
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] GET $($Request.RawUrl)" -ForegroundColor Gray
        
        if (Test-Path $FilePath -PathType Leaf) {
            $FileContent = [System.IO.File]::ReadAllBytes($FilePath)
            $Response.ContentLength64 = $FileContent.Length
            
            # Set content type
            $Extension = [System.IO.Path]::GetExtension($FilePath).ToLower()
            switch ($Extension) {
                ".html" { $Response.ContentType = "text/html; charset=utf-8" }
                ".css" { $Response.ContentType = "text/css; charset=utf-8" }
                ".js" { $Response.ContentType = "application/javascript; charset=utf-8" }
                ".json" { $Response.ContentType = "application/json; charset=utf-8" }
                ".png" { $Response.ContentType = "image/png" }
                ".jpg" { $Response.ContentType = "image/jpeg" }
                ".gif" { $Response.ContentType = "image/gif" }
                ".svg" { $Response.ContentType = "image/svg+xml; charset=utf-8" }
                default { $Response.ContentType = "application/octet-stream" }
            }
            
            $Response.OutputStream.Write($FileContent, 0, $FileContent.Length)
            $Response.StatusCode = 200
        } else {
            $Response.StatusCode = 404
            $Response.Close()
        }
        
        $Response.Close()
    }
} catch {
    Write-Host "❌ Erro: $_" -ForegroundColor Red
} finally {
    $Listener.Stop()
    $Listener.Close()
    Write-Host ""
    Write-Host "⏹️  Servidor parado." -ForegroundColor Yellow
}
