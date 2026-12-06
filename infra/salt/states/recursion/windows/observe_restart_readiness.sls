observe_windows_restart_readiness:
  cmd.script:
    - source: salt://recursion/windows/scripts/Observe-RestartReadiness.ps1
    - shell: pwsh
    - timeout: 120
    - env:
        POWERSHELL_TELEMETRY_OPTOUT: '1'
