#Requires -Version 7.1
[CmdletBinding(SupportsShouldProcess, ConfirmImpact = 'High')]
param(
    [Parameter(Mandatory)]
    [ValidatePattern('^[A-Za-z0-9.-]+$')]
    [string]$MasterHost,

    [Parameter(Mandatory)]
    [ValidatePattern('^[A-Za-z0-9._-]+$')]
    [string]$MinionId,

    [string]$InstallerPath = '.\Salt-Minion-3008.2-Py3-AMD64-Setup.exe'
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

if (-not (Test-Path -LiteralPath $InstallerPath -PathType Leaf)) {
    throw "Place the vendor-verified Salt 3008.2 installer at: $InstallerPath"
}

$installer = (Resolve-Path -LiteralPath $InstallerPath).Path
$arguments = @('/S', "/master=$MasterHost", "/minion-name=$MinionId", '/start-minion=0')

if ($PSCmdlet.ShouldProcess($env:COMPUTERNAME, 'Install a stopped Salt minion for lab enrollment')) {
    $process = Start-Process -FilePath $installer -ArgumentList $arguments -Wait -PassThru
    if ($process.ExitCode -ne 0) {
        throw "Salt minion installer exited with code $($process.ExitCode)."
    }
    Write-Output 'Installation completed with the minion stopped. Review and accept its key on the lab master before starting the service.'
}
