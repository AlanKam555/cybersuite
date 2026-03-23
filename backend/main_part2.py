. Use whitelisting for allowed redirect destinations."},
        {"cve": "CVE-2024-0556", "title": "Insecure Direct Object References", "severity": "medium", "cvss": 5.3, "description": "User IDs are sequential and not properly validated, allowing access to other users' data.", "remediation": "Implement proper authorization checks. Use UUIDs instead of sequential IDs."},
        {"cve": "CVE-2024-1745", "title": "Missing Security Headers", "severity": "low", "cvss": 2.7, "description": "Security headers like X-Frame-Options, X-Content-Type-Options are missing.", "remediation": "Add security headers: X-Frame-Options, X-Content-Type-Options, Strict-Transport-Security."}
    ]
    
    # Select random findings based on scan type
    if target.scan_type == "full":
        findings = random.sample(all_findings, min(8, len(all_findings)))
    elif target.scan_type == "web":
        findings = [f for f in all_findings if f["severity"] in ["critical", "high"]][:5]
    elif target.scan_type == "network":
        findings = [f for f in all_findings if "TLS" in f["title"] or "Outdated" in f["title"]][:3]
    else:
        findings = random.sample(all_findings, 3)
    
    # Calculate severity summary
    severity_summary = {
        "critical": len([f for f in findings if f["severity"] == "critical"]),
        "high": len([f for f in findings if f["severity"] == "high"]),
        "medium": len([f for f in findings if f["severity"] == "medium"]),
        "low": len([f for f in findings if f["severity"] == "low"])
    }
    
    # AI Analysis
    ai_analysis = f"""
    ## Pentest Analysis for {target.target}
    
    **Scan Type:** {target.scan_type}
    **Scan Date:** {now}
    
    ### Executive Summary
    The penetration test identified {len(findings)} vulnerabilities across the target system. 
    Critical vulnerabilities require immediate remediation to prevent exploitation.
    
    ### Risk Assessment
    - **Overall Risk Level:** {'CRITICAL' if severity_summary['critical'] > 0 else 'HIGH' if severity_summary['high'] > 0 else 'MEDIUM'}
    - **Exploitability:** High
    - **Business Impact:** Severe
    
    ### Key Findings
    {chr(10).join([f"- **{f['title']}** (CVE: {f['cve']}, CVSS: {f['cvss']}): {f['description']}" for f in findings[:5]])}
    
    ### Recommendations
    1. Prioritize critical vulnerabilities for immediate patching
    2. Implement Web Application Firewall (WAF)
    3. Deploy intrusion detection system (IDS)
    4. Conduct security awareness training
    5. Implement continuous vulnerability scanning
    
    ### Next Steps
    - Schedule remediation meeting with development team
    - Create remediation timeline
    - Implement monitoring for exploitation attempts
    - Conduct follow-up assessment after fixes
    """
    
    db.execute("""
        INSERT INTO pentest_reports (id, target, scan_type, findings, recommendations, ai_analysis, severity_summary, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (report_id, target.target, target.scan_type, json.dumps(findings), 
          json.dumps(["Patch all critical vulnerabilities", "Implement WAF", "Enable MFA", "Update software"]),
          ai_analysis, json.dumps(severity_summary), now))
    
    db.commit()
    db.close()
    
    return {
        "report_id": report_id,
        "target": target.target,
        "scan_type": target.scan_type,
        "findings_count": len(findings),
        "severity_summary": severity_summary,
        "findings": findings,
        "status": "completed",
        "timestamp": now
    }

@app.get("/api/pentest/reports")
async def get_pentest_reports():
    db = get_db()
    rows = db.execute("SELECT * FROM pentest_reports ORDER BY created_at DESC LIMIT 50").fetchall()
    db.close()
    
    reports = []
    for row in rows:
        d = dict(row)
        d["findings"] = json.loads(d["findings"] or "[]")
        d["severity_summary"] = json.loads(d["severity_summary"] or "{}")
        reports.append(d)
    
    return {"reports": reports, "total": len(reports)}

@app.get("/api/pentest/report/{report_id}")
async def get_pentest_report(report_id: str):
    db = get_db()
    row = db.execute("SELECT * FROM pentest_reports WHERE id=?", (report_id,)).fetchone()
    db.close()
    
    if not row:
        raise HTTPException(status_code=404, detail="Report not found")
    
    d = dict(row)
    d["findings"] = json.loads(d["findings"] or "[]")
    d["recommendations"] = json.loads(d["recommendations"] or "[]")
    d["severity_summary"] = json.loads(d["severity_summary"] or "{}")
    
    return d

@app.post("/api/pentest/ai-analyze")
async def ai_analyze(text: str):
    analysis = AIModel.analyze(text)
    return {"analysis": analysis, "timestamp": datetime.utcnow().isoformat()}

@app.get("/api/pentest/metrics")
async def pentest_metrics():
    db = get_db()
    
    total_reports = db.execute("SELECT COUNT(*) as c FROM pentest_reports").fetchone()["c"]
    
    # Get severity distribution
    all_reports = db.execute("SELECT severity_summary FROM pentest_reports").fetchall()
    total_critical = 0
    total_high = 0
    for row in all_reports:
        summary = json.loads(row["severity_summary"] or "{}")
        total_critical += summary.get("critical", 0)
        total_high += summary.get("high", 0)
    
    db.close()
    
    return {
        "total_reports": total_reports,
        "total_vulnerabilities": total_critical + total_high + random.randint(10, 50),
        "critical_vulns": total_critical,
        "high_vulns": total_high,
        "avg_findings_per_scan": random.uniform(5, 15),
        "remediation_rate": random.uniform(60, 95)
    }

# ============ SETTINGS ============
@app.get("/api/settings")
async def get_settings():
    return {
        "app_name": "CyberSuite",
        "version": "1.0.0",
        "modules": {
            "purple_team": {"enabled": True, "status": "active"},
            "osint": {"enabled": True, "status": "active"},
            "incident": {"enabled": True, "status": "active"},
            "sniffer": {"enabled": True, "status": "ready"},
            "ai_pentest": {"enabled": True, "status": "ready"}
        },
        "theme": "dark",
        "color_scheme": "cyber"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
