# PowerShell 7. Requires the Termark desktop app and CLI.
param(
    [Parameter(Position=0)]
    [ValidateSet('on', 'off', 'status')]
    [string]$Action = 'status'
)
$ErrorActionPreference = 'Stop'
$actionName = $Action.ToLowerInvariant()
$result = termark exec L4qVSrmvQqjNtHim "/usr/local/bin/tokencc $actionName" | ConvertFrom-Json
if ($result.output) { Write-Output $result.output.TrimEnd() }
if ($LASTEXITCODE -ne 0 -or $null -eq $result -or $result.exitCode -ne 0) {
    throw "Termark failed to run tokencc $actionName. Check the connection and site prerequisites."
}
