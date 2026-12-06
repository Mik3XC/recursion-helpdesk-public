#Requires -Version 7.1
[CmdletBinding()]
param()

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$pendingPaths = @(
    'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Component Based Servicing\RebootPending',
    'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\WindowsUpdate\Auto Update\RebootRequired'
)
$pendingSignals = foreach ($path in $pendingPaths) {
    [ordered]@{ path = $path; present = Test-Path -LiteralPath $path }
}
$interactiveUsers = @(Get-CimInstance -ClassName Win32_LoggedOnUser -ErrorAction SilentlyContinue).Count

[ordered]@{
    schema_version = '1.0'
    observation = 'windows.restart-readiness'
    collected_at_utc = [DateTime]::UtcNow.ToString('o')
    pending_reboot = [bool]($pendingSignals.present -contains $true)
    pending_signals = $pendingSignals
    logged_on_session_links = $interactiveUsers
} | ConvertTo-Json -Depth 6 -Compress
