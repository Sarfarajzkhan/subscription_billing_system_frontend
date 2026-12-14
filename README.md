<h1 align="center">💳 Subscript – Subscription Billing Dashboard (Frontend)</h1>

<p align="center">
  Angular 20 web app for a SaaS subscription billing platform: plans, subscriptions, invoices, payments, metered usage, discounts, support tickets and finance reports, with role-based dashboards.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-20-DD0031?style=flat-square&logo=angular&logoColor=white" />
  <img src="https://img.shields.io/badge/Nx-monorepo-143055?style=flat-square&logo=nx&logoColor=white" />
  <img src="https://img.shields.io/badge/Angular%20Material-UI-3F51B5?style=flat-square" />
  <img src="https://img.shields.io/badge/ngx--charts-Charts-FF6F00?style=flat-square" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Jest-tests-C21325?style=flat-square&logo=jest&logoColor=white" />
  <img src="https://img.shields.io/badge/Vercel-deployed-000000?style=flat-square&logo=vercel&logoColor=white" />
</p>

## 🌐 Live Demo

| | Link |
|---|---|
| **Web app** | https://subscription-billing-system-fronten-eight.vercel.app |
| **Backend API docs (Swagger)** | https://subscription-billing-api-43be.onrender.com/swagger-ui.html |
| **Backend source (Spring Boot)** | https://github.com/Sarfarajzkhan/subscription_billing_system_backend |

Create an account on the **Register** page and sign in. The backend runs on a free tier and sleeps when idle, so the first request after a while can take about a minute.

---

## ✨ Features

- **Authentication:** register and login against the Spring Boot API; the JWT is stored and attached to every request by an HTTP interceptor
- **Role-based access:** `authGuard` protects the app and `roleGuard` limits each page to the roles that may use it (customer, product, finance, support, IT admin), matching the backend's security rules; the sidebar menu adapts to the signed-in role
- **Catalog:** manage SaaS services and subscription plans (monthly / annual pricing, trials)
- **Subscriptions:** subscribe, view and cancel subscriptions
- **Billing:** invoices, payments and payment methods
- **Metered usage:** usage tracking per meter plus a **usage simulator** to generate usage and see overage billing
- **Discounts:** coupon codes with validation
- **Support:** customers raise tickets; support staff list and update ticket status
- **Dashboard and reports:** MRR, ARR, revenue and subscription metrics with charts (ngx-charts)
- **Admin:** employee management and audit logs

## 🧱 Tech Stack

| Area | Technology |
|---|---|
| Framework | Angular 20 (standalone components, lazy-loaded routes) |
| Workspace | Nx 21 monorepo (app + feature/core/shared/layout libraries) |
| UI | Angular Material, ngx-charts |
| HTTP / Auth | HttpClient with JWT interceptor, route guards |
| Testing | Jest |
| Hosting | Vercel (static SPA with rewrites to `index.html`) |
| Backend | Spring Boot 3 / Java 21 REST API with MySQL ([repo](https://github.com/Sarfarajzkhan/subscription_billing_system_backend)) |

## 📁 Project Structure

```
apps/
└── dashboard/                 # The Angular application (routes, app config, environments)
libs/
├── core/                      # Auth service, guards, JWT interceptor, models, API services, config
├── features/                  # One library per feature page
│   ├── auth  dashboard  plans  services  subscriptions  invoices  payments
│   ├── usage  discounts  support  employees  audit-logs  reports  profile
├── layout/                    # Dashboard shell, header, sidebar, footer
└── shared/                    # Reusable UI components and constants
```

## 🚀 Getting Started

**Prerequisites:** Node.js 20+ and the [backend](https://github.com/Sarfarajzkhan/subscription_billing_system_backend) running on `http://localhost:8083`.

```bash
git clone https://github.com/Sarfarajzkhan/subscription_billing_system_frontend.git
cd subscription_billing_system_frontend
npm ci
npx nx serve dashboard        # http://localhost:4200
```

| Command | What it does |
|---|---|
| `npx nx serve dashboard` | Dev server with live reload |
| `npx nx build dashboard --configuration=production` | Production build in `dist/apps/dashboard/browser` |
| `npx nx test <project>` | Unit tests with Jest |
| `npx nx lint <project>` | Lint |
| `npx nx graph` | Visualise the workspace dependency graph |

### API URL

- Development: `apps/dashboard/src/environments/environment.ts` (`http://localhost:8083/api`)
- Production: `apps/dashboard/src/environments/environment.prod.ts` (the deployed Render API)

## ☁️ Deployment (Vercel)

`vercel.json` holds the build settings, so importing the repo on Vercel needs no manual configuration:

- Install: `npm ci`
- Build: `npx nx build dashboard --configuration=production`
- Output: `dist/apps/dashboard/browser`
- Rewrites every path to `index.html` so Angular routes work on refresh

The backend must allow the site's origin through its `CORS_ORIGINS` setting.

---

<p align="center">Developed by <b>Sarfaraj Khan</b></p>
