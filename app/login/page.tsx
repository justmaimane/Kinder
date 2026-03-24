"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, GraduationCap, Users, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const [role, setRole] = useState<'parent' | 'teacher' | 'admin'>('parent');
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would call a server action or API
    // For this prototype, just direct to the role-specific dashboard
    if (role === 'admin') router.push("/admin/dashboard");
    else if (role === 'teacher') router.push("/staff/attendance");
    else router.push("/parent");
  };

  const roles = [
    { value: 'parent', label: "Parent", icon: Users, color: "var(--primary)" },
    { value: 'teacher', label: "Teacher", icon: GraduationCap, color: "var(--accent)" },
    { value: 'admin', label: "Admin", icon: ShieldCheck, color: "var(--warning)" },
  ];

  return (
    <div className="container" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="card glass" style={{ maxWidth: "420px", width: "100%", padding: "2.5rem", borderRadius: "2rem", border: "2px solid #e2e8f0" }}>
        <header style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ width: "64px", height: "64px", background: "var(--primary)", borderRadius: "1rem", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <GraduationCap size={32} color="white" />
          </div>
          <h1 style={{ fontSize: "1.75rem", color: "var(--primary)" }}>KinderCare Manager</h1>
          <p style={{ color: "var(--muted)", marginTop: "0.5rem" }}>Secure kindergarten portal</p>
        </header>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: "600" }}>Login as</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
              {roles.map((r, i) => (
                <button 
                  key={i} 
                  type="button" 
                  onClick={() => setRole(r.value as any)}
                  className={`btn ${role === r.value ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ padding: "0.5rem", flexDirection: "column", gap: "0.25rem", border: role === r.value ? "none" : "1px solid #e2e8f0" }}
                >
                  <r.icon size={20} />
                  <span style={{ fontSize: "0.7rem" }}>{r.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label style={{ fontSize: "0.875rem", fontWeight: "600" }}>Email</label>
            <input 
              type="email" 
              placeholder="e.g. parent@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="card" 
              style={{ padding: "1rem", borderRadius: "1rem", border: "1px solid #e2e8f0", boxShadow: "none" }}
              required 
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label style={{ fontSize: "0.875rem", fontWeight: "600" }}>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="card" 
              style={{ padding: "1rem", borderRadius: "1rem", border: "1px solid #e2e8f0", boxShadow: "none" }}
              required 
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ padding: "1rem", borderRadius: "1rem", marginTop: "1rem" }}>
            <LogIn size={20} />
            Continue to Dashboard
          </button>
        </form>

        <footer style={{ marginTop: "2rem", textAlign: "center" }}>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Forgot password?</p>
        </footer>
      </div>
    </div>
  );
}
