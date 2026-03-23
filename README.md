# 🔥 CyberSuite — Professional Red & Blue Team Toolkit

**The Ultimate Penetration Testing & Defense Platform**

A comprehensive, easy-to-use cybersecurity toolkit combining 5 powerful modules in one unified dashboard.

---

## 🎯 Features

### 1. 🔴 **Purple Team Dashboard**
- Real-time attack vs defense tracking
- Automated red team attack simulation
- Blue team defense response automation
- Live threat intelligence feed
- Attack/Defense metrics and KPIs

### 2. 🕵️ **OSINT Recon Tool**
- Social media footprinting (Twitter, LinkedIn, GitHub)
- Email enumeration and validation
- Domain reconnaissance
- Subdomain discovery
- Technology stack detection
- Automated report generation

### 3. 🛡️ **Incident Response Playbook**
- Pre-built incident response workflows
- Automated threat containment
- Evidence collection and preservation
- Timeline reconstruction
- Automated remediation actions
- Compliance reporting (GDPR, HIPAA, PCI-DSS)

### 4. 📡 **Packet Sniffer Analyzer**
- Real-time network traffic capture
- Protocol analysis (HTTP, HTTPS, DNS, FTP, SSH)
- Payload inspection and decoding
- Threat detection rules
- Traffic visualization and heatmaps
- Export to PCAP format

### 5. 🤖 **AI-Powered Pentest Assistant**
- Local LLM integration (Ollama)
- Automated vulnerability analysis
- Exploit suggestion engine
- Remediation recommendations
- Security best practices advisor
- Real-time threat intelligence

---

## 🚀 Quick Start

### Prerequisites
- Python 3.14+
- Node.js 18+
- npm or yarn
- Ollama (for AI features)

### Installation

```bash
cd CyberSuite
pip install -r backend/requirements.txt
cd frontend && npm install
```

### Run

**Terminal 1 — Backend:**
```bash
cd backend
py -m uvicorn main:app --reload --port 8000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Open **http://localhost:5173** 🎉

---

## 📁 Project Structure

```
CyberSuite/
├── backend/
│   ├── main.py                 # FastAPI server
│   ├── requirements.txt         # Python dependencies
│   ├── modules/
│   │   ├── purple_team.py      # Attack/Defense tracking
│   │   ├── osint.py            # Reconnaissance
│   │   ├── incident.py         # Incident response
│   │   ├── sniffer.py          # Packet analysis
│   │   └── ai_pentest.py       # AI assistant
│   └── db/
│       └── cybersuite.db        # SQLite database
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── PurpleTeam.jsx
│   │   │   ├── OSINT.jsx
│   │   │   ├── Incident.jsx
│   │   │   ├── Sniffer.jsx
│   │   │   └── AIPentest.jsx
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ThreatGauge.jsx
│   │   │   └── shared.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── package.json
└── README.md
```

---

## 🔐 Security & Ethics

⚠️ **IMPORTANT:**
- Only use on networks you own or have explicit permission to test
- Comply with all applicable laws and regulations
- This tool is for authorized security testing only
- Unauthorized access to computer systems is illegal

---

## 🛠️ Tech Stack

- **Backend:** FastAPI, Python 3.14, SQLite, Ollama
- **Frontend:** React 18, Vite, TailwindCSS
- **Networking:** Scapy, nmap, requests
- **AI:** Ollama (local LLM)
- **Database:** SQLite

---

## 📊 Roadmap

- [ ] Multi-user support with role-based access
- [ ] Cloud deployment (AWS, Azure, GCP)
- [ ] Mobile app (iOS/Android)
- [ ] Advanced ML-based threat detection
- [ ] Integration with SIEM platforms
- [ ] Custom plugin system

---

## 📝 License

MIT License — See LICENSE file

---

## 🤝 Contributing

Contributions welcome! Please follow the code style and submit PRs.

---

**Built with ❤️ for security professionals**

GitHub: https://github.com/AlanKam555/cybersuite
