observe_windows_winget_readiness:
  cmd.script:
    - source: salt://recursion/windows/scripts/Observe-WinGetReadiness.ps1
    - shell: pwsh
    - timeout: 180
    - env:
        POWERSHELL_TELEMETRY_OPTOUT: '1'
