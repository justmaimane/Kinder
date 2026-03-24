import prisma from "@/lib/prisma";
import { ShieldCheck, UserPlus, Search, Phone, MoreHorizontal, GraduationCap, MapPin, Briefcase } from "lucide-react";
import Link from "next/link";

export default async function AdminStaffPage() {
  const staffMembers = await prisma.user.findMany({
    where: { role: 'teacher' },
    include: { staffClass: true }
  });

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Staff Directory</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Manage teacher and staff accounts</p>
        </div>
        <button className="btn btn-primary">
          <UserPlus size={18} />
          Add Staff Member
        </button>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "1.5rem" }}>
        {staffMembers.map((staff, i) => (
          <div key={i} className="card glass" style={{ background: "var(--card)", padding: "1.5rem", borderRadius: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                <div style={{ width: "56px", height: "56px", borderRadius: "12px", background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                   <ShieldCheck size={28} color="var(--primary)" />
                </div>
                 <div>
                    <h3 style={{ margin: 0, color: "var(--foreground)" }}>{staff.name}</h3>
                    <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--accent)" }}>Role: Senior Teacher</div>
                 </div>
              </div>
              <button className="btn btn-ghost" style={{ padding: "0.5rem" }}><MoreHorizontal size={20} /></button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ background: "var(--primary-light)", padding: "0.5rem", borderRadius: "0.5rem" }}><Briefcase size={16} color="var(--muted)" /></div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "0.7rem", color: "var(--muted)", fontWeight: "600" }}>ASSIGNED CLASS</span>
                    <span style={{ fontSize: "0.85rem", fontWeight: "700" }}>{staff.staffClass?.name || "Unassigned"}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ background: "var(--accent-light)", padding: "0.5rem", borderRadius: "0.5rem" }}><MapPin size={16} color="var(--accent)" /></div>
                 <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "0.7rem", color: "var(--muted)", fontWeight: "600" }}>STATUS</span>
                    <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--success)" }}>Active</span>
                </div>
              </div>
            </div>

            <div style={{ borderTop: "1px solid var(--accent-light)", paddingTop: "1rem", display: "flex", justifyContent: "space-between" }}>
              <Link href={`/admin/staff/performance/${staff.id}`} className="btn btn-ghost hover-scale" style={{ fontSize: "0.85rem", padding: "0.5rem 1rem", borderRadius: "0.75rem" }}>Performance</Link>
              <Link href={`/admin/staff/edit/${staff.id}`} className="btn btn-outline hover-scale" style={{ fontSize: "0.85rem", padding: "0.5rem 1rem", borderRadius: "0.75rem" }}>Edit Profile</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
