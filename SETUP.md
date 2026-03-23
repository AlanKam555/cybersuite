# 🚀 CyberSuite Setup Guide

## Quick Start (Windows)

### Option 1: One-Click Startup (Recommended)

1. **Double-click** `Start-CyberSuite.bat` in the project root
2. Wait 5 seconds for both servers to start
3. Open browser: **http://localhost:5173**

### Option 2: Manual Setup

**Terminal 1 - Backend:**
```powershell
cd C:\Users\alank\.qclaw\workspace\CyberSuite\backend
pip install -r requirements.txt
py -m uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```powershell
cd C:\Users\alank\.qclaw\workspace\CyberSuite\frontend
npm install
npm run dev
```

Then open: **http://localhost:5173**

---

## 📋 Prerequisites

- **Python 3.14+** (use `py` launcher)
- **Node.js 18+** (npm)
- **Git** (for version control)

### Check Versions

```powershell
py --version
node --version
npm --version
git --version
```

---

## 🔧 Installation

### 1. Install Python Dependencies

```powershell
cd backend
pip install -r requirements.txt
```

### 2. Install Frontend Dependencies

```powershell
cd frontend
npm install
```

---

## 🎯 Features

### 1. 🔴 Purple Team Dashboard
- Real-time attack vs defense tracking
- Automated red team attack simulation
- Blue team defense response automation
- Live threat intelligence feed

### 2. 🕵️ OSINT Recon Tool
- Domain reconnaissance
- Email enumeration
- IP geolocation & port scanning
- Username search across platforms
- Social media footprinting

### 3. 🛡️ Incident Response Playbook
- Pre-built incident response workflows
- Automated threat containment
- Evidence collection
- Timeline reconstruction
- Compliance reporting

### 4. 📡 Packet Sniffer Analyzer
- Real-time network traffic capture
- Protocol analysis (HTTP, HTTPS, DNS, SSH, FTP)
- Threat detection rules
- Traffic visualization
- Export to PCAP format

### 5. 🤖 AI-Powered Pentest Assistant
- Automated vulnerability scanning
- CVE database integration
- Exploit suggestions
- Remediation recommendations
- Security best practices

---

## 📊 API Endpoints

### Dashboard
- `GET /api/dashboard/summary` - Overall threat metrics

### Purple Team
- `POST /api/purple/alerts` - Create alert
- `GET /api/purple/alerts` - List alerts
- `POST /api/purple/respond` - Respond to threat
- `POST /api/purple/simulate` - Simulate attack
- `GET /api/purple/metrics` - Attack/Defense metrics

### OSINT
- `POST /api/osint/recon` - Start reconnaissance
- `GET /api/osint/history` - Recon history
- `GET /api/osint/summary` - OSINT summary

### Incident Response
- `POST /api/incident/create` - Create incident
- `GET /api/incident/list` - List incidents
- `POST /api/incident/action` - Take action
- `GET /api/incident/playbooks` - Available playbooks
- `GET /api/incident/metrics` - Incident metrics

### Packet Sniffer
- `POST /api/sniffer/capture` - Start packet capture
- `GET /api/sniffer/packets` - Get captured packets
- `GET /api/sniffer/stats` - Traffic statistics
- `POST /api/sniffer/analyze` - Analyze traffic pattern

### AI Pentest
- `POST /api/pentest/scan` - Start pentest scan
- `GET /api/pentest/reports` - Get reports
- `GET /api/pentest/report/{id}` - Get specific report
- `GET /api/pentest/metrics` - Pentest metrics

---

## 🎨 UI/UX

- **Dark Cyber Theme**: Deep space background (#0B0F1A) with cyber cyan (#00D4FF), red (#FF3366), green (#00FF88), amber (#FFB800)
- **Responsive Design**: Works on desktop, tablet, mobile
- **Real-time Updates**: Live threat gauge, packet capture, incident tracking
- **Intuitive Navigation**: 6-module sidebar with status indicators

---

## 🔐 Security & Ethics

⚠️ **IMPORTANT:**
- Only use on networks you own or have explicit permission to test
- Comply with all applicable laws and regulations
- This tool is for authorized security testing only
- Unauthorized access to computer systems is illegal

---

## 🛠️ Troubleshooting

### Port Already in Use
```powershell
# Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### npm install fails
```powershell
npm cache clean --force
npm install
```

### Python module not found
```powershell
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall
```

### CORS errors
- Make sure backend is running on `http://localhost:8000`
- Frontend proxy is configured in `vite.config.js`

---

## 📁 Project Structure

```
CyberSuite/
├── backend/
│   ├── main.py                 # FastAPI server (all 5 modules)
│   ├── requirements.txt         # Python dependencies
│   └── cybersuite.db           # SQLite database (auto-created)
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Main React component
│   │   ├── main.jsx            # React entry point
│   │   └── index.css           # TailwindCSS + cyber theme
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
├── Start-CyberSuite.bat        # One-click startup script
├── package.json                # Root config
└── README.md                   # This file
```

---

## 🚀 Deployment

### Local Development
```powershell
npm run dev
```

### Production Build
```powershell
npm run build
```

### Docker (Future)
```bash
docker build -t cybersuite .
docker run -p 8000:8000 -p 5173:5173 cybersuite
```

---

## 📚 Documentation

- **API Docs**: http://localhost:8000/docs (Swagger UI)
- **ReDoc**: http://localhost:8000/redoc
- **GitHub**: https://github.com/AlanKam555/cybersuite

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

---

## 📝 License

MIT License - See LICENSE file

---

## 🎓 Learning Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [CIS Controls](https://www.cisecurity.org/controls)
- [MITRE ATT&CK](https://attack.mitre.org/)

---

**Built with ❤️ for security professionals**

Questions? Issues? Open a GitHub issue or contact the maintainers.
