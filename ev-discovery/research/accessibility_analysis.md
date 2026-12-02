# Accessibility Analysis

Physical accessibility is not equivalent to a charger having an accessibility flag. Guidance identifies cable weight, reach distance, inlet position, curb and surface conditions, bollards, parking geometry, payment terminal reach, signage, lighting, and pedestrian access (SRC-039–040). A customer may need a structured profile rather than a universal label.

Digital accessibility also affects charging success. OBS-003 reports an app startup failure tied to text-size settings. Any OEM-integrated feature should support scalable text, clear status, non-color error communication, keyboard/screen-reader compatibility where relevant, and a non-app fallback for emergency or payment flows.

Recommendation: treat missing accessibility metadata as `unknown`, never as `accessible` or `inaccessible`. Validate with disabled drivers and site audits before offering recommendations.
