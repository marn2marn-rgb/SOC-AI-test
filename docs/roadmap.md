# AI-SOC Workflow

## Scenario

Ransomware attack simulation.

---

# Workflow Stages

## Stage 1 - Alert Detection

Agent:
Alert Agent

Actions:
- Detect abnormal encryption
- Detect suspicious process
- Trigger alert

Risk:
85

---

## Stage 2 - Threat Analysis

Agent:
Threat Agent

Actions:
- ATT&CK mapping
- IOC extraction
- IP reputation analysis

ATT&CK:
T1486

IOC:
45.88.xx.xx

Risk:
90

---

## Stage 3 - AI Decision

Agent:
Decision Agent

Actions:
- AI evaluates severity
- Determine automated response

Decision:
Critical Threat

---

## Stage 4 - Automated Response

Agent:
Response Agent

Actions:
- Kill process
- Block IOC
- Isolate host
- Disable outbound traffic

Risk:
45

---

## Stage 5 - Incident Report

Agent:
Report Agent

Actions:
- Generate report
- Archive incident
- Reset system

Risk:
15