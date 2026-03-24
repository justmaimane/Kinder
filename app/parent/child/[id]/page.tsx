import prisma from "@/lib/prisma";
import { ChevronLeft, Utensils, BookOpen, Clock, Calendar, ShieldCheck, UserPlus, Heart } from "lucide-react";
import Link from "next/link";

export default async function ParentChildDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const child = await prisma.child.findUnique({
    where: { id },
    include: { 
      class: true,
      attendanceRecords: { 
        where: { date: { gte: new Date(new Date().setHours(0,0,0,0)) } },
        take: 1
      }
    }
  });

  if (!child) return <div>Child not found</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Link href="/parent" className="btn btn-ghost" style={{ padding: "0.5rem" }}><ChevronLeft size={24} /></Link>
        <h2 style={{ fontSize: "1.5rem" }}>{child.firstName}'s Status</h2>
      </header>

      <div className="card glass" style={{ background: "var(--card)", padding: "2rem", borderRadius: "2rem", textAlign: "center" }}>
        <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: "var(--accent-light)", margin: "0 auto 1.5rem", overflow: "hidden" }}>
           <img src={`https://ui-avatars.com/api/?name=${child.firstName}+${child.lastName}&background=random&size=128`} alt={child.firstName} />
        </div>
        <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{child.firstName} {child.lastName}</h3>
        <div className="badge badge-success" style={{ marginBottom: "2rem", fontWeight: "700" }}>Currently in School</div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", textAlign: "left" }}>
          <div>
             <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: "700" }}>CHECKED IN AT</span>
             <p style={{ margin: "0.25rem 0", fontWeight: "700", fontSize: "1.1rem" }}>08:32 AM</p>
          </div>
          <div>
             <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: "700" }}>CLASS</span>
             <p style={{ margin: "0.25rem 0", fontWeight: "700", fontSize: "1.1rem" }}>{child.class.name}</p>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          <Link href={`/parent/child/${id}/codes`} className="card" style={{ padding: "1.5rem", background: "var(--card)", textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
             <ShieldCheck size={32} color="var(--primary)" />
             <span style={{ fontWeight: "700", fontSize: "0.9rem" }}>Safe Collection</span>
          </Link>
          <Link href={`/parent/child/${id}/collectors`} className="card" style={{ padding: "1.5rem", background: "var(--card)", textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
             <UserPlus size={32} color="var(--accent)" />
             <span style={{ fontWeight: "700", fontSize: "0.9rem" }}>Manage List</span>
          </Link>
      </div>

      <div className="card" style={{ padding: "1.5rem", background: "var(--card)" }}>
        <h3 style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
           <Heart size={20} color="var(--error)" />
           Daily Wellness
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
           <Link href="/parent/meals" style={{ display: "flex", gap: "1rem", textDecoration: "none", color: "inherit" }} className="hover-scale">
              <div style={{ padding: "0.75rem", background: "var(--primary-light)", borderRadius: "0.75rem" }}><Utensils size={20} color="var(--primary)" /></div>
              <div>
                 <h4 style={{ margin: 0 }}>Lunch Intake</h4>
                 <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted)" }}>Ate all of his stewed beef and asked for seconds on rice.</p>
              </div>
           </Link>
           <Link href="/parent/notifications" style={{ display: "flex", gap: "1rem", textDecoration: "none", color: "inherit" }} className="hover-scale">
              <div style={{ padding: "0.75rem", background: "var(--warning-light)", borderRadius: "0.75rem" }}><Clock size={20} color="var(--warning)" /></div>
              <div>
                 <h4 style={{ margin: 0 }}>Nap Time</h4>
                 <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted)" }}>Slept well for 45 minutes (1:30 PM - 2:15 PM).</p>
              </div>
           </Link>
        </div>
      </div>
    </div>
  );
}
