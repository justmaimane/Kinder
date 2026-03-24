import prisma from "@/lib/prisma";
import { ClipboardList, Download, Filter, Search, ShieldCheck, User, Clock, ShieldAlert } from "lucide-react";

export default async function AdminAuditLogPage() {
  const auditLogs = [
    { event: "CHECK_IN", actor: "Staff Sarah", target: "Leo Smith", time: "08:32 AM Today", status: "success" },
    { event: "CODE_GEN", actor: "Admin Alice", target: "New Code: K7X2PM", time: "08:15 AM Today", status: "success" },
    { event: "UNAUTH_COLLECTION_ATTEMPT", actor: "Unidentified", target: "Mia Smith", time: "04:15 PM Yesterday", status: "failed" },
    { event: "CHECK_OUT", actor: "Staff Mike", target: "Ethan Brown", time: "05:00 PM Yesterday", status: "success" },
    { event: "CLASS_CHANGE", actor: "Admin Alice", target: "Noah Wilson (Sunflowers -> Butterflies)", time: "09:00 AM 22 Mar", status: "success" },
  ];

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Security & Audit Log</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Immutable record of all critical school events</p>
        </div>
        <button className="btn btn-primary">
          <Download size={18} />
          Export CSV
        </button>
      </header>

      <div className="card" style={{ marginBottom: "2rem", display: "flex", gap: "1rem", alignItems: "center", padding: "1rem 1.5rem" }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Search size={18} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
          <input 
            type="text" 
            placeholder="Search by student, actor or event type..." 
            style={{ width: "100%", padding: "0.75rem 1rem 0.75rem 3rem", borderRadius: "0.75rem", border: "1px solid #e2e8f0", background: "#f8fafc" }}
          />
        </div>
        <button className="btn btn-outline" style={{ padding: "0.75rem 1.25rem" }}>
          <Filter size={18} />
          Filters
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
            <tr>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Timestamp</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Event Type</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Actor</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Description / Target</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {auditLogs.map((log, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem" }}>
                    <Clock size={14} color="var(--muted)" />
                    {log.time}
                  </div>
                </td>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <div className="badge" style={{ background: "#eff6ff", color: "#1d4ed8", fontWeight: "700", fontSize: "0.7rem" }}>{log.event}</div>
                </td>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem" }}>
                    <User size={14} color="var(--muted)" />
                    {log.actor}
                  </div>
                </td>
                <td style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600" }}>{log.target}</td>
                <td style={{ padding: "1rem 1.5rem" }}>
                   {log.status === 'success' ? (
                     <div style={{ color: "var(--success)", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem", fontWeight: "700" }}>
                       <ShieldCheck size={16} /> Verified
                     </div>
                   ) : (
                     <div style={{ color: "var(--error)", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem", fontWeight: "700" }}>
                       <ShieldAlert size={16} /> Flagged
                     </div>
                   )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
