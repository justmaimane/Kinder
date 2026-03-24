import prisma from "@/lib/prisma";
import { UserPlus, Search, ChevronRight, GraduationCap } from "lucide-react";
import Link from "next/link";

export default async function StaffCollectSelectionPage() {
  const children = await prisma.child.findMany({
    where: { isActive: true }, // In real app: where status is 'present'
    include: { class: true }
  });

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Child Collection</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Select a child to initiate the verification and release process</p>
        </div>
      </header>

      <div className="card" style={{ marginBottom: "2rem", display: "flex", gap: "1rem", alignItems: "center", padding: "1.25rem" }}>
        <Search size={18} color="var(--muted)" />
        <input 
          type="text" 
          placeholder="Search child name..." 
          style={{ flex: 1, padding: "0.5rem", border: "none", outline: "none", fontSize: "1rem" }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.25rem" }}>
        {children.map((child, i) => (
          <Link key={i} href={`/staff/collect/${child.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="card glass" style={{ padding: "1.25rem", display: "flex", alignItems: "center", gap: "1rem", transition: "transform 0.2s" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#f1f5f9", overflow: "hidden" }}>
                 <img src={`https://ui-avatars.com/api/?name=${child.firstName}+${child.lastName}&background=random`} alt={child.firstName} />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "1.1rem", margin: 0 }}>{child.firstName} {child.lastName}</h3>
                <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.25rem" }}>Class: {child.class.name}</div>
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                  <div className="badge badge-success">In School</div>
                </div>
              </div>
              <ChevronRight size={20} color="var(--muted)" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
