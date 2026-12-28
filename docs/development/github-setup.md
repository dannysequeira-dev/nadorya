# GitHub repository setup

After creating the public repository and pushing the foundation:

1. Confirm the default branch is main, the MIT license is detected, and all branding assets are committed.
2. Enable Dependabot alerts and security updates, private vulnerability reporting, and any available secret scanning/push protection.
3. Check Actions permissions: keep default workflow tokens read-only; require approval for external contributors as appropriate. Never expose deployment or production credentials to PR jobs.
4. After the first successful CI run, create a branch rule for main requiring the Foundation / all gates check before merging. Decide the review requirement according to the current number of maintainers; do not lock the only maintainer out of necessary maintenance.
5. Prevent force pushes and branch deletion. Keep status checks blocking when jobs fail or are cancelled.
6. Upload branding/assets/social/nadorya-social-dark.png as the repository social preview if desired.

No deployment pipeline, external service connection, or repository setting is changed automatically by this foundation package. Only synthetic test data belongs in the public repository.
