$port = 8000
$ip = [System.Net.IPAddress]::Loopback
$listener = New-Object System.Net.Sockets.TcpListener($ip, $port)

try {
    $listener.Start()
} catch {
    $port = 8080
    $listener = New-Object System.Net.Sockets.TcpListener($ip, $port)
    $listener.Start()
}

Write-Host "Servidor de Windows ejecutandose en http://localhost:$port/"
Write-Host "Manten esta ventana abierta mientras usas la plataforma."
Write-Host "Presiona Ctrl+C para cerrar."

Start-Process "http://localhost:$port/index.html"

$buffer = New-Object byte[] 8192
while ($true) {
    if (-not $listener.Pending()) {
        Start-Sleep -Milliseconds 50
        continue
    }
    
    $client = $listener.AcceptTcpClient()
    $stream = $client.GetStream()
    if ($stream.DataAvailable) {
        $read = $stream.Read($buffer, 0, $buffer.Length)
        $requestData = [System.Text.Encoding]::UTF8.GetString($buffer, 0, $read)
        $lines = $requestData -split "`r`n"
        $firstLine = $lines[0]
        
        if ($firstLine -match "^GET\s+(/[^\s\?]*)\s+HTTP") {
            $path = $matches[1]
            $path = [uri]::UnescapeDataString($path)
            $path = $path.Replace("/", "\")
            if ($path -eq "\") { $path = "\index.html" }
            
            $currentDir = (Get-Item -Path ".\").FullName
            $fullPath = $currentDir + $path
            
            if (Test-Path $fullPath -PathType Leaf) {
                $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
                $contentType = "application/octet-stream"
                switch ($ext) {
                    ".html" { $contentType = "text/html; charset=utf-8" }
                    ".css"  { $contentType = "text/css; charset=utf-8" }
                    ".js"   { $contentType = "application/javascript; charset=utf-8" }
                    ".png"  { $contentType = "image/png" }
                }
                
                try {
                    $fileBytes = [System.IO.File]::ReadAllBytes($fullPath)
                    $header = "HTTP/1.1 200 OK`r`nContent-Type: $contentType`r`nContent-Length: $($fileBytes.Length)`r`nConnection: close`r`n`r`n"
                    $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
                    $stream.Write($headerBytes, 0, $headerBytes.Length)
                    $stream.Write($fileBytes, 0, $fileBytes.Length)
                } catch {
                }
            } else {
                $header = "HTTP/1.1 404 Not Found`r`nContent-Length: 0`r`nConnection: close`r`n`r`n"
                $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
                try { $stream.Write($headerBytes, 0, $headerBytes.Length) } catch {}
            }
        }
    }
    try {
        $stream.Close()
        $client.Close()
    } catch {}
}
