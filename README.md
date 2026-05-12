# Email Dashboard Module

Part of the **NHQ Master Utility** — Customer Care Analytics Platform for Reliance Retailer One Electronics.

## Overview

A comprehensive email queue analytics dashboard with **8 sub-dashboards** providing real-time and historical insights into email operations across all queues.

---

## Sub-Dashboards

| Tab | File | Description |
|-----|------|-------------|
| **ED1 — Overview** | `ED1_Overview.tsx` | KPI snapshot: Total Emails, Actioned, Pending, Resolved, SLA Met %, AHT, Fresh/Repeat |
| **ED2 — Live Queue Monitor** | `ED2_LiveQueueMonitor.tsx` | Real-time queue pending counts, agent availability, auto-refreshes every 30s |
| **ED3 — Live Agent Monitor** | `ED3_LiveAgentMonitor.tsx` | Per-agent live status, login hours, break reason, assignments |
| **ED4 — Queue Performance** | `ED4_QueuePerformance.tsx` | Queue-level metrics: Received, Actioned, Unanswered, SLA compliance |
| **ED5 — Agent Performance** | `ED5_AgentPerformance.tsx` | Agent productivity: Assigned, Resolved, AHT, Resolution Rate |
| **ED6 — Volume & Category** | `ED6_VolumeCategory.tsx` | Queue volume table + stacked bar chart for email category breakdown |
| **ED7 — Daily Email Flow** | `ED7_DailyEmailFlow.tsx` | Trend charts for 7D / 30D / 90D email received vs resolved |
| **ED8 — Break Report** | `ED8_BreakReport.tsx` | Agent break tracking: Tea, Lunch, Productive, Bio, Break % |

---

## Repository Structure

```
src/
├── pages/
│   └── EmailDashboard/
│       ├── EmailDashboardPage.tsx     # Tab navigation wrapper
│       ├── ED1_Overview.tsx
│       ├── ED2_LiveQueueMonitor.tsx
│       ├── ED3_LiveAgentMonitor.tsx
│       ├── ED4_QueuePerformance.tsx
│       ├── ED5_AgentPerformance.tsx
│       ├── ED6_VolumeCategory.tsx
│       ├── ED7_DailyEmailFlow.tsx
│       └── ED8_BreakReport.tsx
├── data/
│   └── emailDashboard.mock.ts         # All mock data for all 8 dashboards
└── components/
    └── charts/
        ├── AreaChartWidget.tsx        # Used by ED7 (trend chart)
        └── BarChartWidget.tsx         # Used by ED1, ED5 (bar charts)

docs/
└── Email_Dashboard_Field_Dictionary.xlsx   # Field definitions, calculations & sample data
```

---

## Email Queues Covered

- Customer Support resQ
- BM Bade
- CS Head
- Social Media
- Management
- Dealer Support

---

## Field Dictionary

The `docs/Email_Dashboard_Field_Dictionary.xlsx` file contains detailed definitions for every field across all 8 dashboards:

- **Field Name** — code/variable name
- **Display Label** — label shown in UI
- **Meaning / Definition** — what the field represents
- **Calculation / Formula** — how the value is computed
- **Sample Value** — representative data point
- **Data Type** — Integer / Decimal / Percentage / Duration / Enum / String
- **Source System** — Email CRM / ACD / HR System / Calculated

---

## Tech Stack

- **React 18 + TypeScript**
- **Tailwind CSS** — brand: deep blue `#1a237e`, amber `#f59e0b`
- **Custom SVG Charts** — no external chart library dependency
- **Mock Data Layer** — swap `emailDashboard.mock.ts` with real API calls

---

## Live Prototype

[NHQ Master Utility — GitHub Pages](https://rilabhilashasolkar.github.io/Customer-Care-Master-Utility/)
