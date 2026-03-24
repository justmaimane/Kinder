"use client";

import { useState, useEffect } from "react";
import { Users, Mail, UserPlus, Search, Phone, MoreHorizontal, GraduationCap, X, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function AdminParentsPage() {
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Mock parents data for demo
  const [parents, setParents] = useState([
    { name: "Alice Smith", email: "alice@example.com", phone: "+44 7123 456789", children: [{ firstName: "Leo", id: "1" }] },
    { name: "Bob Wilson", email: "bob@example.com", phone: "+44 7987 654321", children: [{ firstName: "Noah", id: "3" }, { firstName: "Ava", id: "4" }] },
  ]);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setIsInviteOpen(false);
    }, 2000);
  };

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Parent Directory</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>View and manage parent accounts</p>
        </div>
        <button onClick={() => setIsInviteOpen(true)} className="btn btn-primary">
          <UserPlus size={18} />
          Invite Parent
        </button>
      </header>

      {/* Invite Slide-over Simulation */}
      {isInviteOpen && (
        <div className="glass" style={{ position: "fixed", top: 0, right: 0, width: "400px", height: "100vh", zIndex: 1000, padding: "2rem", boxShadow: "-10px 0 30px rgba(0,0,0,0.2)", background: "var(--card)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "1.5rem", margin: 0 }}>Invite Parent</h2>
            <button onClick={() => setIsInviteOpen(false)} className="btn btn-ghost" style={{ padding: "0.5rem" }}><X size={24} /></button>
          </div>

          {!isSuccess ? (
            <form onSubmit={handleInvite} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "0.5rem" }}>Parent Full Name</label>
                <input required type="text" placeholder="e.g. John Doe" style={{ width: "100%", padding: "1rem", borderRadius: "1rem", border: "1px solid var(--accent-light)", background: "var(--card)" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "0.5rem" }}>Email Address</label>
                <input required type="email" placeholder="email@example.com" style={{ width: "100%", padding: "1rem", borderRadius: "1rem", border: "1px solid var(--accent-light)", background: "var(--card)" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "0.5rem" }}>Linked Child</label>
                <select style={{ width: "100%", padding: "1rem", borderRadius: "1rem", border: "1px solid var(--accent-light)", background: "var(--card)" }}>
                  <option>Leo Smith</option>
                  <option>Mia Smith</option>
                  <option>Noah Wilson</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: "2rem", padding: "1.25rem" }}>Send Invitation Email</button>
            </form>
          ) : (
            <div style={{ textAlign: "center", paddingTop: "5rem" }}>
               <div style={{ width: "64px", height: "64px", background: "var(--success-light)", borderRadius: "50%", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CheckCircle2 size={40} color="var(--success)" />
               </div>
               <h3>Invitation Sent!</h3>
               <p style={{ color: "var(--muted)" }}>Welcome email sent to the parent.</p>
            </div>
          )}
        </div>
      )}

      <div className="card" style={{ marginBottom: "2rem", display: "flex", gap: "1rem", alignItems: "center", padding: "1rem 1.5rem" }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Search size={18} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            style={{ width: "100%", padding: "0.75rem 1rem 0.75rem 3rem", borderRadius: "0.75rem", border: "1px solid var(--accent-light)", background: "var(--card)" }}
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))", gap: "1.5rem" }}>
        {parents.map((parent, i) => (
          <div key={i} className="card glass" style={{ background: "var(--card)", padding: "1.5rem", borderRadius: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                <div style={{ width: "56px", height: "56px", borderRadius: "12px", background: "var(--primary-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                   <Users size={28} color="var(--primary)" />
                </div>
                <div>
                   <h3 style={{ margin: 0 }}>{parent.name}</h3>
                   <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--primary)" }}>ID: {1042 + i}</div>
                </div>
              </div>
              <button className="btn btn-ghost" style={{ padding: "0.5rem" }}><MoreHorizontal size={20} /></button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ background: "var(--accent-light)", padding: "0.5rem", borderRadius: "0.5rem" }}><Mail size={16} color="var(--muted)" /></div>
                <span style={{ fontSize: "0.80rem", color: "var(--muted)", fontWeight: "600", overflow: "hidden", textOverflow: "ellipsis" }}>{parent.email}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ background: "var(--accent-light)", padding: "0.5rem", borderRadius: "0.5rem" }}><Phone size={16} color="var(--muted)" /></div>
                <span style={{ fontSize: "0.80rem", color: "var(--muted)", fontWeight: "600" }}>{parent.phone}</span>
              </div>
            </div>

            <div style={{ borderTop: "1px solid var(--accent-light)", paddingTop: "1rem" }}>
              <div style={{ fontSize: "0.75rem", fontWeight: "700", color: "var(--muted)", marginBottom: "0.5rem" }}>LINKED CHILDREN</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {parent.children.map((child: any, j) => (
                  <Link key={j} href={`/admin/children?id=${child.id}`} className="badge badge-accent hover-scale" style={{ fontWeight: "700", textDecoration: "none" }}>
                     <GraduationCap size={14} style={{ marginRight: "0.25rem" }} />
                     {child.firstName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
