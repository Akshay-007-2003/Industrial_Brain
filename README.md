<div align="center">

<br />

<img src="https://img.shields.io/badge/IndustrialBrain-AI%20Knowledge%20Platform-14532d?style=for-the-badge&logo=lightning&logoColor=white" alt="IndustrialBrain" />

<h1>⚡ IndustrialBrain</h1>

<p><strong>The AI-powered knowledge and operations intelligence platform for heavy industry.</strong><br/>
Unify your plant documents, maintenance records, compliance requirements, and tribal knowledge — and query it all in plain English.</p>

<br />

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)](https://vite.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)

<br />

</div>

---

## 🚀 What is IndustrialBrain?

IndustrialBrain solves the _industrial knowledge gap_ — the costly problem where critical operational information is buried across dozens of disconnected systems: OEM manuals, P&IDs, inspection reports, regulatory documents, work orders, and the minds of engineers who are retiring.

> On average, _35% of work hours_ in a large plant are lost searching for information. IndustrialBrain brings it all into one intelligent platform.

---

## ✨ Key Features

| Module                        | Description                                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 📄 _Document Ingestion_       | Ingest PDFs, P&IDs, scanned forms, spreadsheets, and email archives. Auto-extract entities and index them.       |
| 🤖 _AI Copilot_               | RAG-powered conversational assistant with source citations and confidence scores. Ask anything about your plant. |
| 🔧 _Maintenance Intelligence_ | Fuse work order history, OEM manuals, and sensor data to predict failures and generate RCA reports.              |
| 🛡️ _Compliance Intelligence_  | Map regulatory requirements (Factory Act, OISD, PESO) to equipment states. Auto-generate audit packages.         |
| 🕸️ _Knowledge Graph_          | Visual graph of relationships between equipment, documents, incidents, regulations, and people.                  |
| 📚 _Lessons Learned Engine_   | Detect systemic failure patterns from past incidents and push proactive warnings before they recur.              |
| 📊 _Analytics Dashboard_      | Real-time KPIs — MTBF, MTTR, PM compliance, unplanned downtime, and document ingestion trends.                   |

---

## 🖥️ Screenshots

> Dashboard → Overview, AI Copilot, Knowledge Graph, Compliance, Maintenance

/dashboard → Overview with KPI cards, alerts, work orders
/dashboard/copilot → AI chat with cited sources
/dashboard/documents → Document library with indexing status
/dashboard/knowledge-graph → Interactive entity-relationship graph
/dashboard/compliance → Regulatory compliance tracker
/dashboard/maintenance → Work orders, predictive alerts, MTBF/MTTR
/dashboard/lessons → Lessons learned from incidents
/dashboard/analytics → Detailed charts and trends

---

## 🛠️ Technology Stack

- _Frontend:_ React 19, TypeScript 6, Vite 8
- _Styling:_ Tailwind CSS 4, Radix UI primitives
- _State:_ Zustand
- _Charts:_ Recharts
- _Animations:_ Framer Motion
- _Forms:_ React Hook Form + Zod
- _Routing:_ React Router DOM 7
- _Linting:_ OxLint

---

## ⚡ Getting Started

### Prerequisites

- Node.js ≥ 18
- npm or pnpm

### Installation

bash

# 1. Clone the repository

git clone https://github.com/your-org/industrial-brain.git
cd industrial-brain

# 2. Install dependencies

npm install

# 3. Start the development server

npm run dev

### Build for Production

bash
npm run build
npm run preview

---

## 📁 Project Structure

src/
├── pages/
│ ├── LandingPage.tsx # Marketing landing page
│ └── dashboard/
│ ├── Overview.tsx # Main dashboard
│ ├── Copilot.tsx # AI assistant
│ ├── Documents.tsx # Document management
│ ├── KnowledgeGraph.tsx # Entity graph visualizer
│ ├── Maintenance.tsx # Work orders & predictive alerts
│ ├── Compliance.tsx # Regulatory tracker
│ ├── LessonsLearned.tsx # Incident pattern engine
│ ├── Analytics.tsx # KPI charts
│ └── Settings.tsx
├── components/
│ ├── layout/Sidebar.tsx # Navigation sidebar
│ └── ui/ # Reusable UI components
├── store/ # Zustand state stores
├── data/mockData.ts # Mock datasets
└── lib/utils.ts # Helpers

---

## 🎯 Problem → Solution

| Problem                                       | IndustrialBrain Solution                         |
| --------------------------------------------- | ------------------------------------------------ |
| Knowledge trapped in 12+ disconnected systems | Single unified knowledge graph                   |
| 35% of work hours lost searching for info     | Sub-5 minute AI query resolution                 |
| 22% of unplanned downtime from knowledge gaps | Predictive alerts from historical patterns       |
| 25% of engineers retiring — knowledge loss    | Structured lessons learned & knowledge capture   |
| Manual compliance tracking & audit prep       | Automated regulatory mapping & evidence packages |

---

## 📈 Impact Metrics (Platform Demo)

- _14,892_ documents indexed
- _8,471_ queries answered by AI Copilot
- _3,204_ assets mapped in knowledge graph
- _94.2%_ compliance score across all units
- _MTBF improved +12%_ | _MTTR reduced -18%_ | _Unplanned downtime -31%_

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: git checkout -b feat/your-feature
3. Commit your changes: git commit -m "feat: add your feature"
4. Push to the branch: git push origin feat/your-feature
5. Open a Pull Request

---

<div align="center">

</div>
