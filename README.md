# SocialPulse Analytics — GitHub Pages

A static informational website and an offline synthetic data demo. No build, dependencies, tracking code, backend, passwords or tokens.

## Deploy
Create a NEW public GitHub repository named `socialpulse-pages`, or `OWNER.github.io` for a root user/organization site. Use a separate repository from the private Actor implementation. Review the website text, contact details, controller identity, retention practices and provider links before publishing.
Upload these files (including folders and .nojekyll) into its root. In Settings > Pages > Build and deployment, choose Deploy from a branch, main, /(root), then Save.
For a project repository the URL is https://OWNER.github.io/socialpulse-pages/; for a user site it is https://OWNER.github.io/. All paths in the site are relative. Replace OWNER with the actual account or organization.
The site is an informational project showcase, not commercial checkout or hosted SaaS. Keep the Actor private until the authorized production workflow and use case have been reviewed.

## Local preview
`python3 -m http.server 8000` then open http://localhost:8000
