# Installation

Run npm ci, then npm run dev for standalone use. Start npx convex dev for the configured local Convex deployment.

For Forge, use docs/ATLASSIAN_INTEGRATIONS.md. Build with npm run build:forge, authenticate with forge login, register with forge register, validate with forge lint, deploy with forge deploy -e production, and install with forge install --site YOUR-SITE.atlassian.net --product jira -e production. Keep the assigned app ID.

In the developer console open Distribution and select Sharing for external sites. Copy the actual installation link and test it as an administrator on a separate authorized site. Marketplace submission can disable sharing by installation link, so preserve a separate unlicensed judge build where required.

https://developer.atlassian.com/platform/forge/distribute-your-apps/
