# OWASP Top 10:2025 Notes

The OWASP Top 10 is a standard awareness document for developers and security teams focused on the most critical web application security risks.

## Top 10 categories

1. **A01:2025 - Broken Access Control**  
   Users can access resources or actions outside their intended permissions.

2. **A02:2025 - Security Misconfiguration**  
   Unsafe defaults, unnecessary services, verbose errors, weak cloud permissions, or incorrect headers create exposure.

3. **A03:2025 - Software Supply Chain Failures**  
   Risk introduced through third-party packages, libraries, build pipelines, or compromised dependencies.

4. **A04:2025 - Cryptographic Failures**  
   Weak encryption, bad key handling, missing transport security, or exposed sensitive data.

5. **A05:2025 - Injection**  
   Untrusted input reaches interpreters or query layers, leading to SQL injection, command injection, and related issues.

6. **A06:2025 - Insecure Design**  
   Security was not designed into the application, making implementation fixes insufficient.

7. **A07:2025 - Authentication Failures**  
   Weak authentication logic, poor password controls, missing MFA, or weak session handling.

8. **A08:2025 - Software or Data Integrity Failures**  
   Untrusted updates, insecure CI/CD flows, or lack of integrity checks can allow tampering.

9. **A09:2025 - Security Logging and Alerting Failures**  
   Inadequate visibility delays detection, response, and forensic analysis.

10. **A10:2025 - Mishandling of Exceptional Conditions**  
    Unsafe error handling and failure conditions can be abused to expose internals or disrupt service.

## How to use this list

- Use it as a prioritization framework, not a complete testing standard.
- Map each category to architecture, code, dependencies, and deployment settings.
- Use it during design reviews, code reviews, testing, and remediation planning.
