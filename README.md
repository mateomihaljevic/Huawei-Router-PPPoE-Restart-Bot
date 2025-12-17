# Huawei Router PPPoE Restart Bot

A Node.js + Playwright automation script that logs into a Huawei router admin panel
and safely restarts the PPPoE connection.

## ⚠️ Disclaimer
This project is intended **only for routers you own or have explicit permission to manage**.
Do NOT use this script on networks or devices you do not own.

## 🚀 Features
- Automated login to Huawei router
- Navigation to Internet / WAN section
- PPPoE restart via admin UI
- Secure credentials via environment variables
- Built with Playwright (Chromium)

## 🛠️ Requirements
- Node.js (LTS recommended)
- Huawei router with web admin panel
- Local network access to router

## 📦 Installation

```bash
npm install
npx playwright install


🔐 Environment Variables
Create a .env file in the project root and paste this. Need to change ADMIN and YOUR_PASSWORD with your real router credentials
ROUTER_URL=http://192.168.2.1
ROUTER_USER=ADMIN
ROUTER_PASS=YOUR_PASSWORD

▶️ Usage
node pppoe-restart.js