# CloudWise — Cloud Service Model & Cost Advisor

A beginner-friendly Cloud Computing project. **Student variant identifier: 26** (last two roll-number digits). It recommends IaaS/PaaS/SaaS and a deployment model, compares estimated monthly costs, and simulates auto-scaling for 24 hours.

## Features
- Service-model recommendation based on application type, user scale, data sensitivity and budget.
- Deployment-model recommendation: public, private or hybrid cloud.
- Monthly cost comparison for IaaS, PaaS and SaaS.
- 24-hour auto-scaling simulation with minimum/maximum instance limits and CPU threshold.
- Express backend with a `/health` endpoint.
- Responsive UI; no database or paid service required.

## Run locally
1. Install Node.js 18 or newer.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000`.
6. Check backend health at `http://localhost:3000/health`.

## Personal variant 26 — important pending verification
The project records the student's last-two-digit variant as **26** in the UI/API. The exact variant-specific input values or formulas cannot be derived from the short brief alone; they must be copied from the official CloudWise problem statement when it becomes available. Do not invent those values.

The rates in `public/app.js` are **sample placeholders**, not verified ABES Cloud prices. Before submission, replace `RATE_CARD` with the exact ABES Cloud rate card. Do not submit placeholder values as official prices. The app currently labels these values as samples to avoid misrepresentation.

## Deployment (free tier only)
This is a single Node/Express app, so deploy the repository as a **Web Service** on an approved free platform such as Render, if its current free tier supports your use. Build command: `npm install`. Start command: `npm start`. After deployment, verify both the homepage and `https://YOUR-DOMAIN/health`. Do not add a card, upgrade, or select a paid/pay-as-you-go plan. Free-tier availability and limits can change; confirm the platform's current terms before deploying.

## Architecture
Browser (HTML/CSS/JavaScript) → Express web server → `/health` API. `/api/info` reports the student variant identifier (26) and flags the rate card as a placeholder. The recommendation, cost and scaling calculations run in the browser; the server serves the application and exposes health status. The rate card is configurable in `public/app.js`.

## Suggested demo flow (2–3 minutes)
1. Show the dashboard and generate a service/deployment recommendation.
2. Change compute, storage and transfer values; explain the cost comparison.
3. Run the 24-hour scaling simulation; explain scale-out and scale-in.
4. Open `/health` and show the deployed URL.

## Before final submission checklist
- [ ] Obtain the official CloudWise problem statement.
- [ ] Apply the exact personal-variant values/formulas for roll-number suffix 26.
- [ ] Replace all sample rate-card values with official ABES Cloud rates.
- [ ] Test the recommendation, cost comparison, 24-hour scaling and `/health` endpoint.
- [ ] Deploy on an approved free tier only; never enter a payment card or upgrade.
- [ ] Add your own screenshots, architecture diagram, demo video and test instructions.

## AI declaration
If you use an AI assistant to understand, generate, or modify any part of this project, disclose the tool and the nature of its use in the declaration required by your faculty. Review and understand all code before submission.
