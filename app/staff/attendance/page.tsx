"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Clock, Search, MoreVertical, MoreHorizontal, User, UserPlus, Filter, Trash2, ShieldCheck } from "lucide-react";

export default function StaffAttendancePage() {
  const [children, setChildren] = useState([
    { id: 1, name: "Leo Smith", time: "08:32 AM", status: "present", photo: "LS" },
    { id: 2, name: "Mia Smith", time: "08:45 AM", status: "present", photo: "MS" },
    { id: 3, name: "Noah Wilson", time: "-", status: "absent", photo: "NW" },
    { id: 4, name: "Ava Wilson", time: "-", status: "absent", photo: "AW" },
    { id: 5, name: "Ethan Brown", time: "09:05 AM", status: "present", photo: "EB" },
    { id: 6, name: "Sophia Garcia", time: "-", status: "absent", photo: "SG" },
  ]);

  const toggleAttendance = (id: number) => {
    setChildren(children.map(child => {
      if (child.id === id) {
        const isCurrentlyPresent = child.status === "present";
        return {
          ...child,
          status: isCurrentlyPresent ? "absent" : "present",
          time: isCurrentlyPresent ? "-" : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return child;
    }));
  };

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Attendance Register</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Class: <strong>Sunflowers</strong> (3-4 yrs)</p>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <button className="btn btn-outline" style={{ padding: "0.75rem 1.25rem" }}>
            <Filter size={18} /> Filters
          </button>
          <button className="btn btn-primary">
            <ShieldCheck size={18} /> Submit Today's Log
          </button>
        </div>
      </header>

      <div className="card" style={{ marginBottom: "2rem", display: "flex", gap: "1rem", alignItems: "center", padding: "1rem 1.5rem" }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Search size={18} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
          <input 
            type="text" 
            placeholder="Search by name..." 
            style={{ width: "100%", padding: "0.75rem 1rem 0.75rem 3rem", borderRadius: "0.75rem", border: "1px solid #e2e8f0", background: "#f8fafc" }}
          />
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
            <tr>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Student</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Status</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Check-In Time</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)", textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {children.map((child) => (
              <tr key={child.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "var(--primary-light)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", color: "var(--primary)" }}>
                       {child.photo}
                    </div>
                    <span style={{ fontWeight: "600" }}>{child.name}</span>
                  </div>
                </td>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <button 
                    onClick={() => toggleAttendance(child.id)}
                    className={`btn ${child.status === 'present' ? 'badge-success' : 'badge-accent'}`} 
                    style={{ 
                      padding: "0.5rem 1rem", 
                      borderRadius: "0.75rem", 
                      fontSize: "0.75rem", 
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      border: "none",
                      cursor: "pointer",
                      width: "120px",
                      justifyContent: "center"
                    }}
                  >
                    {child.status === 'present' ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    {child.status === 'present' ? "IN SCHOOL" : "ABSENT"}
                  </button>
                </td>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: child.status === 'present' ? "var(--foreground)" : "var(--muted)" }}>
                    <Clock size={14} />
                    {child.time}
                  </div>
                </td>
                <td style={{ padding: "1rem 1.5rem", textAlign: "right" }}>
                   <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
                      <button className="btn btn-ghost" style={{ padding: "0.5rem" }}><MoreHorizontal size={18} /></button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
