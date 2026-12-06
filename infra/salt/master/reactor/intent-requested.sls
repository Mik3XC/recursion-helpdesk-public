{# The event is deliberately restricted to an opaque reference. #}
{% set request_ref = data.get('request_ref', '') %}

dispatch_recursion_intent:
  runner.recursion_intent.dispatch:
    - request_ref: {{ request_ref | json }}
