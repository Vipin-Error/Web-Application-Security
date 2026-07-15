# Web Application Security Testing Checklist

## Authentication

- Are strong password policies enforced?
- Is multi-factor authentication supported where appropriate?
- Are password reset flows secure and time-bound?
- Are session cookies marked `HttpOnly`, `Secure`, and with appropriate `SameSite` settings?
- Is logout implemented correctly?

## Authorization

- Can users access admin functions without permission?
- Are direct object references protected?
- Are API endpoints enforcing server-side authorization?

## Input Handling

- Is server-side validation present?
- Is output encoding applied where needed?
- Are SQL, command, and template injection risks tested?
- Are file uploads validated by type, size, and content?

## Configuration

- Are debug settings disabled in production?
- Are secure headers configured?
- Are default credentials removed?
- Are unnecessary services and ports disabled?

## Data Protection

- Is sensitive data encrypted in transit?
- Is sensitive data exposure minimized?
- Are secrets excluded from source code and repositories?

## Logging and Monitoring

- Are security-relevant events logged?
- Are logs protected from tampering?
- Are alerts generated for suspicious activity?

## Operational Security

- Are dependencies updated and reviewed?
- Are backups protected and tested?
- Is incident response planning defined?
