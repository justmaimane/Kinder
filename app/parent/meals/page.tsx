import prisma from "@/lib/prisma";
import { Utensils, Star, CheckCircle, ChevronLeft, ChevronRight, Clock, AlertCircle } from "lucide-react";
import Link from "next/link";

export default async function ParentMealsPage() {
  const currentMeal = { name: "Stewed Beef & Basmati Rice", time: "12:15 PM", notes: "Ate all his lunch! Asked for extra carrots.", status: "very-good" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <header>
        <h2 style={{ fontSize: "1.5rem" }}>Meal & Health Log</h2>
        <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Today's nutrition and wellness report</p>
      </header>

      <div style={{ position: "relative", padding: "1.5rem", borderRadius: "2rem", background: "var(--primary)", color: "white", marginBottom: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <Utensils size={28} />
            <h3 style={{ margin: 0, color: "white" }}>Main Lunch</h3>
          </div>
          <div style={{ padding: "0.5rem 1rem", borderRadius: "1rem", background: "rgba(255,255,255,0.2)", fontSize: "0.80rem", fontWeight: "700" }}>{currentMeal.time}</div>
        </div>

        <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{currentMeal.name}</h2>
        <p style={{ opacity: 0.9, fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "1.5rem" }}>Served with steamed seasonal vegetables and fresh water.</p>

        <div style={{ display: "flex", gap: "1rem", background: "rgba(255,255,255,0.1)", padding: "1.25rem", borderRadius: "1.5rem" }}>
          <div style={{ padding: "0.75rem", background: "white", borderRadius: "1rem", color: "var(--primary)" }}>
            <Star size={24} fill="var(--primary)" />
          </div>
          <div>
            <p style={{ margin: 0, fontSize: "0.85rem", opacity: 0.9, fontWeight: "600" }}>INTAKE NOTE</p>
            <p style={{ margin: 0, fontSize: "1rem", fontWeight: "700" }}>{currentMeal.notes}</p>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div className="card" style={{ padding: "1.25rem", background: "white", border: "1px solid #f1f5f9" }}>
          <h4 style={{ margin: "0 0 0.5rem", fontSize: "0.875rem", color: "var(--muted)" }}>MORNING SNACK</h4>
          <p style={{ margin: 0, fontWeight: "700" }}>Organic Pear Slices</p>
          <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--success)" }}>
            <CheckCircle size={14} /> Eaten
          </div>
        </div>
        <div className="card" style={{ padding: "1.25rem", background: "white", border: "1px solid #f1f5f9" }}>
          <h4 style={{ margin: "0 0 0.5rem", fontSize: "0.875rem", color: "var(--muted)" }}>AFTERNOON SNACK</h4>
          <p style={{ margin: 0, fontWeight: "700" }}>Whole Grain Crackers</p>
          <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--muted)" }}>
             Scheduled for 3:30 PM
          </div>
        </div>
      </div>

      <div className="card" style={{ background: "#f8fafc", padding: "1.25rem", display: "flex", alignItems: "center", gap: "1rem", boxShadow: "none", border: "1px dashed #e2e8f0" }}>
        <AlertCircle size={20} color="var(--muted)" />
        <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>View previous meal history by tapping here.</p>
        <ChevronRight size={18} style={{ marginLeft: "auto", opacity: 0.4 }} />
      </div>
    </div>
  );
}
