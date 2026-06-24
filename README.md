# Scope Guardian AI 🛡️

**Agentic AI for detecting scope creep in GenAI projects.**
Scope Guardian AI leverages **GitLab Orbit** property graphs to analyze Merge Request (MR) diffs, compare them to linked Issue/Epic requirements, calculate a "scope compliance score," and flag deviations before they make it to production.

---

## 🚀 Key Features

*   **Scope Compliance Checker (Agent):** Parses MR file changes and compares code semantics against target Issue/Epic specifications. Outputs a compliance score out of 100.
*   **Scope Deviation Analyzer (Flow):** Identifies specific creep triggers (e.g. settings panels, theme customizers, unplanned widget modules) and provides governance recommendations: `KEEP` (supporting additions), `POSTPONE` (valid but out-of-scope), or `REJECT` (harmful/bloat code).
*   **GitLab Orbit Integration:** Traverses the ClickHouse/DuckDB property graph relations (`MergeRequest -> IMPLEMENTS -> Issue -> BELONGS_TO -> Epic`) to understand scope boundaries.
*   **AI Catalog Ready:** Bundled with a configuration manifest schema for immediate publication to the GitLab Duo Agent Platform.

---

## 🛠️ Technology Stack

1.  **Core Logic:** Python 3.12 (CLI tool for developer workflows and CI/CD pipelines).
2.  **Frontend Dashboard:** React, Vite, TypeScript, and Vanilla CSS (high-fidelity dark mode with glassmorphic visuals & micro-animations).
3.  **Context Store:** GitLab Orbit Graph API & JSON manifests.

---

## 📂 Project Structure

```
├── demo/
│   ├── issue_login_auth.txt    # Mock target Issue specification
│   ├── diff_clean.diff         # 100% compliant MR diff example
│   └── diff_creep.diff         # Creep-ridden MR diff (themes, exports, etc.)
├── src/
│   ├── App.tsx                 # Interactive Dashboard UI
│   ├── index.css               # Premium design system styles
│   └── main.tsx                # App entrypoint
├── scope_guardian.py           # Core CLI compliance checker & analyzer
├── ai-catalog-manifest.json    # GitLab Duo AI Catalog publishing config
├── orbit_schema.json           # GitLab Orbit database graph nodes & edges
├── index.html                  # Dashboard HTML template with SEO configurations
└── package.json                # Frontend dependencies
```

---

## ⚡ Quick Start

### 1. Core Logic CLI (Python)

Run the analyzer against the mock MR diffs directly from your terminal:

```bash
# Test a 100% Compliant Merge Request
python scope_guardian.py --diff demo/diff_clean.diff --issue demo/issue_login_auth.txt

# Test a Merge Request containing Scope Creep
python scope_guardian.py --diff demo/diff_creep.diff --issue demo/issue_login_auth.txt
```

To output results in JSON format (e.g. for CI/CD integrations):
```bash
python scope_guardian.py --diff demo/diff_creep.diff --issue demo/issue_login_auth.txt --json
```

### 2. Interactive Web Dashboard (React)

Launch the high-fidelity UI locally to run visual checks, inspect the Orbit graph relation traces, adjust compliance metrics, and simulate AI Catalog syncs.

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev
```

---

## 📋 Devpost Submission Draft

### 💡 Inspiration
Generative AI projects move fast, which often leads to "feature creep" or developers over-engineering solutions beyond the agreed-upon scope. This delays releases, increases code-review fatigue, and inflates testing overhead. We built **Scope Guardian AI** to act as a governance companion that automatically warns developers and maintainers when code changes deviate from issue specifications.

### 🔍 What it does
1.  **Analyzes Git Diffs:** Inspects additions and deletions inside the MR.
2.  **Queries GitLab Orbit:** Uses the Orbit property graph to pull semantic requirements from parent epics and target issue nodes.
3.  **Flags Deviations:** Automatically scans for creep signatures (e.g., customizers, extra buttons, secondary features) that aren't mentioned in the issue.
4.  **Generates Governance Alerts:** Recommends action paths (`KEEP`, `POSTPONE`, `REJECT`) with clear, risk-based rationales.

### ⚙️ How we built it
*   **The Backend Analysis Engine (`scope_guardian.py`):** A custom Python script designed for local CLI and CI/CD pipelines. It performs keyword semantic alignment and flags creep signatures.
*   **The Orbit Graph Schema (`orbit_schema.json`):** Mapped out nodes (`Epic`, `Issue`, `MergeRequest`, `CodeFile`) and edges (`IMPLEMENTS`, `DEVIATES_FROM`) representing the GitLab Orbit structure.
*   **The Dashboard (`src/App.tsx`):** A sleek, dark-mode, glassmorphic UI built in React + TS where reviewers can toggle between MRs, view code diffs, visualize compliance scores, inspect Orbit relationships, and configure agent parameters.

### 🧠 Challenges we ran into
Standard keyword presence matching yields high false-positives for syntax keywords (e.g. matching standard JS `export const` declarations against an issue instruction saying "Do not add custom config export tools"). We solved this by developing syntax-aware filters that bypass language-native keywords and focus strictly on functional additions.

### 🏆 Accomplishments we're proud of
*   Achieving **100% TypeScript type safety** (`tsc --noEmit` runs flawlessly).
*   Creating a highly polished, responsive interface that brings the GitLab Orbit relationship graph to life.
*   Designing an agent workflow that can be easily plugged into GitLab Duo AI Catalog using the standard `ai-catalog-manifest.json`.

### 📖 What we learned
We learned the power of GitLab Orbit's graph representation. Having a queryable property graph that connects issues, code commits, and code files makes it possible for AI agents to reason about *why* a file was changed, rather than just *what* was changed.

---

## 🎥 Video Demo Guide (≤ 3 Minutes)

Use the following outline to record your demo:

1.  **Introduction (0:00 - 0:45):** Explain the problem of scope creep in fast-moving GenAI projects. Introduce Scope Guardian AI as a GitLab Duo agent powered by GitLab Orbit.
2.  **CLI Demo (0:45 - 1:30):** Show a terminal window. Run the compliance check on `demo/diff_clean.diff` showing a 100% compliant run. Then run it on `demo/diff_creep.diff` to show how the tool instantly flags creep.
3.  **Dashboard walkthrough (1:30 - 2:30):** Switch to the web browser. Show the interactive dashboard:
    *   Toggle between MR-104 (Compliant) and MR-106 (Creep) to show the gauge change colors.
    *   Show the **Orbit Graph** tab and explain how the agent traces dependencies to detect deviations.
    *   Show the **AI Catalog Manifest** editor and demonstrate updating the settings.
4.  **Conclusion (2:30 - 3:00):** Highlight the benefits of automated scope governance for code maintainers. Wrap up with the Devpost track details.
