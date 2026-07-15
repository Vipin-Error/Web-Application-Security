# Security Assessment Methodology

This document presents a simple and practical workflow for assessing web application security.

## Phase 1: Reconnaissance

- Identify application scope, entry points, roles, and exposed endpoints.
- List web pages, APIs, forms, file upload features, and authentication flows.
- Note technologies, frameworks, and third-party integrations.

## Phase 2: Threat Modeling

- Identify assets such as credentials, tokens, user data, admin actions, and payment functions.
- Define possible attackers, misuse cases, and trust boundaries.
- Prioritize high-impact abuse paths.

## Phase 3: Manual Review

- Test input fields for validation issues.
- Check role-based access control.
- Review authentication, password reset, session handling, and logout behavior.
- Evaluate file upload, business logic, and error handling.

## Phase 4: Automated Testing

- Use safe scanners for baseline findings.
- Check dependencies and known vulnerabilities.
- Validate headers, TLS posture, and cookie flags.

## Phase 5: Remediation

- Classify findings by severity and exploitability.
- Fix root causes, not just symptoms.
- Retest after remediation.

## Phase 6: Reporting

A good report should include:

- Executive summary
- Scope
- Methodology
- Findings with impact and evidence
- Risk ratings
- Remediation guidance
- Final conclusion and residual risk
