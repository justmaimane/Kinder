import prisma from "@/lib/prisma";
import { ChevronLeft, Edit, AlertCircle, Phone, Calendar, Heart, ShieldAlert, History, Users } from "lucide-react";
import Link from "next/link";

export default async function ChildDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const child = await prisma.child.findUnique({
    where: { id: id },
    include: { 
      class: true,
      parents: true,
      authorisedCollectors: true,
      attendanceRecords: { take: 5, orderBy: { date: 'desc' } }
    }
  });

  if (!child) return <div>Child not found</div>;

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <Link href="/admin/children" className="btn btn-ghost" style={{ padding: "0.5rem" }}>
          <ChevronLeft size={24} />
          Back to Roster
        </Link>
        <button className="btn btn-primary">
          <Edit size={18} />
          Edit Profile
        </button>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div className="card" style={{ textAlign: "center", padding: "2.5rem 1.5rem" }}>
            <div style={{ width: "120px", height: "120px", borderRadius: "50%", background: "var(--accent-light)", margin: "0 auto 1.5rem", overflow: "hidden" }}>
              <img src={`https://ui-avatars.com/api/?name=${child.firstName}+${child.lastName}&background=random&size=128`} alt={child.firstName} />
            </div>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{child.firstName} {child.lastName}</h2>
            <div className="badge badge-success" style={{ marginBottom: "1.5rem" }}>{child.class.name}</div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", textAlign: "left", marginTop: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <Calendar size={18} color="var(--muted)" />
                <span style={{ fontSize: "0.85rem" }}>Born: {child.dateOfBirth.toLocaleDateString()}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <Phone size={18} color="var(--muted)" />
                <span style={{ fontSize: "0.85rem" }}>{child.emergencyContactPhone} ({child.emergencyContactName})</span>
              </div>
            </div>
          </div>

          <div className="card" style={{ background: "#fee2e2", border: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <ShieldAlert size={20} color="#b91c1c" />
              <h3 style={{ margin: 0, fontSize: "1.1rem", color: "#b91c1c" }}>Medical & Dietary</h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: "700", opacity: 0.6 }}>Allergies</div>
                <div style={{ fontSize: "0.9rem", fontWeight: "600" }}>{child.allergies || "None declared"}</div>
              </div>
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: "700", opacity: 0.6 }}>Dietary Notes</div>
                <div style={{ fontSize: "0.9rem", fontWeight: "600" }}>{child.dietaryNotes || "None"}</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="card">
            <h3 style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Users size={20} />
              Linked Parents
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {child.parents.map((parent, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem", background: "#f8fafc", borderRadius: "1rem" }}>
                  <div>
                    <div style={{ fontWeight: "600" }}>{parent.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{parent.email}</div>
                  </div>
                  <button className="btn btn-ghost" style={{ padding: "0.5rem" }}><Phone size={18} /></button>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h3 style={{ display: "flex", alignItems: "center", gap: "0.75rem", margin: 0 }}>
                <History size={20} />
                Recent Attendance
              </h3>
              <button className="btn btn-ghost" style={{ fontSize: "0.85rem" }}>Full History</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {child.attendanceRecords.length > 0 ? child.attendanceRecords.map((record, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem", borderBottom: i === child.attendanceRecords.length - 1 ? "none" : "1px solid #f1f5f9" }}>
                  <div>
                    <div style={{ fontWeight: "600" }}>{record.date.toLocaleDateString()}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Checked in by Staff</div>
                  </div>
                  <div className={`badge ${record.status === 'present' ? 'badge-success' : 'badge-error'}`}>
                    {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                  </div>
                </div>
              )) : (
                <p style={{ color: "var(--muted)", fontSize: "0.85rem", textAlign: "center", padding: "1rem" }}>No recent records found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
