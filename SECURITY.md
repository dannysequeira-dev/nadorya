# Security policy

NADORYA is pre-alpha. No production deployment or supported release is currently promised.

## Report a vulnerability

Please use GitHub's private vulnerability reporting feature under the repository Security tab when available. If it is unavailable, contact a maintainer privately through a contact method listed on their GitHub profile. Do not disclose secrets, exploit details, user data, or private project contents in public issues.

Include the affected commit/version, a concise description, impact, and safe reproduction steps using synthetic data. Allow time for investigation and remediation before public disclosure.

## Security boundaries

- The public code repository is separate from private deployed instances and databases.
- The foundation exposes an unauthenticated liveness endpoint only. Bind local services to loopback and do not expose them to the public internet.
- Never commit OAuth credentials, access tokens, .env files, production data or CI secrets.
- Future agent credentials will be scoped, revocable, audited and distinct from personal credentials.
- Public pull-request CI must use read-only repository permissions, synthetic test data and no production credentials. Do not run untrusted PR code in privileged workflows.

## Supported branches

The main development branch is the current target for fixes. A supported-release policy will be established before the first stable release.
