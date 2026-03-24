"use client";

import { useState } from "react";
import { ChevronLeft, ShieldCheck, Key, Copy, Share2, CheckCircle2, RotateCcw, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CollectionCodesPage({ params }: { params: { id: string } }) {
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate generation delay
    setTimeout(() => {
      const newCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      setActiveCode(newCode);
      setIsGenerating(false);
    }, 1000);
  };

  const handleCopy = () => {
    if (activeCode) {
      navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Link href="/parent" className="btn btn-ghost" style={{ padding: "0.5rem" }}><ChevronLeft size={24} /></Link>
        <h2 style={{ fontSize: "1.5rem" }}>Collection Security</h2>
      </header>

      <div className="card glass" style={{ background: "white", padding: "2.5rem", borderRadius: "2rem", textAlign: "center" }}>
        <div style={{ width: "64px", height: "64px", background: "var(--primary-light)", borderRadius: "50%", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
           <Key size={32} color="var(--primary)" />
        </div>
        
        <h3 style={{ marginBottom: "0.5rem" }}>One-Time Collection Code</h3>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem", maxWidth: "300px", margin: "0 auto 2rem" }}>
          Generate a unique code for a relative or friend to collect your child today.
        </p>

        {activeCode ? (
          <div className="animate-in" style={{ padding: "2.5rem", background: "#f8fafc", borderRadius: "1.5rem", border: "2px solid var(--primary-light)" }}>
             <p style={{ margin: "0 0 1rem", fontSize: "0.85rem", color: "var(--muted)", fontWeight: "700" }}>ACTIVE FOR 4 HOURS</p>
             <div style={{ fontSize: "3.5rem", fontWeight: "900", letterSpacing: "8px", color: "var(--primary)", fontFamily: "monospace", marginBottom: "1.5rem" }}>
                {activeCode}
             </div>
             
             <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
                <button 
                  onClick={handleCopy}
                  className="btn btn-outline" 
                  style={{ gap: "0.5rem", padding: "0.75rem 1.25rem" }}
                >
                   {copied ? <CheckCircle2 size={18} color="var(--success)" /> : <Copy size={18} />}
                   {copied ? "Copied!" : "Copy Code"}
                </button>
                <button className="btn btn-primary" style={{ gap: "0.5rem", padding: "0.75rem 1.25rem" }}>
                   <Share2 size={18} />
                   Share
                </button>
             </div>
             
             <button onClick={handleGenerate} className="btn btn-ghost" style={{ fontSize: "0.85rem", color: "var(--muted)", marginTop: "1.5rem" }}>
                <RotateCcw size={14} /> Regenerate New Code
             </button>
          </div>
        ) : (
          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="btn btn-primary" 
            style={{ width: "100%", padding: "1.5rem", borderRadius: "1.25rem", fontSize: "1.1rem" }}
          >
            {isGenerating ? "Securing Tunnel..." : "Generate Secure Code"}
          </button>
        )}
      </div>

      <div className="card" style={{ padding: "1.5rem", background: "#fffbeb", border: "1px solid #fef3c7" }}>
        <div style={{ display: "flex", gap: "1rem" }}>
           <AlertCircle size={24} color="#d97706" />
           <div style={{ flex: 1 }}>
              <h4 style={{ margin: 0, color: "#92400e" }}>Important Security Note</h4>
              <p style={{ fontSize: "0.85rem", color: "#b45309", marginTop: "0.5rem", lineHeight: "1.5" }}>
                Once verified by staff, this code will expire immediately. Never share codes with anyone except your trusted emergency contacts.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
