#Requires -Version 7.1
[CmdletBinding()]
param()

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$os = Get-CimInstance -ClassName Win32_OperatingSystem
$systemDrive = Get-CimInstance -ClassName Win32_LogicalDisk -Filter "DeviceID='$($env:SystemDrive)'"
$bootTime = $os.LastBootUpTime

[ordered]@{
    schema_version = '1.0'
    observation = 'windows.endpoint-baseline'
    collected_at_utc = [DateTime]::UtcNow.ToString('o')
    computer_name = $env:COMPUTERNAME
    os_caption = $os.Caption
    os_version = $os.Version
    architecture = $os.OSArchitecture
    last_boot_utc = $bootTime.ToUniversalTime().ToString('o')
    uptime_hours = [Math]::Round(((Get-Date) - $bootTime).TotalHours, 2)
    system_drive_free_gb = [Math]::Round($systemDrive.FreeSpace / 1GB, 2)
    system_drive_size_gb = [Math]::Round($systemDrive.Size / 1GB, 2)
} | ConvertTo-Json -Depth 4 -Compress
