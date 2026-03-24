import { AlertTriangle, ShieldCheck, Mail, Database, ChevronRight, Bell, ShieldAlert } from "lucide-react";

export default function StaffAlertsPage() {
  const alerts = [
    { title: "Invalid Code Entry", description: "Unauthorised collection code attempted for Mia Smith.", time: "10m ago", level: "critical" },
    { title: "Parent Notification Error", description: "SMS notification for Leo Smith check-in failed to send.", time: "1h ago", level: "warning" },
    { title: "System Update", description: "KinderCare Manager will undergo scheduled maintenance at 11:00 PM.", time: "4h ago", level: "info" },
  ];

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Active Security Alerts</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Real-time monitoring of school safety and operations</p>
        </div>
        <button className="btn btn-ghost" style={{ padding: "0.5rem" }}>Clear All</button>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {alerts.map((alert, i) => (
          <div key={i} className="card" style={{ display: "flex", gap: "1.5rem", padding: "1.5rem", background: alert.level === 'critical' ? "#fef2f2" : "#ffffff", border: alert.level === 'critical' ? "2px solid #fee2e2" : "1px solid #e2e8f0" }}>
            <div style={{ padding: "1rem", borderRadius: "1rem", background: alert.level === 'critical' ? '#fee2e2' : alert.level === 'warning' ? '#fef9c3' : '#eff6ff', height: "fit-content" }}>
              {alert.level === 'critical' && <ShieldAlert size={32} color="#b91c1c" />}
              {alert.level === 'warning' && <AlertTriangle size={32} color="#a16207" />}
              {alert.level === 'info' && <Bell size={32} color="#1d4ed8" />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                <h3 style={{ margin: 0, color: alert.level === 'critical' ? "#991b1b" : "inherit" }}>{alert.title}</h3>
                <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "var(--muted)" }}>{alert.time}</span>
              </div>
              <p style={{ margin: 0, fontSize: "0.9rem", color: alert.level === 'critical' ? "#991b1b" : "var(--muted)", lineHeight: "1.5" }}>{alert.description}</p>
              
              <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
                <button className="btn btn-primary" style={{ padding: "0.5rem 1rem", fontSize: "0.8rem", background: alert.level === 'critical' ? "#991b1b" : "var(--primary)" }}>Investigate</button>
                <button className="btn btn-ghost" style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}>Dismiss</button>
              </div>
            </div>
          </div>
        ))}

        <div className="card" style={{ border: "1px dashed #e2e8f0", background: "transparent", textAlign: "center", padding: "3rem", boxShadow: "none" }}>
          <ShieldCheck size={48} color="var(--success)" style={{ opacity: 0.3, marginBottom: "1rem" }} />
          <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>No other active threats or issues detected today.</p>
        </div>
      </div>
    </div>
  );
}
