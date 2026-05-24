# AI-SOC Architecture

## Project Overview

AI-SOC is an AI-driven Security Operations Center platform.

The system simulates and automates:

- Threat detection
- Threat analysis
- ATT&CK mapping
- IOC extraction
- AI decision making
- Automated response
- Incident reporting

The platform focuses on:

- AI Agent collaboration
- Automated SOAR workflow
- Real-time SOC visualization
- SSH-based incident response
- AI-powered threat reasoning

---

# System Architecture

Frontend:
- Next.js
- React
- TailwindCSS
- TypeScript

Backend:
- Python
- FastAPI (future)
- Claude API
- Paramiko SSH

---

# Core Modules

## Dashboard
Displays:
- Threat metrics
- Risk score
- Realtime logs
- Threat trends
- Agent status

---

## Workflow Engine

Workflow stages:

1. Alert Analysis
2. Threat Intelligence
3. AI Decision
4. Automated Response
5. Report Generation

---

## AI Agents

### Alert Agent
Detects abnormal activity.

### Threat Agent
Maps ATT&CK tactics and extracts IOC.

### Decision Agent
Evaluates risk and decides response.

### Response Agent
Executes:
- Kill process
- Block IOC
- Isolate host

### Report Agent
Generates incident reports.

---

# State Management

Global state managed by:
- SOC Context
- Workflow Context

All UI modules must sync with shared state.

---

# Future Integrations

- Claude API
- Linux audit logs
- SSH automation
- SIEM integration
- IOC intelligence feeds

---

# Deployment Target

- Ubuntu Server
- Docker deployment
- Nginx reverse proxy
- HTTPS support