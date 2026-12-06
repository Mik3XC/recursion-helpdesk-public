#Requires -Version 7.1
[CmdletBinding()]
param()

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$winget = Get-Command -Name winget.exe -ErrorAction SilentlyContinue
$version = if ($winget) { (& $winget.Source --version 2>$null | Select-Object -First 1) } else { $null }

[ordered]@{
    schema_version = '1.0'
    observation = 'windows.winget-readiness'
    collected_at_utc = [DateTime]::UtcNow.ToString('o')
    available = [bool]$winget
    command_path = if ($winget) { $winget.Source } else { $null }
    version = $version
    process_architecture = [System.Runtime.InteropServices.RuntimeInformation]::ProcessArchitecture.ToString()
} | ConvertTo-Json -Depth 4 -Compress
