import Link from "next/link";
import { LayoutDashboard, Users, GraduationCap, ClipboardList, Settings, LogOut, ShieldCheck } from "lucide-react";

export default function AdminSidebar() {
  const menuItems = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Children", href: "/admin/children", icon: GraduationCap },
    { label: "Parents", href: "/admin/parents", icon: Users },
    { label: "Staff Management", href: "/admin/staff", icon: Users },
    { label: "Audit Log", href: "/admin/audit", icon: ClipboardList },
    { label: "Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <aside className="sidebar glass" style={{ padding: "2rem", borderRight: "1px solid rgba(0,0,0,0.05)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
        <div style={{ padding: "0.5rem", background: "var(--primary)", borderRadius: "8px" }}>
          <ShieldCheck size={28} color="white" />
        </div>
        <div style={{ fontWeight: "bold", fontSize: "1.25rem", color: "var(--primary)" }}>Admin</div>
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
