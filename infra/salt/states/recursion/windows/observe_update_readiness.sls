observe_windows_update_readiness:
  cmd.script:
    - source: salt://recursion/windows/scripts/Observe-WindowsUpdateReadiness.ps1
    - shell: pwsh
    - timeout: 180
    - env:
        POWERSHELL_TELEMETRY_OPTOUT: '1'
