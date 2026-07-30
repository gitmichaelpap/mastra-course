# 🤖 Mastra AI Tutorial & Agentic Showcase

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Mastra AI](https://img.shields.io/badge/Mastra_AI-Framework-6366F1?style=for-the-badge&logo=ai&logoColor=white)](https://mastra.ai/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.style=for-the-badge)](LICENSE)

> A hands-on tutorial and implementation guide demonstrating **Autonomous AI Agents**, **Multi-step Workflows**, **MCP (Model Context Protocol)** integrations, and **Evaluation Scorers** using the [Mastra AI](https://mastra.ai/) framework.

---

## 🌟 Features & AI Capabilities

This repository showcases practical AI Engineering concepts:

* **🤖 Theme Park Agent (`ThemeParkAgent`):**
  * Queries real-time queue wait times (`queue-times-tool`).
  * Searches park information and scrapes web pages via Firecrawl MCP (`firecrawl-mcp`).
  * Simulates ticket purchases and payment charging (`mock-charge-tool`).
* **🌦️ Weather Agent (`WeatherAgent`):**
  * Provides real-time weather metrics and forecasts using external APIs (`weather-tool`).
* **🔄 Autonomous Workflows:**
  * **Simulate Ticket Purchase Workflow:** Step-by-step orchestrations for user intent, park availability, and payment processing.
  * **Weather Forecast Workflow:** Structured multi-step data pipelines.
* **📊 Observability & Scorers:**
  * Automated evaluation scorers (`weather-scorer.ts`) powered by `@mastra/evals`.
  * Embedded DuckDB & LibSQL memory storage for state management and telemetry.

---

## 🏗️ Architecture & Project Structure

```text
mastra-tutorial/
├── .agents/                    # Agent configurations & metadata
├── src/
│   └── mastra/
│       ├── agents/             # Autonomous AI Agents
│       │   ├── theme-park-agent.ts
│       │   └── weather-agent.ts
│       ├── tools/              # Custom AI Tools & APIs
│       │   ├── find-park-tools.ts
│       │   ├── mock-charge-tool.ts
│       │   ├── queue-times-tool.ts
│       │   ├── scrape-park-page-tool.ts
│       │   └── weather-tool.ts
│       ├── workflows/          # Multi-step Orchestrations
│       │   ├── simulate-ticket-purchase-workflow.ts
│       │   └── weather-workflow.ts
│       ├── mcp/                # Model Context Protocol Integrations
│       │   └── firecrawl-mcp.ts
│       └── scorers/            # LLM Evaluation Metrics
│           └── weather-scorer.ts
├── Dockerfile                  # Container build instructions
├── docker-compose.yml          # Traefik & Docker orchestration
└── README.md
```

---

## 🚀 Quick Start & Local Setup

### Prerequisites

* **Node.js:** `>= 22.13.0`
* **npm:** `>= 10.0.0`

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/gitmichaelpap/mastra-tutorial.git
   cd mastra-tutorial
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   FIRECRAWL_API_KEY=your_firecrawl_api_key_here # Optional
   ```

4. **Launch Mastra Studio & API Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:4111` to test agents and workflows interactively in **Mastra Studio**.

---

## 🐳 Docker & Traefik Production Deployment

This project includes a complete Docker setup configured to run seamlessly with Traefik reverse proxy and HTTPS.

### Deploying with Docker Compose

```bash
docker compose up -d --build
```

Access the live instance at: **`https://mastra.vertex3.cloud`**

---

## 👨‍💻 Author

**Michael Pacheco**  
*Full-Stack Software Engineer & AI Product Engineer*  
* [GitHub](https://github.com/gitmichaelpap)
* [LinkedIn](https://www.linkedin.com/in/michael-pacheco-a-p/)

---

## 📄 License

This project is open-source under the [ISC License](LICENSE).