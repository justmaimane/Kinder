"use client";

import { useState } from "react";
import { Settings, Bell, Clock, ShieldCheck, Mail, Database, ChevronRight, Save, RotateCcw, CheckCircle2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success'>('idle');

  const sections = [
    { title: "General School Info", icon: Settings, description: "School name, logo, and contact details" },
    { title: "Operating Hours", icon: Clock, description: "Drop-off/collection time windows and late fees" },
    { title: "Notifications & Alerts", icon: Bell, description: "Template management and notification triggers" },
    { title: "Security & Authentication", icon: ShieldCheck, description: "Code expiration and 2FA settings" },
    { title: "Integrations & API", icon: Database, description: "Connect to payment or CRM platforms" },
  ];

  const handleSave = () => {
    setIsSaving(true);
    setSaveStatus('idle');
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSaveStatus('success');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSaveStatus('idle'), 3000);
    }, 1500);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all fields to school defaults? This action cannot be undone.")) {
      alert("Settings have been reverted to default values.");
      window.location.reload(); // Simple way to reset stateful inputs for demo
    }
  };

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>School Settings</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Configure KinderCare Manager for your facility</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {saveStatus === 'success' && (
             <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--success)", fontWeight: "700", fontSize: "0.85rem" }}>
                <CheckCircle2 size={18} /> Settings Saved
             </div>
          )}
          <button 
            onClick={handleSave} 
            disabled={isSaving}
            className="btn btn-primary" 
            style={{ minWidth: "160px" }}
          >
            {isSaving ? "Saving..." : (
              <>
                <Save size={18} />
                Save All Changes
              </>
            )}
          </button>
        </div>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }}>
        <aside style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {sections.map((section, i) => (
            <div 
              key={i} 
              onClick={() => setActiveTab(i)}
              className={`card ${activeTab === i ? 'glass' : ''}`} 
              style={{ 
                padding: "1.25rem", 
                cursor: "pointer", 
                display: "flex", 
                alignItems: "center", 
                gap: "1rem", 
                border: activeTab === i ? "2px solid var(--primary)" : "1px solid var(--accent-light)",
                background: "var(--card)",
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)"
              }}
            >
              <div style={{ background: activeTab === i ? 'var(--primary-light)' : 'var(--accent-light)', padding: "0.5rem", borderRadius: "0.5rem" }}>
                <section.icon size={20} color={activeTab === i ? 'var(--primary)' : 'var(--muted)'} />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0, fontSize: "0.95rem", color: activeTab === i ? 'var(--primary)' : 'inherit' }}>{section.title}</h4>
                <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--muted)" }}>{section.description}</p>
              </div>
              <ChevronRight size={18} color="var(--muted)" style={{ opacity: activeTab === i ? 1 : 0.3 }} />
            </div>
          ))}
        </aside>

        <section style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {activeTab === 0 && (
            <div className="card glass animate-in" style={{ padding: "2.5rem", background: "var(--card)", borderRadius: "2rem" }}>
              <h3 style={{ marginBottom: "2rem", borderBottom: "1px solid var(--accent-light)", paddingBottom: "1rem" }}>General School Information</h3>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                <div>
                  <label style={{ fontSize: "0.85rem", fontWeight: "700", display: "block", marginBottom: "0.75rem" }}>School Name</label>
                  <input 
                    type="text" 
                    defaultValue="Sunshine Kindergarten"
                    style={{ width: "100%", padding: "1.1rem", borderRadius: "1rem", border: "1px solid var(--accent-light)", background: "var(--card)", fontSize: "1rem", color: "var(--foreground)" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.85rem", fontWeight: "700", display: "block", marginBottom: "0.75rem" }}>Contact Email</label>
                  <input 
                    type="email" 
                    defaultValue="info@sunshine-kinder.edu"
                    style={{ width: "100%", padding: "1.1rem", borderRadius: "1rem", border: "1px solid var(--accent-light)", background: "var(--card)", fontSize: "1rem", color: "var(--foreground)" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.85rem", fontWeight: "700", display: "block", marginBottom: "0.75rem" }}>School Capacity</label>
                  <input 
                    type="number" 
                    defaultValue="120"
                    style={{ width: "100%", padding: "1.1rem", borderRadius: "1rem", border: "1px solid var(--accent-light)", background: "var(--card)", fontSize: "1rem", color: "var(--foreground)" }}
                  />
                </div>
              </div>

              <div style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "1px dashed var(--accent-light)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Last updated 2 days ago by Admin Alice</div>
                <button onClick={handleReset} className="btn btn-ghost" style={{ color: "var(--muted)", gap: "0.5rem" }}>
                  <RotateCcw size={16} />
                  Reset to Defaults
                </button>
              </div>
            </div>
          )}

          {activeTab !== 0 && (
            <div className="card glass animate-in" style={{ padding: "4rem 2rem", textAlign: "center", background: "var(--card)", borderRadius: "2rem" }}>
               <div style={{ width: "80px", height: "80px", background: "var(--accent-light)", borderRadius: "50%", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {(() => {
                    const Icon = sections[activeTab].icon;
                    return <Icon size={40} color="var(--muted)" />;
                  })()}
               </div>
               <h3>{sections[activeTab].title} Page</h3>
               <p style={{ color: "var(--muted)", maxWidth: "300px", margin: "1rem auto" }}>Detailed configuration for {sections[activeTab].description.toLowerCase()} will appear here.</p>
               <button onClick={() => setActiveTab(0)} className="btn btn-outline" style={{ marginTop: "1rem" }}>Back to General</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
