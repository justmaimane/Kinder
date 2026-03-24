import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { CheckCircle, Clock, Utensils, BookOpen, UserPlus, Phone, Share2 } from "lucide-react";
import Link from "next/link";

export default async function ParentHomePage() {
  const session = await getSession();
  
  // Fetch Parent's children
  // For demo, if no session, just use mock parent Alice Smith
  const parentEmail = session?.email || "parent1@example.com";
  
  const parent = await prisma.user.findUnique({
    where: { email: parentEmail },
    include: { 
      children: {
        include: {
          attendanceRecords: { 
            where: { date: { gte: new Date(new Date().setHours(0,0,0,0)) } },
            take: 1
          }
        }
      }
    }
  });

  if (!parent) return <div>Parent not found</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <header>
        <h2 style={{ fontSize: "1.5rem" }}>Hello, {parent.name} 👋</h2>
        <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </header>

      {parent.children.map((child, i) => (
        <div key={i} className="card glass" style={{ padding: "1.5rem", borderRadius: "1.5rem", border: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
            <Link href={`/parent/child/${child.id}`} style={{ display: "flex", gap: "1rem", alignItems: "center", textDecoration: "none", color: "inherit" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "var(--accent-light)", overflow: "hidden" }}>
                <img src={`https://ui-avatars.com/api/?name=${child.firstName}+${child.lastName}&background=random`} alt={child.firstName} />
              </div>
              <div>
                <h3 style={{ fontSize: "1.25rem", margin: 0 }}>{child.firstName} {child.lastName}</h3>
                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginTop: "0.25rem" }}>
                  <div className="badge badge-success">In School</div>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Checked in at 08:32 AM</span>
                </div>
              </div>
            </Link>
            <Link href={`/parent/child/${child.id}/codes`} className="btn btn-primary" style={{ padding: "0.5rem 1rem", fontSize: "0.75rem", borderRadius: "0.75rem" }}>
              Generate Code
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="card" style={{ background: "var(--card)", padding: "1rem", border: "1px solid rgba(255,255,255,0.05)", boxShadow: "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem", color: "var(--primary)" }}>
                <BookOpen size={16} />
                <span style={{ fontSize: "0.75rem", fontWeight: "700" }}>Today's Lessons</span>
              </div>
              <p style={{ fontSize: "0.8rem", fontWeight: "600", color: "var(--card-foreground)" }}>Drawing & Free Play</p>
              <span style={{ fontSize: "0.7rem", color: "var(--muted)" }}>Music class starts at 10:00</span>
            </div>

            <Link href="/parent/meals" className="card" style={{ background: "var(--card)", padding: "1rem", border: "1px solid var(--accent-light)", boxShadow: "none", textDecoration: "none", color: "inherit" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem", color: "var(--accent)" }}>
                <Utensils size={16} />
                <span style={{ fontSize: "0.75rem", fontWeight: "700" }}>Meal Log</span>
              </div>
              <p style={{ fontSize: "0.8rem", fontWeight: "600", color: "var(--card-foreground)" }}>Stewed Beef & Rice</p>
              <span style={{ fontSize: "0.7rem", color: "var(--muted)" }}>Ate all his lunch!</span>
            </Link>
          </div>

          <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px dashed rgba(255,255,255,0.1)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: "700", fontSize: "0.85rem" }}>Authorised Collectors</span>
              <Link href={`/parent/child/${child.id}/collectors`} className="btn btn-ghost" style={{ fontSize: "0.85rem", color: "var(--primary)" }}>Manage</Link>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
              {[1, 2].map((c, j) => (
                <div key={j} style={{ width: "32px", height: "32px", borderRadius: "50%", background: "var(--accent-light)", border: "1px solid rgba(255,255,255,0.1)" }}></div>
              ))}
              <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "var(--accent-light)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <UserPlus size={14} />
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="card" style={{ background: "var(--accent-light)", padding: "1.5rem" }}>
        <h3 style={{ marginBottom: "1rem" }}>Weekly Information</h3>
        <p style={{ fontSize: "0.9rem" }}>This week's lesson plan for <strong>Sunflowers</strong> is now available. Tap below to see the full Monday-Friday schedule.</p>
        <Link href="/parent/lessons" className="btn btn-accent" style={{ marginTop: "1rem", width: "100%" }}>View Weekly Plan</Link>
      </div>
    </div>
  );
}
