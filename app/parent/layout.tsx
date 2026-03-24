import Link from "next/link";
import { Home, User, BookOpen, Utensils, Bell } from "lucide-react";

export default function ParentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const menuItems = [
    { label: "Home", href: "/parent", icon: Home },
    { label: "My Child", href: "/parent/child/cmn3h9f840007pgnfp8m9f3nu", icon: User },
    { label: "Lessons", href: "/parent/lessons", icon: BookOpen },
    { label: "Meals", href: "/parent/meals", icon: Utensils },
    { label: "Alerts", href: "/parent/notifications", icon: Bell },
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--background)" }}>
      <header className="navbar glass" style={{ padding: "0 1.5rem" }}>
        <h1 style={{ fontSize: "1.25rem", color: "var(--primary)" }}>KinderCare Manager</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <div className="badge badge-success" style={{ fontWeight: "700" }}>Parent</div>
          <Bell size={24} color="var(--primary)" />
        </div>
      </header>

      <main style={{ padding: "1rem 1rem 6rem", maxWidth: "800px", margin: "0 auto" }}>{children}</main>

      {/* Mobile nav tab bar */}
      <nav className="mobile-nav glass">
        {menuItems.map((item, i) => (
          <Link key={i} href={item.href} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem", textDecoration: "none", color: "inherit" }}>
            <item.icon size={24} />
            <span style={{ fontSize: "0.7rem", fontWeight: "600" }}>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
