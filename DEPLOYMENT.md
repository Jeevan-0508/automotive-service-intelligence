# Deployment instructions

This repository is designed for a static, buildless deployment.

## Local

Serve the `dist` directory with a static HTTP server and open `dist/index.html`. The case workflow uses browser-local storage and synthetic data only.

## Hosted

- The repository is public at `https://github.com/Jeevan-0508/automotive-service-intelligence`.
- The deployed site contains only the `dist` output and public/synthetic research artifacts.
- No credentials, vehicle commands, customer records, private employment material, or proprietary API access are required.
- Recheck `public_demo_manifest.md` and the accountability files before every release.
- Do not describe the site as production-ready, OEM-endorsed, or commercially validated.

## Release checks

1. Confirm the repository is public and anonymous clone/raw-file access works.
2. Scan the source for credentials and personal employment documents.
3. Open the public HTTPS URL in a fresh browser session.
4. Verify navigation, case capture, local save/retrieve, evidence handoff, export, deletion, and integrity status.
5. Test a narrow mobile viewport and inspect console errors.
