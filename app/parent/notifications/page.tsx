import prisma from "@/lib/prisma";
import { Bell, CheckCircle, Info, Clock, AlertTriangle, ShieldCheck } from "lucide-react";

export default async function ParentNotificationsPage() {
  const notifications = [
    { title: "Leo checked in", message: "Leo Smith arrived at kindergarten at 08:32 AM.", time: "2h ago", type: "success" },
    { title: "Menu Published", message: "Today's lunch menu: Stewed Beef & Basmati Rice.", time: "4h ago", type: "info" },
    { title: "Security Code Used", message: "One-time code X8K2P1 used by Uncle Bob.", time: "Yesterday", type: "warning" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: "1.5rem" }}>Notifications</h2>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Latest security and status updates</p>
        </div>
        <button className="btn btn-ghost" style={{ padding: "0.5rem" }}>Mark All Read</button>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {notifications.map((notif, i) => (
          <div key={i} className="card" style={{ padding: "1.25rem", background: "var(--card)", border: "1px solid var(--accent-light)", display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
            <div style={{ padding: "0.75rem", borderRadius: "1rem", background: notif.type === 'success' ? 'var(--success-light)' : notif.type === 'warning' ? 'var(--error-light)' : 'var(--primary-light)' }}>
              {notif.type === 'success' && <ShieldCheck size={24} color="var(--success)" />}
              {notif.type === 'info' && <Info size={24} color="var(--primary)" />}
              {notif.type === 'warning' && <AlertTriangle size={24} color="var(--error)" />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }}>
                 <h4 style={{ margin: 0, fontWeight: "700" }}>{notif.title}</h4>
                 <span style={{ fontSize: "0.7rem", color: "var(--muted)", fontWeight: "600" }}>{notif.time}</span>
              </div>
              <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted)", lineHeight: "1.5" }}>{notif.message}</p>
            </div>
          </div>
        ))}

        <div style={{ textAlign: "center", padding: "4rem 0" }}>
           <div style={{ width: "64px", height: "64px", background: "var(--accent-light)", borderRadius: "50%", margin: "0 auto 1rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bell size={32} color="var(--muted)" />
           </div>
           <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>No more notifications to show</p>
        </div>
      </div>
    </div>
  );
}
