"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ShieldCheck, Key, User, Camera, AlertCircle, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function StaffCollectPage({ params }: { params: { childId: string } }) {
  const [method, setMethod] = useState<'registered' | 'code'>('registered');
  const [codeInput, setCodeInput] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const router = useRouter();

  const [childId, setChildId] = useState<string | null>(null);
  // Next.js 15 fix for client components
  useEffect(() => {
    const getParams = async () => {
      const p = await (params as any);
      setChildId(p.childId);
    };
    getParams();
  }, [params]);

  const handleVerifyCode = () => {
    setIsVerifying(true);
    // Simulate API call
    setTimeout(() => {
      if (codeInput.toUpperCase() === "K7X2PM") {
        setStatus('success');
      } else {
        setStatus('error');
      }
      setIsVerifying(false);
    }, 1500);
  };

  const handleCompleteCollection = (collectorName: string) => {
    // In real app: create AttendanceRecord update, AuditLog, and Notification
    alert(`Collection completed for by ${collectorName}. Notification sent to parent.`);
    router.push("/staff/attendance");
  };

  const authorisedCollectors = [
    { name: "Alice Smith", relationship: "Mother", phone: "0123456789", photo: "AS" },
    { name: "Uncle Bob", relationship: "Family Friend", phone: "0987654321", photo: "UB" },
  ];

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <Link href="/staff/attendance" className="btn btn-ghost" style={{ padding: "0.5rem" }}>
          <ChevronLeft size={24} />
          Back to Attendance
        </Link>
        <h1>Verify Collector</h1>
      </header>

      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div className="card" style={{ display: "flex", padding: "0.5rem", background: "#f1f5f9", marginBottom: "2rem" }}>
          <button 
            onClick={() => setMethod('registered')}
            className="btn" 
            style={{ flex: 1, backgroundColor: method === 'registered' ? "white" : "transparent", color: method === 'registered' ? "var(--primary)" : "var(--muted)", boxShadow: method === 'registered' ? "var(--shadow)" : "none" }}
          >
            <User size={18} /> Registered
          </button>
          <button 
            onClick={() => setMethod('code')}
            className="btn" 
            style={{ flex: 1, backgroundColor: method === 'code' ? "white" : "transparent", color: method === 'code' ? "var(--primary)" : "var(--muted)", boxShadow: method === 'code' ? "var(--shadow)" : "none" }}
          >
            <Key size={18} /> One-Time Code
          </button>
        </div>

        {method === 'registered' ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {authorisedCollectors.map((collector, i) => (
              <div key={i} className="card" style={{ display: "flex", alignItems: "center", gap: "1.5rem", padding: "1.5rem" }}>
                <div style={{ width: "80px", height: "80px", borderRadius: "1rem", background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: "700", color: "var(--primary)" }}>
                  {collector.photo}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0 }}>{collector.name}</h3>
                  <div className="badge badge-success" style={{ margin: "0.25rem 0" }}>{collector.relationship}</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>{collector.phone}</div>
                </div>
                <button onClick={() => handleCompleteCollection(collector.name)} className="btn btn-primary" style={{ height: "48px" }}>Confirm Identity</button>
              </div>
            ))}
            
            <div className="card" style={{ border: "2px dashed #e2e8f0", background: "transparent", textAlign: "center", padding: "2rem", cursor: "pointer" }}>
              <Camera size={32} color="var(--muted)" style={{ marginBottom: "1rem" }} />
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>No match? Tap to verify ID manually</p>
            </div>
          </div>
        ) : (
          <div className="card" style={{ padding: "2.5rem", textAlign: "center" }}>
            <h3 style={{ marginBottom: "0.5rem" }}>Enter Verification Code</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "2rem" }}>Enter the 6-character code provided by the parent.</p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <input 
                type="text" 
                maxLength={6}
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder="X X X X X X" 
                style={{ textAlign: "center", fontSize: "2rem", letterSpacing: "10px", padding: "1.5rem", borderRadius: "1.5rem", border: "2px solid var(--primary)", fontWeight: "800", background: "#f8fafc" }}
              />
              
              {status === 'idle' && (
                <button 
                  onClick={handleVerifyCode}
                  disabled={codeInput.length < 6 || isVerifying}
                  className="btn btn-primary" 
                  style={{ width: "100%", padding: "1.25rem", borderRadius: "1rem" }}
                >
                  {isVerifying ? "Verifying..." : "Verify & Complete Collection"}
                </button>
              )}

              {status === 'success' && (
                <div style={{ padding: "1.5rem", background: "#dcfce7", borderRadius: "1rem", color: "#166534" }}>
                  <CheckCircle size={32} style={{ marginBottom: "0.5rem" }} />
                  <div style={{ fontWeight: "700" }}>Code Verified!</div>
                  <div style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>Collector: Aunt Jenny</div>
                  <button onClick={() => handleCompleteCollection("Aunt Jenny")} className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>Confirm Release</button>
                </div>
              )}

              {status === 'error' && (
                <div style={{ padding: "1.5rem", background: "#fee2e2", borderRadius: "1rem", color: "#991b1b" }}>
                  <AlertCircle size={32} style={{ marginBottom: "0.5rem" }} />
                  <div style={{ fontWeight: "700" }}>Invalid or Expired Code</div>
                  <p style={{ fontSize: "0.8rem", marginTop: "0.5rem" }}>Please check the code or use the manual verification flow.</p>
                  <button onClick={() => setStatus('idle')} className="btn btn-outline" style={{ width: "100%", marginTop: "1rem" }}>Try Again</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
