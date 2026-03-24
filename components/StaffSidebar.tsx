import Link from "next/link";
import { ClipboardCheck, Utensils, BookOpen, AlertCircle, LogOut, LayoutGrid } from "lucide-react";

export default function StaffSidebar() {
  const menuItems = [
    { label: "Attendance", href: "/staff/attendance", icon: ClipboardCheck },
    { label: "Collection", href: "/staff/collect", icon: LayoutGrid },
    { label: "Daily Lessons", href: "/staff/lessons", icon: BookOpen },
    { label: "Meal Logs", href: "/staff/meals", icon: Utensils },
    { label: "Active Alerts", href: "/staff/alerts", icon: AlertCircle },
  ];

  return (
    <aside className="sidebar glass" style={{ padding: "2rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
        <div style={{ padding: "0.5rem", background: "var(--accent)", borderRadius: "8px" }}>
          <ClipboardCheck size={28} color="white" />
        </div>
        <div style={{ fontWeight: "bold", fontSize: "1.25rem", color: "var(--accent)" }}>Teacher Portal</div>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {menuItems.map((item, i) => (
          <Link key={i} href={item.href} className="btn btn-ghost" style={{ justifyContent: "flex-start", padding: "1rem" }}>
            <item.icon size={20} />
            <span style={{ marginLeft: "1rem" }}>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div style={{ marginTop: "auto", paddingTop: "2rem" }}>
        <button className="btn btn-ghost" style={{ width: "100%", justifyContent: "flex-start", padding: "1rem", color: "var(--error)" }}>
          <LogOut size={20} />
          <span style={{ marginLeft: "1rem" }}>Logout</span>
        </button>
      </div>
    </aside>
  );
}
