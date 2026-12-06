#Requires -Version 7.1
[CmdletBinding()]
param()

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$serviceNames = @('wuauserv', 'bits', 'cryptsvc')
$services = foreach ($name in $serviceNames) {
    $service = Get-Service -Name $name -ErrorAction SilentlyContinue
    [ordered]@{
        name = $name
        present = [bool]$service
        status = if ($service) { $service.Status.ToString() } else { $null }
        start_type = if ($service) { $service.StartType.ToString() } else { $null }
    }
}

$policyPath = 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\WindowsUpdate'
$policy = Get-ItemProperty -Path $policyPath -ErrorAction SilentlyContinue

[ordered]@{
    schema_version = '1.0'
    observation = 'windows.update-readiness'
    collected_at_utc = [DateTime]::UtcNow.ToString('o')
    services = $services
    policy_key_present = [bool]$policy
    update_server_configured = [bool]($policy -and $policy.WUServer)
    update_service_url_present = [bool]($policy -and $policy.WUStatusServer)
} | ConvertTo-Json -Depth 6 -Compress
