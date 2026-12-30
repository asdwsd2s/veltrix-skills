---
name: veltrix-conversion
description: "Review or improve sign-up, contact and booking flows, calls to action, validation feedback and conversion measurement."
---

# Conversion UX

## Trace the decision

Define one observable goal and the promise made by the entry button. Walk the journey from that button to a simulated confirmation. Use fake data and stub outgoing requests. Do not transmit live leads. Record any surprise cost, repeated field, unclear requirement or lost input.

## Remove friction

Map each field to a genuine fulfillment need. Keep required consents clear and optional choices reversible. Match the button label to the actual next step. Keep existing field keys and validation rules unless changing the contract is authorized. Preserve values on failure, focus the first actionable error and prevent duplicate submits during pending requests.

Test an empty form, malformed input, slow response, network failure followed by retry and success. On a phone check keyboard obstruction and whether the submit action remains reachable.

## Measure honestly

Describe the proposed change as a hypothesis. Define the denominator, completion event and guardrail such as error rate. Check that a mocked successful response records one completion without field contents. Report observed behavior separately from any unverified uplift.

## Regression exercise

Simulate a rejected request followed by a double-click on retry. Verify one successful mock request, one completion event and retained non-sensitive inputs. Never infer revenue from this check.
