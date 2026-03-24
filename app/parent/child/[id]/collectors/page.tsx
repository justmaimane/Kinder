import prisma from "@/lib/prisma";
import { UserPlus, ShieldAlert, Phone, Camera, Edit, Trash2, CameraIcon } from "lucide-react";
import Link from "next/link";

export default async function AuthorisedCollectorsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const child = await prisma.child.findUnique({
    where: { id },
    include: { authorisedCollectors: true }
  });

  if (!child) return <div>Child not found</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <header>
        <h2 style={{ fontSize: "1.5rem" }}>Authorised Collectors</h2>
        <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Manage who is authorised to collect {child.firstName}</p>
      </header>

      <div className="card glass" style={{ background: "white", padding: "1.5rem" }}>
        <h3 style={{ marginBottom: "1.5rem" }}>Add Individual</h3>
        <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "1.5rem" }}>Register a relative or close friend as a permanent authorised collector. They must provide ID upon collection.</p>
        <button className="btn btn-primary" style={{ width: "100%", padding: "1rem" }}>
          <UserPlus size={18} />
          Register New Person
        </button>
      </div>

      <section>
        <h3 style={{ marginBottom: "1.25rem", fontSize: "1.1rem" }}>Current Authorised Persons</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {child.authorisedCollectors.map((collector, i) => (
            <div key={i} className="card" style={{ padding: "1.25rem", background: "white", display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "1rem", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CameraIcon size={24} color="#94a3b8" />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0 }}>{collector.name}</h4>
                <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.25rem" }}>Relationship: Mother</div>
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button className="btn btn-ghost" style={{ padding: "0.5rem" }}><Edit size={18} /></button>
                <button className="btn btn-ghost" style={{ padding: "0.5rem", color: "var(--error)" }}><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
          
          {child.authorisedCollectors.length === 0 && (
            <p style={{ fontSize: "0.85rem", color: "var(--muted)", textAlign: "center", padding: "2rem" }}>No permanent collectors registered. Only parents can collect {child.firstName} by default.</p>
          )}
        </div>
      </section>

      <div className="card" style={{ background: "#fffbeb", padding: "1.5rem", border: "1px solid #fef3c7" }}>
        <div style={{ display: "flex", gap: "1rem", color: "#d97706" }}>
          <ShieldAlert size={24} />
          <div>
            <h4 style={{ margin: 0 }}>Security Notice</h4>
            <p style={{ fontSize: "0.85rem", marginTop: "0.5rem", lineHeight: "1.4" }}>Collectors must bring a valid government ID for verification. Their data is encrypted and used only for security purposes.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
