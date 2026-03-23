import { useState, useEffect, useCallback } from 'react'

// ============ ICONS ============
const Ic = {
  Shield: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Zap: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  AlertTriangle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  Search: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  Network: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="5" r="3"/><line x1="12" y1="8" x2="12" y2="16"/><circle cx="12" cy="19" r="3"/></svg>,
  Mail: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  AlertCircle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  Activity: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Cpu: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>,
  BarChart: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>,
  Loader: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>,
  Plus: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  X: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Check: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>,
  ChevronDown: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>,
  Play: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
  Pause: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>,
  Download: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Settings: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24"/></svg>,
  Menu: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Globe: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Code: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  Eye: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Trash: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>,
  Edit: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Copy: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
}

// ============ API HELPER ============
const API = {
  async get(path) {
    const res = await fetch('/api' + path)
    if (!res.ok) throw new Error('API error ' + res.status)
    return res.json()
  },
  async post(path, body) {
    const res = await fetch('/api' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    })
    if (!res.ok) throw new Error('API error ' + res.status)
    return res.json()
  }
}

// ============ THREAT GAUGE COMPONENT ============
function ThreatGauge({ score, size = 180 }) {
  const r = (size / 2) - 15
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const color = score < 30 ? '#00FF88' : score < 60 ? '#FFB800' : '#FF3366'
  const label = score < 30 ? 'Low Risk' : score < 60 ? 'Medium Risk' : 'High Risk'
  
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1E3A5F" strokeWidth="12"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="12" 
              strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
              transform={`rotate(-90 ${size/2} ${size/2})`}
              style={{ transition: 'stroke-dashoffset 1.5s ease-out', filter: `drop-shadow(0 0 8px ${color}88)` }}/>
      <text x={size/2} y={size/2 - 8} textAnchor="middle" fill={color} fontSize={size*0.2} fontWeight="800">{score}</text>
      <text x={size/2} y={size/2 + 16} textAnchor="middle" fill="#94A3B8" fontSize={size*0.07}>{label}</text>
    </svg>
  )
}

// ============ SIDEBAR COMPONENT ============
function Sidebar({ active, setActive }) {
  const nav = [
    { id: 'dashboard', label: 'Dashboard', icon: Ic.BarChart },
    { id: 'purple', label: 'Purple Team', icon: Ic.Zap },
    { id: 'osint', label: 'OSINT Recon', icon: Ic.Search },
    { id: 'incident', label: 'Incident Response', icon: Ic.AlertCircle },
    { id: 'sniffer', label: 'Packet Sniffer', icon: Ic.Activity },
    { id: 'pentest', label: 'AI Pentest', icon: Ic.Cpu }
  ]
  
  return (
    <nav className="w-56 bg-space-surface border-r border-space-border flex flex-col py-4 shrink-0">
      <div className="px-4 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-cyber-cyan/20 flex items-center justify-center text-cyber-cyan text-xl">
          <Ic.Shield />
        </div>
        <div>
          <p className="text-white font-bold text-sm">CyberSuite</p>
          <p className="text-gray-500 text-xs">Red & Blue Team</p>
        </div>
      </div>
      
      <div className="flex-1 px-3 space-y-1">
        {nav.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              active === item.id 
                ? 'text-cyber-cyan bg-space-bg border-l-[3px] border-cyber-cyan' 
                : 'text-gray-400 hover:text-white hover:bg-space-bg/50'
            }`}>
            <item.icon />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      
      <div className="px-4 pt-4 border-t border-space-border">
        <div className="bg-cyber-red/10 border border-cyber-red/20 rounded-lg p-3">
          <p className="text-cyber-red text-xs font-semibold mb-1">⚠️ Ethical Use</p>
          <p className="text-gray-500 text-xs">Only test authorized systems</p>
        </div>
      </div>
    </nav>
  )
}

// ============ DASHBOARD PAGE ============
function Dashboard({ data }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">CyberSuite Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Professional Red & Blue Team Toolkit</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="cyber-card flex flex-col items-center justify-center py-10">
          <ThreatGauge score={data?.threat_score || 0} size={160}/>
          <p className="text-gray-400 text-xs mt-3">Overall Threat Score</p>
        </div>
        
        <div className="space-y-4">
          <div className="cyber-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyber-red/10 flex items-center justify-center text-cyber-red"><Ic.AlertTriangle /></div>
              <div>
                <p className="text-white font-semibold text-lg">{data?.purple_active || 0}</p>
                <p className="text-gray-400 text-xs">Active Threats</p>
              </div>
            </div>
          </div>
          
          <div className="cyber-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyber-amber/10 flex items-center justify-center text-cyber-amber"><Ic.AlertCircle /></div>
              <div>
                <p className="text-white font-semibold text-lg">{data?.incidents_open || 0}</p>
                <p className="text-gray-400 text-xs">Open Incidents</p>
              </div>
            </div>
          </div>
          
          <div className="cyber-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 flex items-center justify-center text-cyber-cyan"><Ic.Activity /></div>
              <div>
                <p className="text-white font-semibold text-lg">{data?.packets_captured || 0}</p>
                <p className="text-gray-400 text-xs">Packets Captured</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="cyber-card">
          <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2"><Ic.Zap /> Modules Status</h3>
          <div className="space-y-2">
            {[
              { name: 'Purple Team', status: 'active', icon: Ic.Zap },
              { name: 'OSINT Recon', status: 'active', icon: Ic.Search },
              { name: 'Incident Response', status: 'active', icon: Ic.AlertCircle },
              { name: 'Packet Sniffer', status: 'ready', icon: Ic.Activity },
              { name: 'AI Pentest', status: 'ready', icon: Ic.Cpu }
            ].map((mod, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-space-bg rounded-lg">
                <div className="flex items-center gap-2">
                  <mod.icon />
                  <span className="text-sm text-gray-300">{mod.name}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${mod.status === 'active' ? 'bg-cyber-green/20 text-cyber-green' : 'bg-cyber-cyan/20 text-cyber-cyan'}`}>
                  {mod.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="cyber-card">
        <h3 className="text-white font-semibold text-sm mb-4">Quick Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-space-bg rounded-lg p-4 text-center">
            <p className="text-cyber-red text-2xl font-bold">{data?.purple_total || 0}</p>
            <p className="text-gray-400 text-xs mt-1">Total Alerts</p>
          </div>
          <div className="bg-space-bg rounded-lg p-4 text-center">
            <p className="text-cyber-amber text-2xl font-bold">{data?.osint_total || 0}</p>
            <p className="text-gray-400 text-xs mt-1">OSINT Recons</p>
          </div>
          <div className="bg-space-bg rounded-lg p-4 text-center">
            <p className="text-cyber-cyan text-2xl font-bold">{data?.incidents_total || 0}</p>
            <p className="text-gray-400 text-xs mt-1">Incidents</p>
          </div>
          <div className="bg-space-bg rounded-lg p-4 text-center">
            <p className="text-cyber-green text-2xl font-bold">{data?.reports_total || 0}</p>
            <p className="text-gray-400 text-xs mt-1">Reports</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============ PURPLE TEAM PAGE ============
function PurpleTeam() {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ name: '', type: '', severity: 'high', source: '', target: '' })
  
  const loadAlerts = useCallback(async () => {
    try {
      const data = await API.get('/purple/alerts')
      setAlerts(data.alerts || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [])
  
  useEffect(() => { loadAlerts() }, [loadAlerts])
  
  const handleCreate = async () => {
    if (!form.name || !form.type) return
    try {
      await API.post('/purple/alerts', form)
      setForm({ name: '', type: '', severity: 'high', source: '', target: '' })
      setShowCreate(false)
      loadAlerts()
    } catch (e) { console.error(e) }
  }
  
  const handleRespond = async (alertId, action) => {
    try {
      await API.post('/purple/respond', { action, target: alertId })
      loadAlerts()
    } catch (e) { console.error(e) }
  }
  
  const handleSimulate = async () => {
    try {
      await API.post('/purple/simulate', {})
      loadAlerts()
    } catch (e) { console.error(e) }
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Purple Team</h1>
          <p className="text-gray-400 text-sm mt-1">Attack & Defense Coordination</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleSimulate} className="cyber-btn-danger flex items-center gap-2"><Ic.Play /> Simulate Attack</button>
          <button onClick={() => setShowCreate(true)} className="cyber-btn-primary flex items-center gap-2"><Ic.Plus /> New Alert</button>
        </div>
      </div>
      
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-space-surface border border-space-border rounded-2xl p-6 w-full max-w-lg">
            <h3 className="text-white font-bold text-lg mb-4">Create Alert</h3>
            <div className="space-y-4">
              <input placeholder="Alert Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full"/>
              <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="w-full">
                <option value="">Select Type</option>
                <option value="injection">SQL Injection</option>
                <option value="recon">Port Scanning</option>
                <option value="brute">Brute Force</option>
                <option value="phishing">Phishing</option>
                <option value="malware">Malware</option>
              </select>
              <select value={form.severity} onChange={e => setForm({...form, severity: e.target.value})} className="w-full">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
              <input placeholder="Source IP" value={form.source} onChange={e => setForm({...form, source: e.target.value})} className="w-full"/>
              <input placeholder="Target IP" value={form.target} onChange={e => setForm({...form, target: e.target.value})} className="w-full"/>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowCreate(false)} className="cyber-btn-ghost flex-1">Cancel</button>
              <button onClick={handleCreate} className="cyber-btn-primary flex-1">Create</button>
            </div>
          </div>
        </div>
      )}
      
      {loading ? (
        <div className="text-center py-16 text-gray-400"><Ic.Loader /> Loading...</div>
      ) : alerts.length === 0 ? (
        <div className="cyber-card text-center py-16">
          <div className="text-5xl mb-4">🎯</div>
          <h3 className="text-white font-semibold text-lg mb-2">No Alerts</h3>
          <p className="text-gray-400 text-sm mb-6">Simulate an attack or create a new alert</p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map(alert => (
            <div key={alert.id} className="cyber-card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white font-semibold">{alert.name}</h3>
                  <p className="text-gray-400 text-xs mt-1">{alert.type} • {alert.source} → {alert.target}</p>
                </div>
                <span className={`risk-badge ${alert.severity}`}>{alert.severity}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleRespond(alert.id, 'block_ip')} className="cyber-btn-danger text-xs flex items-center gap-1"><Ic.X /> Block</button>
                <button onClick={() => handleRespond(alert.id, 'isolate')} className="cyber-btn-primary text-xs flex items-center gap-1"><Ic.Shield /> Isolate</button>
                <button onClick={() => handleRespond(alert.id, 'investigate')} className="cyber-btn-ghost text-xs flex items-center gap-1"><Ic.Search /> Investigate</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ============ OSINT PAGE ============
function OSINT() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ target: '', type: 'domain' })
  const [results, setResults] = useState(null)
  
  const handleRecon = async () => {
    if (!form.target) return
    setLoading(true)
    try {
      const data = await API.post('/osint/recon', form)
      setResults(data)
      loadHistory()
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }
  
  const loadHistory = useCallback(async () => {
    try {
      const data = await API.get('/osint/history')
      setHistory(data.history || [])
    } catch (e) { console.error(e) }
  }, [])
  
  useEffect(() => { loadHistory() }, [loadHistory])
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">OSINT Recon</h1>
        <p className="text-gray-400 text-sm mt-1">Open Source Intelligence Gathering</p>
      </div>
      
      <div className="cyber-card">
        <h3 className="text-white font-semibold mb-4">Target Reconnaissance</h3>
        <div className="space-y-4">
          <div className="flex gap-3">
            <input placeholder="Target (domain, email, IP, username)" value={form.target} onChange={e => setForm({...form, target: e.target.value})} className="flex-1"/>
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="w-40">
              <option value="domain">Domain</option>
              <option value="email">Email</option>
              <option value="ip">IP Address</option>
              <option value="username">Username</option>
              <option value="social">Social Media</option>
            </select>
            <button onClick={handleRecon} disabled={loading} className="cyber-btn-primary flex items-center gap-2">
              {loading ? <><Ic.Loader /> Scanning...</> : <><Ic.Search /> Scan</>}
            </button>
          </div>
        </div>
      </div>
      
      {results && (
        <div className="cyber-card">
          <h3 className="text-white font-semibold mb-4">Results for {results.target}</h3>
          <pre className="bg-space-bg rounded-lg p-4 text-xs text-cyber-green overflow-auto max-h-96 font-mono">
            {JSON.stringify(results.results, null, 2)}
          </pre>
        </div>
      )}
      
      {history.length > 0 && (
        <div className="cyber-card">
          <h3 className="text-white font-semibold mb-4">Recent Recons</h3>
          <div className="space-y-2">
            {history.slice(0, 10).map(item => (
              <div key={item.id} className="bg-space-bg rounded-lg p-3 flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-mono">{item.target}</p>
                  <p className="text-gray-500 text-xs">{item.type}</p>
                </div>
                <span className="text-gray-400 text-xs">{new Date(item.created_at).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ============ INCIDENT RESPONSE PAGE ============
function IncidentResponse() {
  const [incidents, setIncidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ title: '', severity: 'high', type: 'phishing', description: '' })
  
  const loadIncidents = useCallback(async () => {
    try {
      const data = await API.get('/incident/list')
      setIncidents(data.incidents || [])
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }, [])
  
  useEffect(() => { loadIncidents() }, [loadIncidents])
  
  const handleCreate = async () => {
    if (!form.title) return
    try {
      await API.post('/incident/create', form)
      setForm({ title: '', severity: 'high', type: 'phishing', description: '' })
      setShowCreate(false)
      loadIncidents()
    } catch (e) { console.error(e) }
  }
  
  const handleAction = async (incidentId, action) => {
    try {
      await API.post('/incident/action', { incident_id: incidentId, action })
      loadIncidents()
    } catch (e) { console.error(e) }
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Incident Response</h1>
          <p className="text-gray-400 text-sm mt-1">Automated Incident Management</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="cyber-btn-primary flex items-center gap-2"><Ic.Plus /> New Incident</button>
      </div>
      
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-space-surface border border-space-border rounded-2xl p-6 w-full max-w-lg">
            <h3 className="text-white font-bold text-lg mb-4">Create Incident</h3>
            <div className="space-y-4">
              <input placeholder="Incident Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full"/>
              <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="w-full">
                <option value="phishing">Phishing Attack</option>
                <option value="ransomware">Ransomware</option>
                <option value="data_breach">Data Breach</option>
                <option value="insider_threat">Insider Threat</option>
                <option value="ddos">DDoS Attack</option>
              </select>
              <select value={form.severity} onChange={e => setForm({...form, severity: e.target.value})} className="w-full">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
              <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full h-24"/>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowCreate(false)} className="cyber-btn-ghost flex-1">Cancel</button>
              <button onClick={handleCreate} className="cyber-btn-primary flex-1">Create</button>
            </div>
          </div>
        </div>
      )}
      
      {loading ? (
        <div className="text-center py-16 text-gray-400"><Ic.Loader /> Loading...</div>
      ) : incidents.length === 0 ? (
        <div className="cyber-card text-center py-16">
          <div className="text-5xl mb-4">📋</div>
          <h3 className="text-white font-semibold text-lg mb-2">No Incidents</h3>
          <p className="text-gray-400 text-sm">Create a new incident to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {incidents.map(incident => (
            <div key={incident.id} className="cyber-card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white font-semibold">{incident.title}</h3>
                  <p className="text-gray-400 text-xs mt-1">{incident.type} • {incident.status}</p>
                </div>
                <span className={`risk-badge ${incident.severity}`}>{incident.severity}</span>
              </div>
              <p className="text-gray-300 text-sm mb-3">{incident.description}</p>
              <div className="flex gap-2">
                {incident.status === 'open' && (
                  <>
                    <button onClick={() => handleAction(incident.id, 'investigate')} className="cyber-btn-primary text-xs flex items-center gap-1"><Ic.Search /> Investigate</button>
                    <button onClick={() => handleAction(incident.id, 'escalate')} className="cyber-btn-danger text-xs flex items-center gap-1"><Ic.AlertTriangle /> Escalate</button>
                    <button onClick={() => handleAction(incident.id, 'resolve')} className="cyber-btn-ghost text-xs flex items-center gap-1"><Ic.Check /> Resolve</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ============ PACKET SNIFFER PAGE ============
function PacketSniffer() {
  const [packets, setPackets] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [capturing, setCapturing] = useState(false)
  
  const handleCapture = async () => {
    setCapturing(true)
    try {
      await API.post('/sniffer/capture', { duration: 30, max_packets: 500 })
      loadPackets()
      loadStats()
    } catch (e) { console.error(e) } finally { setCapturing(false) }
  }
  
  const loadPackets = useCallback(async () => {
    setLoading(true)
    try {
      const data = await API.get('/sniffer/packets?limit=50')
      setPackets(data.packets || [])
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }, [])
  
  const loadStats = useCallback(async () => {
    try {
      const data = await API.get('/sniffer/stats')
      setStats(data)
    } catch (e) { console.error(e) }
  }, [])
  
  useEffect(() => { loadPackets(); loadStats() }, [loadPackets, loadStats])
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Packet Sniffer</h1>
          <p className="text-gray-400 text-sm mt-1">Network Traffic Analysis</p>
        </div>
        <button onClick={handleCapture} disabled={capturing} className="cyber-btn-primary flex items-center gap-2">
          {capturing ? <><Ic.Loader /> Capturing...</> : <><Ic.Play /> Start Capture</>}
        </button>
      </div>
      
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="cyber-card text-center">
            <p className="text-cyber-cyan text-2xl font-bold">{stats.total_packets}</p>
            <p className="text-gray-400 text-xs mt-1">Total Packets</p>
          </div>
          <div className="cyber-card text-center">
            <p className="text-cyber-amber text-2xl font-bold">{stats.packets_per_minute}</p>
            <p className="text-gray-400 text-xs mt-1">Packets/Min</p>
          </div>
          <div className="cyber-card text-center">
            <p className="text-cyber-red text-2xl font-bold">{stats.threat_indicators}</p>
            <p className="text-gray-400 text-xs mt-1">Threats</p>
          </div>
          <div className="cyber-card text-center">
            <p className="text-cyber-green text-2xl font-bold">{stats.anomalies_detected}</p>
            <p className="text-gray-400 text-xs mt-1">Anomalies</p>
          </div>
        </div>
      )}
      
      {loading ? (
        <div className="text-center py-16 text-gray-400"><Ic.Loader /> Loading packets...</div>
      ) : packets.length === 0 ? (
        <div className="cyber-card text-center py-16">
          <div className="text-5xl mb-4">📡</div>
          <h3 className="text-white font-semibold text-lg mb-2">No Packets Captured</h3>
          <p className="text-gray-400 text-sm">Start a capture to analyze network traffic</p>
        </div>
      ) : (
        <div className="cyber-card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-space-border">
                <th className="text-left py-2 px-3 text-gray-400">Time</th>
                <th className="text-left py-2 px-3 text-gray-400">Source IP</th>
                <th className="text-left py-2 px-3 text-gray-400">Dest IP</th>
                <th className="text-left py-2 px-3 text-gray-400">Protocol</th>
                <th className="text-left py-2 px-3 text-gray-400">Size</th>
                <th className="text-left py-2 px-3 text-gray-400">Info</th>
              </tr>
            </thead>
            <tbody>
              {packets.map((pkt, i) => (
                <tr key={i} className="border-b border-space-border/50 hover:bg-space-bg/50">
                  <td className="py-2 px-3 text-gray-400 text-xs">{new Date(pkt.timestamp).toLocaleTimeString()}</td>
                  <td className="py-2 px-3 text-cyber-cyan font-mono text-xs">{pkt.src_ip}</td>
                  <td className="py-2 px-3 text-cyber-green font-mono text-xs">{pkt.dst_ip}</td>
                  <td className="py-2 px-3"><span className="text-xs px-2 py-1 rounded bg-space-bg text-cyber-amber">{pkt.protocol}</span></td>
                  <td className="py-2 px-3 text-gray-400 text-xs">{pkt.size}B</td>
                  <td className="py-2 px-3 text-gray-300 text-xs truncate">{pkt.info}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ============ AI PENTEST PAGE ============
function AIPentest() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [form, setForm] = useState({ target: '', scan_type: 'full' })
  const [currentReport, setCurrentReport] = useState(null)
  
  const loadReports = useCallback(async () => {
    setLoading(true)
    try {
      const data = await API.get('/pentest/reports')
      setReports(data.reports || [])
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }, [])
  
  useEffect(() => { loadReports() }, [loadReports])
  
  const handleScan = async () => {
    if (!form.target) return
    setScanning(true)
    try {
      const data = await API.post('/pentest/scan', form)
      setCurrentReport(data)
      loadReports()
    } catch (e) { console.error(e) } finally { setScanning(false) }
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">AI Pentest Assistant</h1>
        <p className="text-gray-400 text-sm mt-1">Automated Vulnerability Assessment</p>
      </div>
      
      <div className="cyber-card">
        <h3 className="text-white font-semibold mb-4">Start Pentest Scan</h3>
        <div className="space-y-4">
          <div className="flex gap-3">
            <input placeholder="Target (IP, domain, or URL)" value={form.target} onChange={e => setForm({...form, target: e.target.value})} className="flex-1"/>
            <select value={form.scan_type} onChange={e => setForm({...form, scan_type: e.target.value})} className="w-40">
              <option value="full">Full Scan</option>
              <option value="web">Web App</option>
              <option value="network">Network</option>
              <option value="quick">Quick</option>
            </select>
            <button onClick={handleScan} disabled={scanning} className="cyber-btn-primary flex items-center gap-2">
              {scanning ? <><Ic.Loader /> Scanning...</> : <><Ic.Cpu /> Scan</>}
            </button>
          </div>
        </div>
      </div>
      
      {currentReport && (
        <div className="cyber-card">
          <h3 className="text-white font-semibold mb-4">Scan Results: {currentReport.target}</h3>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-space-bg rounded-lg p-4 text-center">
              <p className="text-cyber-red text-2xl font-bold">{currentReport.severity_summary.critical}</p>
              <p className="text-gray-400 text-xs mt-1">Critical</p>
            </div>
            <div className="bg-space-bg rounded-lg p-4 text-center">
              <p className="text-cyber-red text-2xl font-bold">{currentReport.severity_summary.high}</p>
              <p className="text-gray-400 text-xs mt-1">High</p>
            </div>
            <div className="bg-space-bg rounded-lg p-4 text-center">
              <p className="text-cyber-amber text-2xl font-bold">{currentReport.severity_summary.medium}</p>
              <p className="text-gray-400 text-xs mt-1">Medium</p>
            </div>
            <div className="bg-space-bg rounded-lg p-4 text-center">
              <p className="text-cyber-cyan text-2xl font-bold">{currentReport.severity_summary.low}</p>
              <p className="text-gray-400 text-xs mt-1">Low</p>
            </div>
          </div>
          
          <h4 className="text-white font-semibold mb-3">Vulnerabilities Found</h4>
          <div className="space-y-3">
            {currentReport.findings.slice(0, 5).map((finding, i) => (
              <div key={i} className="bg-space-bg rounded-lg p-4 border-l-4" style={{borderColor: finding.severity === 'critical' ? '#FF3366' : finding.severity === 'high' ? '#FF6B35' : '#FFB800'}}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-white font-semibold text-sm">{finding.title}</p>
                    <p className="text-gray-400 text-xs">{finding.cve} • CVSS {finding.cvss}</p>
                  </div>
                  <span className={`risk-badge ${finding.severity}`}>{finding.severity}</span>
                </div>
                <p className="text-gray-300 text-xs mb-2">{finding.description}</p>
                <p className="text-cyber-green text-xs">✓ {finding.remediation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {!loading && reports.length > 0 && (
        <div className="cyber-card">
          <h3 className="text-white font-semibold mb-4">Recent Reports</h3>
          <div className="space-y-2">
            {reports.slice(0, 5).map(report => (
              <div key={report.id} className="bg-space-bg rounded-lg p-3 flex items-center justify-between hover:border-cyber-cyan border border-space-border cursor-pointer" onClick={() => setCurrentReport(report)}>
                <div>
                  <p className="text-white text-sm font-mono">{report.target}</p>
                  <p className="text-gray-500 text-xs">{report.scan_type} • {report.findings.length} findings</p>
                </div>
                <span className="text-gray-400 text-xs">{new Date(report.created_at).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ============ MAIN APP ============
export default function App() {
  const [page, setPage] = useState('dashboard')
  const [data, setData] = useState(null)
  
  useEffect(() => {
    const loadData = async () => {
      try {
        const d = await API.get('/dashboard/summary')
        setData(d)
      } catch (e) { console.error(e) }
    }
    loadData()
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [])
  
  const pages = {
    dashboard: <Dashboard data={data} />,
    purple: <PurpleTeam />,
    osint: <OSINT />,
    incident: <IncidentResponse />,
    sniffer: <PacketSniffer />,
    pentest: <AIPentest />
  }
  
  return (
    <div className="flex h-screen bg-space-bg overflow-hidden">
      <Sidebar active={page} setActive={setPage} />
      <main className="flex-1 overflow-y-auto p-6">
        {pages[page]}
      </main>
    </div>
  )
}
