$ErrorActionPreference = "SilentlyContinue"

$Port = 3000
$Lines = netstat -ano | Select-String ":$Port"
$Pids = @()

foreach ($Line in $Lines) {
  $Text = $Line.ToString().Trim()
  if ($Text -match "LISTENING\s+(\d+)$") {
    $Pids += [int]$Matches[1]
  }
}

$Pids = $Pids | Sort-Object -Unique

foreach ($ProcessId in $Pids) {
  if ($ProcessId -gt 0 -and $ProcessId -ne $PID) {
    Stop-Process -Id $ProcessId -Force
  }
}

if ($Pids.Count -gt 0) {
  Write-Host "MoneyFlow server stopped."
} else {
  Write-Host "No MoneyFlow server is running on port $Port."
}
