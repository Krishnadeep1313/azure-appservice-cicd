# 🚀 Secretless Node.js CI/CD Pipeline on Azure Container Apps
☁️ Azure | 🏗️ Terraform | 🐳 Docker | 🔐 Entra ID OIDC | 🤖 GitHub Actions

Automated containerized Node.js web application deployment to **Microsoft Azure Container Apps** using **Terraform (IaC)**, **Docker**, **GitHub Container Registry (`ghcr.io`)**, and **GitHub Actions**. This project demonstrates moving from manual cloud configuration to a fully automated, passwordless CI/CD workflow where every push to the `main` branch builds an immutable container image and rolls out a live revision automatically.

---

## 📌 Overview

This lab provisions serverless container infrastructure declaratively with Terraform and automates application delivery using GitHub Actions and OpenID Connect (OIDC) Workload Identity Federation—eliminating stored client secrets completely.

**Project Goals:**
- Provision Azure Container Apps infrastructure declaratively using **Terraform**
- Package a Node.js Express application into a lightweight `node:20-alpine` **Docker** image
- Implement **zero-secret authentication** between GitHub Actions and Azure via **Microsoft Entra ID OIDC**
- Publish commit-tagged images to **GitHub Container Registry (`ghcr.io`)**
- Automate zero-downtime revision updates on every push to `main`

---

## 🏗️ Architecture Diagram

![Secretless Node.js CI/CD Pipeline Architecture](./architecture-diagram.png)

**How It Works:**
- `main.tf` provisions and tracks the Azure Resource Group, Container Apps Environment, and Container App declaratively.
- `Dockerfile` and `index.js` package the Express runtime and UI into a portable `node:20-alpine` container image.
- `.github/workflows/deploy.yml` builds and pushes the image to `ghcr.io`, authenticates via Entra ID OIDC, and updates `ca-krish-webapp-cicd` on every push to `main`.

---

## ⚙️ Tech Stack

- **Microsoft Azure Container Apps** (Serverless Consumption Plan)
- **Terraform** (Infrastructure as Code)
- **Docker** (`node:20-alpine`)
- **GitHub Container Registry (`ghcr.io`)**
- **GitHub Actions** (CI/CD Automation)
- **Microsoft Entra ID OIDC** (Workload Identity Federation)
- **Node.js & Express**

---

## 🏗️ Part 1 — Infrastructure Provisioning with Terraform

Before automating application deployments, the underlying cloud environment was provisioned declaratively in `canadacentral`:

1. Created Resource Group **`rg-krish-webapp-cicd`**
2. Provisioned Container Apps Environment **`cae-krish-webapp-cicd`**
3. Deployed Container App **`ca-krish-webapp-cicd`** with external HTTPS ingress on port `80`
4. Verified the baseline public endpoint

> **Architecture Decision:** Pivoted from dedicated VM-backed Azure App Service plans to **Azure Container Apps (Consumption)** to bypass regional 0-instance VM quota restrictions while gaining built-in container revision management and dynamic scaling.

---

## 🔐 Part 2 — Secretless Authorization Setup (Entra ID OIDC)

Instead of storing long-lived service principal passwords (`AZURE_CLIENT_SECRET`), authentication is secured using **OpenID Connect (OIDC) Workload Identity Federation**:

- **Entra ID App Registration:** `github-oidc-appservice` (assigned `Contributor` RBAC permissions)
- **Federated Credential Subject:** `repo:Krishnadeep1313@316741832/azure-appservice-cicd@1493974176:ref:refs/heads/main`
- **GitHub Actions Repository Secrets (Non-Secret Identifiers Only):**
  - `AZURE_CLIENT_ID`
  - `AZURE_TENANT_ID`
  - `AZURE_SUBSCRIPTION_ID`

At runtime, GitHub Actions mints a single-use JSON Web Token (JWT) scoped strictly to the `main` branch and exchanges it with Entra ID for a short-lived Azure access token—leaving zero static credentials stored in GitHub.

---

## 🤖 Part 3 — CI/CD Pipeline Integration

**Workflow Location:** `.github/workflows/deploy.yml`

**Trigger:** `Push → main` branch

**What the Pipeline Does:**
1. Checks out the repository code (`actions/checkout@v4`)
2. Logs in to `ghcr.io` and builds the Docker image tagged with `${{ github.sha }}` for 1:1 commit traceability
3. Pushes the immutable image to GitHub Container Registry
4. Authenticates to Azure passwordlessly via `azure/login@v2` using Entra ID OIDC
5. Runs `az containerapp update` to roll out a new live revision on `ca-krish-webapp-cicd`

---

## 🧪 Part 4 — Testing & Live Validation

To validate end-to-end automation, the default Express endpoint in `index.js` was replaced with a custom emerald **Avengers: Doomsday (December 18, 2026)** live countdown UI alongside a `/health` JSON status route.

**Test Process:**

```bash
git add .
git commit -m "Update live Doomsday countdown via CI/CD"
git push origin main
```

**After Pushing:**
1. GitHub Actions triggers automatically on the `main` push.
2. Docker builds the updated Node.js image and publishes it to `ghcr.io`.
3. Azure Container Apps pulls the new public image and activates the updated revision with zero manual portal steps.

---

## 🌐 Live Website

👉 **[Check Out the Live Container App!](https://ca-krish-webapp-cicd.calmhill-82a7a18f.canadacentral.azurecontainerapps.io)**  
🩺 **Health Check Endpoint:** `https://ca-krish-webapp-cicd.calmhill-82a7a18f.canadacentral.azurecontainerapps.io/health`

---

## 👨🏽‍💻 Author

**Krishnadeep Chudasama**  
Cloud | Infrastructure | DevOps & Automation  
- **GitHub:** [https://github.com/Krishnadeep1313](https://github.com/Krishnadeep1313)
- **Repository:** [https://github.com/Krishnadeep1313/azure-appservice-cicd](https://github.com/Krishnadeep1313/azure-appservice-cicd)
