param([ValidateRange(1, 65535)][int]$Port = 8123)
$ErrorActionPreference = 'Stop'

$python = $null
foreach ($candidate in (Get-Command python, py, python3 -All -CommandType Application -ErrorAction SilentlyContinue)) {
    # The uninstalled Microsoft Store alias opens the Store instead of Python.
    if ($candidate.Source -like "$env:LOCALAPPDATA\Microsoft\WindowsApps\*" -and
        (Get-Item -LiteralPath $candidate.Source).Length -eq 0) { continue }
    $pythonArgs = @()
    if ($candidate.Name -eq 'py.exe') { $pythonArgs += '-3' }
    try {
        $version = & $candidate.Source @pythonArgs --version 2>$null
        if ($LASTEXITCODE -eq 0 -and $version -match '^Python 3\.') {
            $python = $candidate
            break
        }
    } catch { }
}
if (-not $python) { throw 'Python 3 не найден. Установите Python 3 или запустите ручную команду из README.md.' }

# Serve this copy of RackLab, even when another copy is already running.
$probe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
try {
    $probe.Start()
} catch {
    $probe.Stop()
    $probe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)
    $probe.Start()
    $port = $probe.LocalEndpoint.Port
} finally {
    $probe.Stop()
}

$serverArgs = @($pythonArgs) + @('-m', 'http.server', "$port", '--bind', '127.0.0.1')
$server = Start-Process -FilePath $python.Source -ArgumentList $serverArgs -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -PassThru
$url = "http://127.0.0.1:$port/"

$ready = $false
for ($i = 0; $i -lt 40; $i++) {
    Start-Sleep -Milliseconds 125
    if ($server.HasExited) { break }
    try {
        $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 1
        if ($response.StatusCode -eq 200 -and $response.Content -match 'RackLab') { $ready = $true; break }
    } catch { }
}
if (-not $ready) {
    Stop-Process -Id $server.Id -ErrorAction SilentlyContinue
    throw 'Не удалось запустить локальный сервер RackLab.'
}

Write-Host "RackLab запущен: $url" -ForegroundColor Green
Write-Host 'Откройте этот адрес в боковом браузере Codex. Внешний браузер не запускается.'
Write-Host "PID локального сервера: $($server.Id)"
