import prisma from "@/lib/prisma";
import { BookOpen, Calendar, ChevronRight, Clock, Star, PlayCircle } from "lucide-react";
import Link from "next/link";

export default async function ParentLessonsPage() {
  const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const currentDay = "Monday";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <header>
        <h2 style={{ fontSize: "1.5rem" }}>Weekly Learning</h2>
        <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Curriculum and daily goals for child's development</p>
      </header>

      <div style={{ display: "flex", gap: "0.5rem", overflowX: "auto", paddingBottom: "1.5rem" }}>
        {weekDays.map((day, i) => (
          <button 
            key={i} 
            className={`btn ${day === currentDay ? 'btn-primary' : 'btn-ghost'}`}
            style={{ padding: "0.75rem 1.25rem", borderRadius: "1.25rem", minWidth: "120px" }}
          >
            {day}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div className="card glass" style={{ background: "white", padding: "1.5rem", borderRadius: "2rem", border: "2px solid #f1f5f9" }}>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1.5rem" }}>
             <div style={{ width: "48px", height: "48px", background: "var(--accent-light)", borderRadius: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <BookOpen size={24} color="var(--primary)" />
             </div>
             <div>
                <h3 style={{ margin: 0 }}>Story Time & Phonics</h3>
                <span style={{ fontSize: "0.75rem", color: "var(--muted)", display: "flex", alignItems: "center", gap: "0.25rem" }}><Clock size={14} /> 09:00 - 09:45</span>
             </div>
          </div>
          <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: "1.6" }}>
            Focused on the story "The Very Hungry Caterpillar." Children will identify numbers and colors, while practicing fine motor skills by threading through holes in paper fruit.
          </p>
          <div style={{ marginTop: "1.5rem", padding: "1rem", background: "#f8fafc", borderRadius: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Star size={16} color="var(--primary)" fill="var(--primary)" />
            <span style={{ fontSize: "0.85rem", fontWeight: "700" }}>Home Link:</span>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Try identifying fruits at home this evening!</span>
          </div>
        </div>

        <div className="card glass" style={{ background: "white", padding: "1.5rem", borderRadius: "2rem", border: "2px solid #f1f5f9" }}>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1.5rem" }}>
             <div style={{ width: "48px", height: "48px", background: "#fdf2f8", borderRadius: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <PlayCircle size={24} color="#db2777" />
             </div>
             <div>
                <h3 style={{ margin: 0 }}>Movement & Dance</h3>
                <span style={{ fontSize: "0.75rem", color: "var(--muted)", display: "flex", alignItems: "center", gap: "0.25rem" }}><Clock size={14} /> 10:30 - 11:15</span>
             </div>
          </div>
          <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: "1.6" }}>
            Learning the "Action Songs" for coordination and rhythm. We will be using ribbons to explore spatial awareness and tempo (fast vs slow).
          </p>
        </div>
      </div>
    </div>
  );
}
