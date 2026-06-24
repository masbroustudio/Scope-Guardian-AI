import { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  GitPullRequest, 
  CheckCircle2, 
  Terminal, 
  Network, 
  Settings, 
  User, 
  FileCode, 
  Sparkles, 
  Database,
  RefreshCw,
  Sliders,
  Check
} from 'lucide-react';
import './App.css';

// Mock MR Data matching our CLI demo
const MOCK_MRS = [
  {
    id: "MR-104",
    title: "feat: GitLab Authentication Integration",
    author: "Alice Cooper",
    authorType: "Perfeksionis / Refactor-heavy",
    sourceBranch: "feature/gitlab-auth",
    targetBranch: "main",
    issueId: "#42",
    issueTitle: "Implement GitLab Authentication with PAT",
    issueDesc: "We need to implement a user login screen that integrates with GitLab credentials. User inputs username and PAT. Verify via GitLab API. Handle errors cleanly. Do not add any additional dashboards, custom settings, or secondary integrations.",
    complianceScore: 100,
    compliant: true,
    summary: "Scope compliance score: 100%. The changes align well with the defined issue scope.",
    files: [
      {
        name: "src/components/GitLabLogin.tsx",
        status: "added",
        content: `+ import React, { useState } from 'react';
+ 
+ export const GitLabLogin = () => {
+   const [username, setUsername] = useState('');
+   const [pat, setPat] = useState('');
+   const [error, setError] = useState('');
+   const [loading, setLoading] = useState(false);
+ 
+   const handleLogin = async (e: React.FormEvent) => {
+     e.preventDefault();
+     setLoading(true);
+     setError('');
+     try {
+       const response = await fetch('https://gitlab.com/api/v4/user', {
+         headers: { 'Private-Token': pat }
+       });
+       if (!response.ok) throw new Error('Invalid GitLab credentials');
+       const data = await response.json();
+       alert(\`Authenticated as \${data.username}\`);
+     } catch (err: any) {
+       setError(err.message || 'Authentication failed');
+     } finally {
+       setLoading(false);
+     }
+   };
+ 
+   return (
+     <div className="login-container">
+       <h2>GitLab Authentication</h2>
+       <form onSubmit={handleLogin}>
+         <div className="form-group">
+           <label>GitLab Username</label>
+           <input value={username} onChange={e => setUsername(e.target.value)} required />
+         </div>
+         <div className="form-group">
+           <label>Personal Access Token (PAT)</label>
+           <input type="password" value={pat} onChange={e => setPat(e.target.value)} required />
+         </div>
+         {error && <p className="error">{error}</p>}
+         <button type="submit" disabled={loading}>
+           {loading ? 'Authenticating...' : 'Connect GitLab'}
+         </button>
+       </form>
+     </div>
+   );
+ };`
      },
      {
        name: "src/App.tsx",
        status: "modified",
        content: `@@ -10,3 +10,6 @@
+ import { GitLabLogin } from './components/GitLabLogin';
+ 
  function App() {
    return (
      <>
+       <GitLabLogin />
      </>
    );
  }`
      }
    ],
    deviations: []
  },
  {
    id: "MR-105",
    title: "feat: GitLab Auth and Config Export Tool",
    author: "Bob Dylan",
    authorType: "Fokus / Scope-compliant",
    sourceBranch: "feature/auth-with-export",
    targetBranch: "main",
    issueId: "#42",
    issueTitle: "Implement GitLab Authentication with PAT",
    issueDesc: "We need to implement a user login screen that integrates with GitLab credentials. User inputs username and PAT. Verify via GitLab API. Handle errors cleanly. Do not add any additional dashboards, custom settings, or secondary integrations.",
    complianceScore: 75,
    compliant: false,
    summary: "Scope compliance score: 75%. Scope creep detected! Found 1 deviation.",
    files: [
      {
        name: "src/components/GitLabLogin.tsx",
        status: "added",
        content: `+ import React, { useState } from 'react';
+ // ... standard login component code ...`
      },
      {
        name: "src/components/ExportTool.tsx",
        status: "added",
        content: `+ import React from 'react';
+ 
+ export const ExportTool = () => {
+   const triggerExport = () => {
+     const data = { exportedAt: new Date().toISOString(), status: "success" };
+     const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
+     const url = URL.createObjectURL(blob);
+     const a = document.createElement('a');
+     a.href = url;
+     a.download = 'export.json';
+     a.click();
+   };
+ 
+   return (
+     <div className="export-widget">
+       <button onClick={triggerExport}>Export Configuration Data</button>
+     </div>
+   );
+ };`
      },
      {
        name: "src/App.tsx",
        status: "modified",
        content: `@@ -10,3 +10,6 @@
+ import { GitLabLogin } from './components/GitLabLogin';
+ import { ExportTool } from './components/ExportTool';
+ 
  function App() {
    return (
      <>
+       <GitLabLogin />
+       <ExportTool />
      </>
    );
  }`
      }
    ],
    deviations: [
      {
        file: "src/components/ExportTool.tsx",
        type: "Unrelated Feature Added",
        description: "Found references to 'data export functionality' which is not in the issue scope.",
        recommendation: "REJECT",
        rationale: "Unplanned module detected in 'src/components/ExportTool.tsx'. Adding this feature increases testing overhead and delays the release. Defer to a separate epic."
      }
    ]
  },
  {
    id: "MR-106",
    title: "feat: GitLab Auth, Config Export, and Theme Customizer Full Suite",
    author: "Alice Cooper",
    authorType: "Perfeksionis / Refactor-heavy",
    sourceBranch: "feature/auth-full-suite-leak",
    targetBranch: "main",
    issueId: "#42",
    issueTitle: "Implement GitLab Authentication with PAT",
    issueDesc: "We need to implement a user login screen that integrates with GitLab credentials. User inputs username and PAT. Verify via GitLab API. Handle errors cleanly. Do not add any additional dashboards, custom settings, or secondary integrations.",
    complianceScore: 25,
    compliant: false,
    summary: "Scope compliance score: 25%. Scope creep detected! Found 3 deviations.",
    files: [
      {
        name: "src/components/GitLabLogin.tsx",
        status: "added",
        content: `+ import React, { useState } from 'react';
+ // ... standard login component code ...`
      },
      {
        name: "src/components/ThemeSettings.tsx",
        status: "added",
        content: `+ import React, { useState } from 'react';
+ 
+ export const ThemeSettings = () => {
+   const [theme, setTheme] = useState('dark');
+   const [customPrimaryColor, setCustomPrimaryColor] = useState('#6366f1');
+ 
+   return (
+     <div className="theme-settings-panel">
+       <h3>Theme Customizer</h3>
+       <p>Configure custom layout theme for your portal</p>
+       <div className="theme-options">
+         <button onClick={() => setTheme('light')}>Light</button>
+         <button onClick={() => setTheme('dark')}>Dark</button>
+       </div>
+       <div className="color-picker-group">
+         <label>Custom Brand Color</label>
+         <input type="color" value={customPrimaryColor} onChange={e => setCustomPrimaryColor(e.target.value)} />
+       </div>
+     </div>
+   );
+ };`
      },
      {
        name: "src/components/ExportTool.tsx",
        status: "added",
        content: `+ import React from 'react';
+ // ... export tool custom logic ...`
      },
      {
        name: "src/App.tsx",
        status: "modified",
        content: `@@ -10,3 +10,6 @@
+ import { GitLabLogin } from './components/GitLabLogin';
+ import { ThemeSettings } from './components/ThemeSettings';
+ import { ExportTool } from './components/ExportTool';
+ 
  function App() {
    return (
      <>
+       <GitLabLogin />
+       <ThemeSettings />
+       <ExportTool />
      </>
    );
  }`
      }
    ],
    deviations: [
      {
        file: "src/components/ThemeSettings.tsx",
        type: "Unrelated Feature Added",
        description: "Found references to 'theme customizer' which is not in the issue scope.",
        recommendation: "REJECT",
        rationale: "Unplanned module detected in 'src/components/ThemeSettings.tsx'. Adding this feature increases testing overhead and delays the release. Defer to a separate epic."
      },
      {
        file: "src/components/ExportTool.tsx",
        type: "Unrelated Feature Added",
        description: "Found references to 'data export functionality' which is not in the issue scope.",
        recommendation: "REJECT",
        rationale: "Unplanned module detected in 'src/components/ExportTool.tsx'. Adding this feature increases testing overhead and delays the release. Defer to a separate epic."
      },
      {
        file: "src/App.tsx",
        type: "Low Scope Alignment",
        description: "New code has low overlap (0.0%) with issue requirements.",
        recommendation: "POSTPONE",
        rationale: "Unrelated utility code or helper refactor in 'src/App.tsx'. While useful, it should be isolated to a cleanup MR to keep reviews simple."
      }
    ]
  }
];

const DEVELOPERS_LOG = [
  { name: "Alice Cooper", pattern: "Perfeksionis / Refactor-heavy", avgScore: 68, activeMrs: 12, complianceHistory: [95, 80, 50, 85, 25, 75] },
  { name: "Bob Dylan", pattern: "Fokus / Scope-compliant", avgScore: 92, activeMrs: 8, complianceHistory: [100, 95, 75, 100, 90, 95] },
  { name: "Charlie Brown", pattern: "Eksperimentalis / Feature-seep", avgScore: 78, activeMrs: 15, complianceHistory: [80, 85, 70, 65, 88, 80] }
];

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [selectedMrIndex, setSelectedMrIndex] = useState(0);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orbit-graph' | 'manifest' | 'stats'>('dashboard');
  const [selectedOrbitNode, setSelectedOrbitNode] = useState<string | null>(null);
  
  // AI Catalog State
  const [minScore, setMinScore] = useState(80);
  const [autoComment, setAutoComment] = useState(true);
  const [alertLabels, setAlertLabels] = useState("scope-creep, needs-review");
  const [manifestSaved, setManifestSaved] = useState(false);

  const consoleEndRef = useRef<HTMLDivElement>(null);
  const currentMr = MOCK_MRS[selectedMrIndex];

  // Auto-scroll console logs
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleLogs]);

  // Initial console message
  useEffect(() => {
    setConsoleLogs([
      `[SYSTEM] Scope Guardian AI v1.0.0 initialized. Ready for GitLab Orbit query.`,
      `[SYSTEM] Standing by. Select a Merge Request and click "Run Compliance Scan".`
    ]);
  }, []);

  const runComplianceScan = () => {
    setIsScanning(true);
    setConsoleLogs([`[INFO] Starting compliance check for MR: ${currentMr.id} - "${currentMr.title}"`]);

    const steps = [
      { text: `[INFO] Parsing merge request git diff and extracting added chunks...`, delay: 600 },
      { text: `[INFO] Requesting GitLab Orbit knowledge graph for context...`, delay: 1200 },
      { text: `[SUCCESS] GitLab Orbit graph context loaded. Traced paths: Epic &rarr; Issue &rarr; MR &rarr; File Commits.`, delay: 1800 },
      { text: `[INFO] Analyzing code additions against Issue ${currentMr.issueId} description...`, delay: 2400 },
    ];

    steps.forEach(step => {
      setTimeout(() => {
        setConsoleLogs(prev => [...prev, step.text]);
      }, step.delay);
    });

    // Handle results logging based on MR type
    setTimeout(() => {
      if (currentMr.deviations.length === 0) {
        setConsoleLogs(prev => [
          ...prev,
          `[SUCCESS] 0 deviations found. Code is highly aligned with scope (100%).`,
          `[SUCCESS] Recommended: Keep all modifications. No warnings triggered.`,
          `[SYSTEM] Audit finalized. Status: COMPLIANT.`
        ]);
        setIsScanning(false);
      } else {
        const devLogs: string[] = [];
        currentMr.deviations.forEach(dev => {
          devLogs.push(`[WARN] Scope Deviation Detected: ${dev.type} in file "${dev.file}"`);
          devLogs.push(`       Detail: ${dev.description}`);
          devLogs.push(`       Recommendation: ${dev.recommendation} - Rationale: ${dev.rationale}`);
        });

        setConsoleLogs(prev => [
          ...prev,
          ...devLogs,
          `[ERROR] Scope compliance score: ${currentMr.complianceScore}%. Minimum threshold is ${minScore}%.`,
          `[SYSTEM] Audit finalized. Status: NON-COMPLIANT. Merge Request flagged.`
        ]);
        setIsScanning(false);
      }
    }, 3200);
  };

  const handleMrChange = (index: number) => {
    setSelectedMrIndex(index);
    setSelectedFileIndex(0);
    setConsoleLogs([
      `[SYSTEM] Switched context to MR ${MOCK_MRS[index].id}.`,
      `[SYSTEM] Ready for analysis. Click "Run Compliance Scan" to scan with GitLab Orbit.`
    ]);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'var(--color-success)';
    if (score >= 50) return 'var(--color-warning)';
    return 'var(--color-danger)';
  };

  const saveManifest = () => {
    setManifestSaved(true);
    setTimeout(() => setManifestSaved(false), 3000);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Universal Background Elements (Radial Grid, noise overlay, blurred blobs) */}
      <div className="grid-overlay" />
      <div className="noise-overlay" />
      <div className="bg-blob bg-blob-purple" />
      <div className="bg-blob bg-blob-indigo" />
      <div className="bg-blob bg-blob-cyan" />

      {view === 'landing' ? (
        /* ==================== LANDING PAGE VIEW ==================== */
        <div className="landing-wrapper">
          {/* Header */}
          <header className="landing-header">
            <div className="landing-header-inner glass-panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => setView('landing')}>
                <div className="logo-badge" style={{ width: '32px', height: '32px', borderRadius: '8px', fontSize: '1rem' }}>
                  <Shield size={16} />
                </div>
                <span style={{ fontSize: '1.05rem', fontWeight: '700', color: 'white', letterSpacing: '-0.3px' }}>Scope Guardian AI</span>
              </div>
              <nav style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem' }}>
                <a href="#features" className="tab-btn" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Features</a>
                <a href="#mockup" className="tab-btn" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Demo Preview</a>
              </nav>
              <div>
                <button className="btn-glass-primary" style={{ padding: '0.45rem 1.25rem', fontSize: '0.85rem' }} onClick={() => setView('dashboard')}>
                  Go to Dashboard
                </button>
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section className="landing-hero">
            <div className="pill-badge">
              <span className="pill-dot" />
              Built for GitLab Orbit Graph
            </div>
            
            <h1 className="hero-title">
              Detect Scope Creep on GenAI Projects Automatically
            </h1>
            
            <p className="hero-subtitle">
              Scope Guardian AI monitors your Merge Requests, parses code diffs, and queries the GitLab Orbit property graph to block unplanned features before they slow down your releases.
            </p>

            <div className="hero-buttons">
              <button className="btn-glass-primary" onClick={() => setView('dashboard')}>
                Go to Dashboard
              </button>
              <a 
                href="https://github.com/masbroustudio/Scope-Guardian-AI" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-glass-ghost"
                style={{ textDecoration: 'none' }}
              >
                View GitHub Repository
              </a>
            </div>

            {/* Interactive Mockup Preview (macOS window look) */}
            <div id="mockup" className="hero-mockup glass-panel">
              <div className="mockup-inner">
                {/* Mockup Sidebar */}
                <div className="mockup-sidebar">
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '0.75rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fbbf24' }} />
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                  </div>
                  <div style={{ fontSize: '0.65rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Merge Requests</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.25rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '0.4rem', fontSize: '0.7rem' }}>
                      <span style={{ color: 'var(--primary)', fontWeight: '700' }}>MR-106</span>
                      <div style={{ color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '1px' }}>feat: GitLab Auth, Config Export...</div>
                    </div>
                    <div style={{ opacity: 0.5, borderRadius: '6px', padding: '0.4rem', fontSize: '0.7rem' }}>
                      <span style={{ color: 'var(--primary)', fontWeight: '700' }}>MR-104</span>
                      <div style={{ color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '1px' }}>feat: GitLab Authentication Integration</div>
                    </div>
                  </div>
                </div>

                {/* Mockup Main content */}
                <div className="mockup-main">
                  <div style={{ height: '40px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingInline: '1rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Target Issue: #42 GitLab Auth</span>
                    <span className="badge badge-danger" style={{ fontSize: '0.6rem' }}>Creep Detected</span>
                  </div>
                  
                  <div style={{ flex: 1, padding: '1rem', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1rem', overflow: 'hidden' }}>
                    {/* Mock Code changes */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: '700' }}>MODIFIED FILE: ThemeSettings.tsx</div>
                      <pre style={{ background: '#080913', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '6px', padding: '0.5rem', fontSize: '0.6rem', color: '#818cf8', fontFamily: 'var(--mono)', margin: 0, height: '100%', overflow: 'hidden' }}>
{`+ export const ThemeSettings = () => {
+   const [theme, setTheme] = useState('dark');
+   const [customPrimaryColor, setCustomPrimaryColor] = useState('#6366f1');
+ 
+   return (
+     <div className="theme-settings-panel">
+       <h3>Theme Customizer</h3>
+       <p>Configure custom layout theme for your portal</p>
+       ...`}
                      </pre>
                    </div>

                    {/* Mock compliance gauge & deviations */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', textAlign: 'left' }}>
                      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '8px', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '4px solid var(--color-danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: '700', color: 'var(--color-danger)', paddingLeft: '5px' }}>25%</div>
                        <div>
                          <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>COMPLIANCE SCORE</div>
                          <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'white' }}>NON-COMPLIANT</div>
                        </div>
                      </div>
                      
                      <div style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '8px', padding: '0.6rem', fontSize: '0.65rem' }}>
                        <div style={{ fontWeight: '700', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
                          <span>Unrelated Feature Added</span>
                          <span style={{ color: 'var(--color-danger)' }}>REJECT</span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '2px', fontSize: '0.6rem' }}>Found references to 'theme customizer' in 'ThemeSettings.tsx' which is not in issue scope.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Grid */}
          <section id="features" className="landing-features">
            <div className="features-header">
              <span style={{ color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>Features</span>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-0.8px', marginTop: '0.5rem', marginBottom: '1rem' }}>Engineered for Dev Governance</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '600px' }}>Keep your repositories clean, focus your development resources, and ensure project compliance effortlessly.</p>
            </div>

            <div className="features-grid">
              
              {/* Feature 1 */}
              <div className="feature-card glass-panel">
                <div className="feature-icon-wrapper">
                  <Network size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>Orbit Graph Analysis</h3>
                  <p style={{ fontSize: '0.9rem' }}>Queries GitLab Orbit relationships to map out and trace Epics, Issues, and MR branches, discovering the exact semantic boundary context.</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="feature-card glass-panel">
                <div className="feature-icon-wrapper">
                  <Terminal size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>CI/CD Gatekeeping</h3>
                  <p style={{ fontSize: '0.9rem' }}>Run our lightweight Python CLI tool directly in your git hook templates or CI/CD pipelines to block creeping commits automatically.</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="feature-card glass-panel">
                <div className="feature-icon-wrapper">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>AI Catalog Integration</h3>
                  <p style={{ fontSize: '0.9rem' }}>Published configuration schema ready for register in the GitLab Duo Agent Platform, trigger-wired on merge request events.</p>
                </div>
              </div>

            </div>
          </section>

          {/* Footer */}
          <footer style={{ width: '100%', maxWidth: '1152px', margin: '0 auto', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '2rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <div>© 2026 Scope Guardian AI. All rights reserved.</div>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>GitLab Orbit API Docs</a>
              <a href="https://github.com/masbroustudio/Scope-Guardian-AI" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>GitHub Repo</a>
            </div>
          </footer>
        </div>
      ) : (
        /* ==================== DASHBOARD VIEW ==================== */
        <div className="app-container">
          {/* Header */}
          <header className="dashboard-header">
            <div className="brand-section" style={{ cursor: 'pointer' }} onClick={() => setView('landing')}>
              <div className="logo-badge">
                <Shield size={24} />
              </div>
              <div>
                <h1>Scope Guardian AI</h1>
                <p>Duo Agentic Companion for Scope Creep Protection using GitLab Orbit</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button 
                className="btn btn-secondary" 
                onClick={() => setView('landing')} 
                style={{ borderRadius: '8px', fontSize: '0.85rem', padding: '0.5rem 1rem' }}
              >
                Back to Home
              </button>

              <div className="badge badge-info" style={{ padding: '0.5rem 1rem' }}>
                <Sparkles size={14} style={{ marginRight: '4px' }} />
                AI Catalog: Active
              </div>
              
              <div className="tabs-container">
                <button 
                  className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
                  onClick={() => setActiveTab('dashboard')}
                >
                  Dashboard
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'orbit-graph' ? 'active' : ''}`}
                  onClick={() => setActiveTab('orbit-graph')}
                >
                  Orbit Graph
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'manifest' ? 'active' : ''}`}
                  onClick={() => setActiveTab('manifest')}
                >
                  AI Catalog Manifest
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
                  onClick={() => setActiveTab('stats')}
                >
                  Team Analytics
                </button>
              </div>
            </div>
          </header>

          {/* Tab Pages */}
          {activeTab === 'dashboard' && (
            <div className="dashboard-grid">
              {/* Left Area: Merge Request Selector & Diff View */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Merge Request Selector */}
                <div className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2>
                      <GitPullRequest size={20} style={{ color: 'var(--secondary)' }} />
                      Select Merge Request
                    </h2>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Traverses GitLab Orbit for relationship checking
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {MOCK_MRS.map((mr, idx) => (
                      <div 
                        key={mr.id} 
                        className={`glass-card`} 
                        style={{ 
                          cursor: 'pointer',
                          background: selectedMrIndex === idx ? 'var(--bg-surface-elevated)' : 'transparent',
                          borderColor: selectedMrIndex === idx ? 'var(--primary)' : 'var(--border)',
                          padding: '1rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                        onClick={() => handleMrChange(idx)}
                      >
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontWeight: '700', color: 'var(--primary)' }}>{mr.id}</span>
                            <h3 style={{ margin: 0, fontSize: '0.95rem' }}>{mr.title}</h3>
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem', display: 'flex', gap: '1rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><User size={12} /> {mr.author}</span>
                            <span>Linked: {mr.issueId}</span>
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span 
                            className={`badge ${mr.complianceScore >= 80 ? 'badge-success' : mr.complianceScore >= 50 ? 'badge-warning' : 'badge-danger'}`}
                          >
                            {mr.complianceScore}% Score
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Spec and Diff Split View */}
                <div className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2>
                      <FileCode size={20} style={{ color: 'var(--primary)' }} />
                      Code Changes & Issue Context
                    </h2>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {/* Linked Issue Panel */}
                    <div style={{ background: 'var(--bg-surface-elevated)', borderRadius: '8px', padding: '1rem', border: '1px solid var(--border)' }}>
                      <div style={{ fontWeight: '700', color: 'var(--secondary)', marginBottom: '0.25rem', fontSize: '0.85rem' }}>
                        TARGET ISSUE DEFINITION ({currentMr.issueId})
                      </div>
                      <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '0.95rem' }}>{currentMr.issueTitle}</h4>
                      <p style={{ fontSize: '0.85rem' }}>{currentMr.issueDesc}</p>
                    </div>

                    {/* Diff Viewer */}
                    <div>
                      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', overflowX: 'auto', paddingBottom: '4px' }}>
                        {currentMr.files.map((file, idx) => (
                          <button 
                            key={file.name}
                            className={`btn ${selectedFileIndex === idx ? 'btn-primary' : 'btn-secondary'}`}
                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                            onClick={() => setSelectedFileIndex(idx)}
                          >
                            {file.name}
                            {currentMr.deviations.some(d => d.file === file.name) && (
                              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-danger)', marginLeft: '4px' }} />
                            )}
                          </button>
                        ))}
                      </div>

                      <div className="diff-view">
                        {currentMr.files[selectedFileIndex]?.content.split('\n').map((line, lIdx) => {
                          let type = 'normal';
                          if (line.startsWith('+')) type = 'added';
                          else if (line.startsWith('-')) type = 'removed';
                          else if (line.startsWith('@@')) type = 'meta';

                          return (
                            <span key={lIdx} className={`diff-line ${type}`}>
                              {line}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Area: Compliance Score Gauge & Analysis Recommendations */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Score Ring Card */}
                <div className="glass-card" style={{ textAlign: 'center' }}>
                  <h2>Scope Compliance</h2>
                  <p style={{ marginBottom: '1.5rem' }}>Evaluated against Orbit Knowledge Graph</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                    <div className="score-circle" style={{ border: `8px solid ${getScoreColor(currentMr.complianceScore)}` }}>
                      <div className="score-value" style={{ color: getScoreColor(currentMr.complianceScore) }}>
                        {currentMr.complianceScore}%
                        <span className="score-label">Score</span>
                      </div>
                    </div>

                    <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>COMPLIANCE THRESHOLD</div>
                        <div style={{ fontWeight: '700' }}>{minScore}%</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>STATUS</div>
                        <span className={`badge ${currentMr.complianceScore >= minScore ? 'badge-success' : 'badge-danger'}`}>
                          {currentMr.complianceScore >= minScore ? 'COMPLIANT' : 'CREEP DETECTED'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: '1.5rem' }}>
                    <button 
                      className="btn btn-primary" 
                      style={{ width: '100%', justifyContent: 'center', height: '44px' }}
                      onClick={runComplianceScan}
                      disabled={isScanning}
                    >
                      <RefreshCw size={18} className={isScanning ? 'animate-spin' : ''} style={{ marginRight: '6px' }} />
                      {isScanning ? 'Querying GitLab Orbit...' : 'Run Orbit Compliance Check'}
                    </button>
                  </div>
                </div>

                {/* Deviations Alert Card */}
                <div className="glass-card">
                  <h2>
                    <Shield size={20} style={{ color: currentMr.deviations.length > 0 ? 'var(--color-warning)' : 'var(--color-success)' }} />
                    Deviations & Alerts ({currentMr.deviations.length})
                  </h2>
                  <p style={{ marginBottom: '1rem' }}>Identified features outside defined scope</p>

                  {currentMr.deviations.length === 0 ? (
                    <div style={{ 
                      background: 'var(--color-success-bg)', 
                      border: '1px dashed var(--color-success)', 
                      borderRadius: '8px', 
                      padding: '1.25rem',
                      textAlign: 'center'
                    }}>
                      <CheckCircle2 size={32} style={{ color: 'var(--color-success)', margin: '0 auto 0.5rem' }} />
                      <h4 style={{ color: 'white', marginBottom: '0.25rem' }}>Perfect Compliance</h4>
                      <p style={{ fontSize: '0.85rem' }}>No code scope leaks or unnecessary feature additions detected in this Merge Request.</p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {currentMr.deviations.map((dev, idx) => (
                        <div 
                          key={idx}
                          style={{ 
                            background: 'rgba(239, 68, 68, 0.05)', 
                            border: '1px solid rgba(239, 68, 68, 0.2)', 
                            borderRadius: '8px', 
                            padding: '1rem' 
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span className="badge badge-danger">{dev.recommendation}</span>
                            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--mono)', color: 'var(--text-muted)' }}>{dev.file.split('/').pop()}</span>
                          </div>
                          <h4 style={{ color: 'white', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{dev.type}</h4>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{dev.description}</p>
                          <div style={{ 
                            background: 'rgba(0,0,0,0.2)', 
                            padding: '0.5rem', 
                            borderRadius: '4px', 
                            fontSize: '0.75rem', 
                            color: '#fda4af',
                            borderLeft: '2px solid var(--color-danger)'
                          }}>
                            <strong>Rationale: </strong>{dev.rationale}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Realtime Agent Terminal Console */}
                <div className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <h2>
                      <Terminal size={18} style={{ color: 'var(--primary)' }} />
                      Duo Scope Guardian Console
                    </h2>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8' }} />
                  </div>
                  
                  <div className="console-panel">
                    {consoleLogs.map((log, index) => {
                      let cls = 'system';
                      if (log.startsWith('[INFO]')) cls = 'info';
                      else if (log.startsWith('[WARN]')) cls = 'warn';
                      else if (log.startsWith('[ERROR]')) cls = 'error';
                      else if (log.startsWith('[SUCCESS]')) cls = 'success';
                      
                      return (
                        <div key={index} className={`console-line ${cls}`}>
                          {log}
                        </div>
                      );
                    })}
                    {isScanning && <div className="console-line info">Scanning diff chunks...<span className="console-cursor" /></div>}
                    <div ref={consoleEndRef} />
                  </div>
                </div>

              </div>
            </div>
          )}

          {activeTab === 'orbit-graph' && (
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h2>
                  <Network size={22} style={{ color: 'var(--primary)' }} />
                  GitLab Orbit context Graph Visualization
                </h2>
                <p>Tracing SDLC entity nodes and relationship dependencies to identify creep blast radius.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem', marginTop: '1rem' }}>
                <div className="orbit-graph-container">
                  {/* Epic Node */}
                  <div 
                    className={`orbit-node ${selectedOrbitNode === 'epic' ? 'active' : ''}`}
                    style={{ top: '30px', left: '40px' }}
                    onClick={() => setSelectedOrbitNode('epic')}
                  >
                    <Database size={16} style={{ color: '#c084fc' }} />
                    <span>[Epic] Auth Security</span>
                  </div>

                  {/* Edge Epic -> Issue */}
                  <div 
                    className="orbit-edge"
                    style={{ top: '48px', left: '160px', width: '130px', transform: 'rotate(5deg)' }}
                  />

                  {/* Issue Node */}
                  <div 
                    className={`orbit-node ${selectedOrbitNode === 'issue' ? 'active' : ''}`}
                    style={{ top: '40px', left: '300px' }}
                    onClick={() => setSelectedOrbitNode('issue')}
                  >
                    <FileCode size={16} style={{ color: '#38bdf8' }} />
                    <span>[Issue #42] GitLab Auth</span>
                  </div>

                  {/* Edge Issue -> MR */}
                  <div 
                    className="orbit-edge"
                    style={{ top: '65px', left: '420px', width: '100px', transform: 'rotate(30deg)' }}
                  />

                  {/* MR Node */}
                  <div 
                    className={`orbit-node ${selectedOrbitNode === 'mr' ? 'active' : ''}`}
                    style={{ top: '110px', left: '500px' }}
                    onClick={() => setSelectedOrbitNode('mr')}
                  >
                    <GitPullRequest size={16} style={{ color: 'var(--secondary)' }} />
                    <span>[MR] {currentMr.id}</span>
                  </div>

                  {/* Edges from MR to Code Files */}
                  <div 
                    className="orbit-edge"
                    style={{ top: '130px', left: '495px', width: '160px', transform: 'rotate(160deg)' }}
                  />
                  <div 
                    className={`orbit-edge ${currentMr.id !== 'MR-104' ? 'deviant' : ''}`}
                    style={{ top: '130px', left: '500px', width: '220px', transform: 'rotate(100deg)' }}
                  />
                  <div 
                    className={`orbit-edge ${currentMr.id === 'MR-106' ? 'deviant' : ''}`}
                    style={{ top: '130px', left: '520px', width: '170px', transform: 'rotate(45deg)' }}
                  />

                  {/* File Nodes */}
                  <div 
                    className={`orbit-node ${selectedOrbitNode === 'file-login' ? 'active' : ''}`}
                    style={{ top: '170px', left: '320px' }}
                    onClick={() => setSelectedOrbitNode('file-login')}
                  >
                    <FileCode size={14} style={{ color: 'var(--color-success)' }} />
                    <span>GitLabLogin.tsx</span>
                  </div>

                  <div 
                    className={`orbit-node ${selectedOrbitNode === 'file-export' ? 'active' : ''}`}
                    style={{ 
                      top: '250px', 
                      left: '420px',
                      opacity: currentMr.id === 'MR-104' ? 0.3 : 1 
                    }}
                    onClick={() => {
                      if (currentMr.id !== 'MR-104') setSelectedOrbitNode('file-export');
                    }}
                  >
                    <FileCode size={14} style={{ color: currentMr.id === 'MR-104' ? 'var(--text-muted)' : 'var(--color-danger)' }} />
                    <span>ExportTool.tsx</span>
                  </div>

                  <div 
                    className={`orbit-node ${selectedOrbitNode === 'file-theme' ? 'active' : ''}`}
                    style={{ 
                      top: '220px', 
                      left: '600px',
                      opacity: currentMr.id === 'MR-106' ? 1 : 0.3 
                    }}
                    onClick={() => {
                      if (currentMr.id === 'MR-106') setSelectedOrbitNode('file-theme');
                    }}
                  >
                    <FileCode size={14} style={{ color: currentMr.id === 'MR-106' ? 'var(--color-danger)' : 'var(--text-muted)' }} />
                    <span>ThemeSettings.tsx</span>
                  </div>
                  
                  {/* Legend overlay */}
                  <div style={{ position: 'absolute', bottom: '10px', left: '15px', background: 'rgba(0,0,0,0.6)', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border)', fontSize: '0.7rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '3px' }}>
                      <div style={{ width: '12px', height: '2px', background: 'var(--border)' }} />
                      <span>Valid Trace Relation</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <div style={{ width: '12px', height: '2px', background: 'var(--color-danger)' }} />
                      <span>Scope Deviation Alert</span>
                    </div>
                  </div>
                </div>

                {/* Orbit Node Details Inspector */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="glass-card" style={{ height: '100%', justifyContent: 'flex-start' }}>
                    <h3>Orbit Graph Inspector</h3>
                    <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Click any graph node to inspect relationships and metadata parsed in clickhouse/duckdb graph store.</p>
                    
                    {selectedOrbitNode ? (
                      <div style={{ background: 'var(--bg-surface-elevated)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.85rem' }}>
                        {selectedOrbitNode === 'epic' && (
                          <>
                            <h4 style={{ color: '#c084fc', marginBottom: '0.5rem' }}>Node: Epic (Auth Security)</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                              <div><strong>ID:</strong> &amp;112</div>
                              <div><strong>Owner:</strong> GitLab Duo Admin</div>
                              <div><strong>Description:</strong> Standardize security login procedures.</div>
                              <div><strong>Sub-nodes:</strong> Issue #42, Issue #48</div>
                            </div>
                          </>
                        )}
                        {selectedOrbitNode === 'issue' && (
                          <>
                            <h4 style={{ color: '#38bdf8', marginBottom: '0.5rem' }}>Node: Issue #42</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                              <div><strong>Title:</strong> GitLab PAT Authentication</div>
                              <div><strong>Milestone:</strong> v1.2</div>
                              <div><strong>Scoped Constraint:</strong> "Do not add any additional dashboards, custom settings, or secondary integrations."</div>
                            </div>
                          </>
                        )}
                        {selectedOrbitNode === 'mr' && (
                          <>
                            <h4 style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>Node: Merge Request</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                              <div><strong>ID:</strong> {currentMr.id}</div>
                              <div><strong>Source Branch:</strong> {currentMr.sourceBranch}</div>
                              <div><strong>Target Branch:</strong> {currentMr.targetBranch}</div>
                              <div><strong>Files modified:</strong> {currentMr.files.length} files</div>
                            </div>
                          </>
                        )}
                        {selectedOrbitNode === 'file-login' && (
                          <>
                            <h4 style={{ color: 'var(--color-success)', marginBottom: '0.5rem' }}>Node: GitLabLogin.tsx</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                              <div><strong>Type:</strong> React Component (TypeScript)</div>
                              <div><strong>Scope Alignment:</strong> 100% compliant</div>
                              <div><strong>Orbit Relation:</strong> MR &rarr; MODIFIES &rarr; GitLabLogin.tsx &rarr; IMPLEMENTS &rarr; Issue #42</div>
                            </div>
                          </>
                        )}
                        {selectedOrbitNode === 'file-export' && (
                          <>
                            <h4 style={{ color: 'var(--color-danger)', marginBottom: '0.5rem' }}>Node: ExportTool.tsx</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                              <div><strong>Type:</strong> React Widget</div>
                              <div><strong>Scope Alignment:</strong> Deviant (0.0% overlap)</div>
                              <div><strong>Orbit Relation:</strong> MR &rarr; MODIFIES &rarr; ExportTool.tsx &rarr; DEVIATES_FROM &rarr; Issue #42</div>
                              <div style={{ color: 'var(--color-danger)', marginTop: '0.5rem' }}><strong>Violation:</strong> Data export functionality detected (Not in Issue scope).</div>
                            </div>
                          </>
                        )}
                        {selectedOrbitNode === 'file-theme' && (
                          <>
                            <h4 style={{ color: 'var(--color-danger)', marginBottom: '0.5rem' }}>Node: ThemeSettings.tsx</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                              <div><strong>Type:</strong> Custom Styling Widget</div>
                              <div><strong>Scope Alignment:</strong> Deviant (0.0% overlap)</div>
                              <div><strong>Orbit Relation:</strong> MR &rarr; MODIFIES &rarr; ThemeSettings.tsx &rarr; DEVIATES_FROM &rarr; Issue #42</div>
                              <div style={{ color: 'var(--color-danger)', marginTop: '0.5rem' }}><strong>Violation:</strong> Theme customizer features detected (Not in Issue scope).</div>
                            </div>
                          </>
                        )}
                      </div>
                    ) : (
                      <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                        No Node Selected
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'manifest' && (
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h2>
                  <Settings size={22} style={{ color: 'var(--primary)' }} />
                  Duo Agent AI Catalog manifest Configuration
                </h2>
                <p>Publish and edit Scope Guardian's metadata and environment settings for the GitLab AI Catalog.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1rem', textAlign: 'left' }}>
                {/* Form settings */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <h3>Agent Behavior Controls</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>Minimum Compliance Score (%)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <input 
                        type="range" 
                        min="50" 
                        max="100" 
                        value={minScore} 
                        onChange={e => setMinScore(Number(e.target.value))}
                        style={{ flex: 1, accentColor: 'var(--primary)' }}
                      />
                      <span style={{ fontFamily: 'var(--mono)', width: '40px', textAlign: 'right', fontWeight: '700' }}>{minScore}%</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <input 
                      type="checkbox" 
                      id="auto_comment" 
                      checked={autoComment} 
                      onChange={e => setAutoComment(e.target.checked)} 
                      style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                    />
                    <label htmlFor="auto_comment" style={{ fontSize: '0.85rem', cursor: 'pointer' }}>
                      <strong>Auto-post Review Comment:</strong> Automatically list deviations on Merge Requests
                    </label>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>GitLab Alert Labels (Comma-separated)</label>
                    <input 
                      type="text" 
                      value={alertLabels} 
                      onChange={e => setAlertLabels(e.target.value)} 
                      style={{ background: 'var(--bg-surface-elevated)', border: '1px solid var(--border)', borderRadius: '6px', padding: '0.5rem', color: 'white', fontFamily: 'var(--mono)' }}
                    />
                  </div>

                  <div>
                    <button 
                      className="btn btn-primary"
                      onClick={saveManifest}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      {manifestSaved ? <Check size={16} /> : <Sliders size={16} />}
                      {manifestSaved ? 'Manifest Synced!' : 'Sync manifest Configuration'}
                    </button>
                    {manifestSaved && <span style={{ color: 'var(--color-success)', fontSize: '0.8rem', marginLeft: '1rem' }}>Saved locally to ai-catalog-manifest.json!</span>}
                  </div>
                </div>

                {/* Manifest JSON Preview */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <h3>ai-catalog-manifest.json</h3>
                  <pre style={{ 
                    background: '#0d0f1c', 
                    border: '1px solid var(--border)', 
                    borderRadius: '8px', 
                    padding: '1rem', 
                    color: '#a78bfa',
                    fontFamily: 'var(--mono)',
                    fontSize: '0.8rem',
                    maxHeight: '360px',
                    overflowY: 'auto'
                  }}>
{`{
  "agent_id": "scope-guardian-ai",
  "name": "Scope Guardian AI",
  "description": "Agentic AI to detect scope creep...",
  "version": "1.0.0",
  "visibility": "public",
  "duo_integration": {
    "enabled": true,
    "trigger_events": [
      "merge_request.create",
      "merge_request.update"
    ],
    "orbit_context": {
      "traverse_depth": 2,
      "entities": ["issue", "epic", "merge_request", "code_file"]
    }
  },
  "configuration_schema": {
    "min_compliance_score": ${minScore},
    "auto_comment": ${autoComment},
    "alert_labels": [${alertLabels.split(',').map(s => `"${s.trim()}"`).join(', ')}]
  }
}`}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div className="glass-card">
                <h2>
                  <User size={22} style={{ color: 'var(--secondary)' }} />
                  Developer Compliance Tendencies
                </h2>
                <p style={{ marginBottom: '1.5rem' }}>Scope Guardian maintains history logs per developer to understand compliance patterns.</p>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
                  {DEVELOPERS_LOG.map((dev, idx) => (
                    <div key={idx} className="glass-card" style={{ background: 'var(--bg-surface-elevated)', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <div>
                          <h3 style={{ margin: 0 }}>{dev.name}</h3>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{dev.pattern}</div>
                        </div>
                        <span className={`badge ${dev.avgScore >= 85 ? 'badge-success' : dev.avgScore >= 75 ? 'badge-warning' : 'badge-danger'}`}>
                          Avg: {dev.avgScore}%
                        </span>
                      </div>

                      {/* History line simulation */}
                      <div style={{ marginBottom: '1rem' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Scope Compliance Score History:</div>
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '40px', paddingBottom: '4px', borderBottom: '1px solid var(--border)' }}>
                          {dev.complianceHistory.map((score, sIdx) => (
                            <div 
                              key={sIdx} 
                              style={{ 
                                flex: 1, 
                                height: `${score}%`, 
                                background: score >= 80 ? 'var(--color-success)' : score >= 60 ? 'var(--color-warning)' : 'var(--color-danger)',
                                borderRadius: '2px 2px 0 0',
                                position: 'relative'
                              }}
                              title={`MR Compliance: ${score}%`}
                            />
                          ))}
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <span>Active MRs: <strong>{dev.activeMrs}</strong></span>
                        <span>Bias: <strong style={{ color: dev.avgScore < 75 ? 'var(--color-danger)' : 'white' }}>{dev.avgScore < 75 ? 'Over-engineering' : 'Compliant'}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card">
                <h2>Scope Creep Frequency Patterns</h2>
                <p style={{ marginBottom: '1.25rem' }}>Top code-level actions leading to unplanned feature bloat.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      <span>Unplanned Widget Addition (e.g. Export, Import, Search widgets)</span>
                      <strong>42% frequency</strong>
                    </div>
                    <div className="progress-container">
                      <div className="progress-fill" style={{ width: '42%', background: 'var(--color-danger)' }} />
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      <span>Unrelated Utilities Refactoring (sneaking cleanup into feature PR)</span>
                      <strong>30% frequency</strong>
                    </div>
                    <div className="progress-container">
                      <div className="progress-fill" style={{ width: '30%', background: 'var(--color-warning)' }} />
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      <span>UI settings Theme/Style Customizers</span>
                      <strong>18% frequency</strong>
                    </div>
                    <div className="progress-container">
                      <div className="progress-fill" style={{ width: '18%', background: 'var(--color-warning)' }} />
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      <span>Secondary API Integrations</span>
                      <strong>10% frequency</strong>
                    </div>
                    <div className="progress-container">
                      <div className="progress-fill" style={{ width: '10%', background: 'var(--primary)' }} />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Footer */}
          <footer style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <div>Scope Guardian AI - Hackathon Submission. Built using Antigravity.</div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>GitLab Orbit API Docs</a>
              <a href="https://github.com/masbroustudio/Scope-Guardian-AI" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>GitHub Repo</a>
            </div>
          </footer>
        </div>
      )}

    </div>
  );
}
