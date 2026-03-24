"use client";

import { useState, useEffect } from "react";
import { Search, UserPlus, Filter, MoreVertical, GraduationCap, X, CheckCircle2, Calendar, Users, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function ChildrenAdminPage() {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [children, setChildren] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulation of initial data fetch
  useEffect(() => {
    // In a real app, this would be an API call to a Route Handler
    const mockChildren = [
      { id: "1", firstName: "Ethan", lastName: "Brown", dateOfBirth: "2021-03-05", class: { name: "Sunflowers (ages 3-4)" }, isActive: true, emergencyContactName: "Alice Smith", emergencyContactPhone: "0123456789" },
      { id: "2", firstName: "Sophia", lastName: "Garcia", dateOfBirth: "2020-07-25", class: { name: "Butterflies (ages 4-5)" }, isActive: true, emergencyContactName: "Alice Smith", emergencyContactPhone: "0123456789" },
      { id: "3", firstName: "Leo", lastName: "Smith", dateOfBirth: "2021-05-15", class: { name: "Sunflowers (ages 3-4)" }, isActive: true, emergencyContactName: "Alice Smith", emergencyContactPhone: "0123456789" },
      { id: "4", firstName: "Mia", lastName: "Smith", dateOfBirth: "2020-02-10", class: { name: "Butterflies (ages 4-5)" }, isActive: true, emergencyContactName: "Alice Smith", emergencyContactPhone: "0123456789" },
      { id: "5", firstName: "Noah", lastName: "Wilson", dateOfBirth: "2021-08-20", class: { name: "Sunflowers (ages 3-4)" }, isActive: true, emergencyContactName: "Bob Wilson", emergencyContactPhone: "0987654321" },
      { id: "6", firstName: "Ava", lastName: "Wilson", dateOfBirth: "2020-11-30", class: { name: "Butterflies (ages 4-5)" }, isActive: true, emergencyContactName: "Bob Wilson", emergencyContactPhone: "0987654321" },
    ];
    setChildren(mockChildren);
    setLoading(false);
  }, []);

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const newChild = {
      id: Math.random().toString(36).substr(2, 9),
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      dateOfBirth: formData.get("dob"),
      class: { name: formData.get("className") },
      isActive: true,
      emergencyContactName: "New Parent", // placeholder
      emergencyContactPhone: "0000000000" // placeholder
    };

    setIsSuccess(true);
    setTimeout(() => {
      setChildren([...children, newChild]);
      setIsSuccess(false);
      setIsEnrollOpen(false);
    }, 2000);
  };

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Children Roster</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Manage enrolment and student profiles</p>
        </div>
        <button onClick={() => setIsEnrollOpen(true)} className="btn btn-primary">
          <UserPlus size={18} />
          Enrol New Child
        </button>
      </header>

      {/* Enrollment Slide-over */}
      {isEnrollOpen && (
        <div className="glass" style={{ position: "fixed", top: 0, right: 0, width: "450px", height: "100vh", zIndex: 1000, padding: "2.5rem", boxShadow: "-10px 0 30px rgba(0,0,0,0.2)", background: "var(--card)", overflowY: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "1.5rem", margin: 0 }}>Enroll Student</h2>
            <button onClick={() => setIsEnrollOpen(false)} className="btn btn-ghost" style={{ padding: "0.5rem" }}><X size={24} /></button>
          </div>

          {!isSuccess ? (
            <form onSubmit={handleEnroll} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ padding: "1.25rem", background: "var(--accent-light)", borderRadius: "1.25rem", border: "1px solid rgba(255,255,255,0.1)" }}>
                <h4 style={{ margin: "0 0 1rem", fontSize: "0.85rem", color: "var(--primary)", fontWeight: "700" }}>STUDENT DETAILS</h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.75rem", fontWeight: "700", marginBottom: "0.5rem" }}>FIRST NAME</label>
                    <input required name="firstName" type="text" placeholder="John" style={{ width: "100%", padding: "0.75rem", borderRadius: "0.75rem", border: "1px solid #e2e8f0" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.75rem", fontWeight: "700", marginBottom: "0.5rem" }}>LAST NAME</label>
                    <input required name="lastName" type="text" placeholder="Doe" style={{ width: "100%", padding: "0.75rem", borderRadius: "0.75rem", border: "1px solid #e2e8f0" }} />
                  </div>
                </div>
                <div style={{ marginTop: "1rem" }}>
                    <label style={{ display: "block", fontSize: "0.75rem", fontWeight: "700", marginBottom: "0.5rem" }}>DATE OF BIRTH</label>
                    <input required name="dob" type="date" style={{ width: "100%", padding: "0.75rem", borderRadius: "0.75rem", border: "1px solid #e2e8f0" }} />
                </div>
              </div>

              <div style={{ padding: "1.25rem", background: "var(--accent-light)", borderRadius: "1.25rem", border: "1px solid rgba(255,255,255,0.1)" }}>
                <h4 style={{ margin: "0 0 1rem", fontSize: "0.85rem", color: "var(--primary)", fontWeight: "700" }}>CLASS ASSIGNMENT</h4>
                <select required name="className" style={{ width: "100%", padding: "0.75rem", borderRadius: "0.75rem", border: "1px solid #e2e8f0", background: "white" }}>
                  <option value="Sunflowers (ages 3-4)">Sunflowers (ages 3-4)</option>
                  <option value="Butterflies (ages 4-5)">Butterflies (ages 4-5)</option>
                </select>
              </div>

              <div style={{ padding: "1.25rem", background: "var(--accent-light)", borderRadius: "1.25rem", border: "1px solid rgba(255,255,255,0.1)" }}>
                <h4 style={{ margin: "0 0 1rem", fontSize: "0.85rem", color: "var(--primary)", fontWeight: "700" }}>PARENT LINKING</h4>
                <div style={{ position: "relative" }}>
                   <Search size={14} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
                   <input type="text" placeholder="Search registered parent..." style={{ width: "100%", padding: "0.75rem 0.75rem 0.75rem 2.25rem", borderRadius: "0.75rem", border: "1px solid #e2e8f0" }} />
                </div>
                <p style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: "0.5rem" }}>Tip: Parents must be registered first to be linked here.</p>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem", padding: "1.25rem", fontSize: "1rem" }}>
                Complete Enrolment
              </button>
            </form>
          ) : (
            <div style={{ textAlign: "center", paddingTop: "5rem" }}>
               <div className="animate-in" style={{ width: "80px", height: "80px", background: "var(--success-light)", borderRadius: "50%", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CheckCircle2 size={48} color="var(--success)" />
               </div>
               <h2 style={{ fontSize: "1.5rem", margin: "0 0 0.5rem" }}>Student Enrolled!</h2>
               <p style={{ color: "var(--muted)" }}>Adding {children[children.length-1]?.firstName || "student"} to the roster...</p>
            </div>
          )}
        </div>
      )}

      <div className="card" style={{ marginBottom: "2rem", display: "flex", gap: "1rem", alignItems: "center", padding: "1rem 1.5rem" }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Search size={18} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
          <input 
            type="text" 
            placeholder="Search by name..." 
            style={{ width: "100%", padding: "0.75rem 1rem 0.75rem 3rem", borderRadius: "0.75rem", border: "1px solid rgba(255,255,255,0.1)", background: "var(--card)" }}
          />
        </div>
        <button className="btn btn-outline" style={{ padding: "0.75rem 1.25rem" }}>
          <Filter size={18} />
          Filter
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ background: "var(--accent-light)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            <tr>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Child Name</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Class</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Status</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}>Emergency Contact</th>
              <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontWeight: "600", color: "var(--muted)" }}></th>
            </tr>
          </thead>
          <tbody>
            {children.map((child, i) => (
              <tr key={i} style={{ borderBottom: "1px solid var(--accent-light)" }}>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <GraduationCap size={20} color="var(--primary)" />
                    </div>
                    <div>
                      <Link href={`/admin/children/${child.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                        <div style={{ fontWeight: "600" }} className="hover-underline">{child.firstName} {child.lastName}</div>
                      </Link>
                      <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>DOB: {new Date(child.dateOfBirth).toLocaleDateString()}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <div className="badge" style={{ background: "var(--accent-light)", color: "var(--card-foreground)" }}>{child.class.name}</div>
                </td>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <div className={`badge ${child.isActive ? 'badge-success' : 'badge-error'}`}>
                    {child.isActive ? 'Active' : 'Inactive'}
                  </div>
                </td>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <div style={{ fontSize: "0.85rem" }}>{child.emergencyContactName}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{child.emergencyContactPhone}</div>
                </td>
                <td style={{ padding: "1rem 1.5rem", textAlign: "right" }}>
                  <Link href={`/admin/children/${child.id}`} className="btn btn-ghost" style={{ padding: "0.5rem" }}>
                    <MoreVertical size={18} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
