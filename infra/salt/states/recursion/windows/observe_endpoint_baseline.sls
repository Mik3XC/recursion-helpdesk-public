observe_windows_endpoint_baseline:
  cmd.script:
    - source: salt://recursion/windows/scripts/Observe-EndpointBaseline.ps1
    - shell: pwsh
    - timeout: 120
    - env:
        POWERSHELL_TELEMETRY_OPTOUT: '1'
