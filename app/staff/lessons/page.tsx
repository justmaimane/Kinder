import prisma from "@/lib/prisma";
import { Plus, BookOpen, Clock, Users, Calendar, ChevronRight } from "lucide-react";
import Link from "next/link";

export default async function StaffLessonsPage() {
  // Demo data for lessons
  const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const currentDay = "Monday";

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Lesson Planner</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Manage class schedules and learning goals</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} />
          Create New Lesson
        </button>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: "2rem" }}>
        <aside className="card" style={{ padding: "1.5rem", height: "fit-content" }}>
          <h3 style={{ marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Calendar size={20} />
            Week Planner
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {weekDays.map((day, i) => (
              <button 
                key={i} 
                className={`btn ${day === currentDay ? 'btn-primary' : 'btn-ghost'}`}
                style={{ justifyContent: "space-between", padding: "1rem" }}
              >
                {day}
                {day === currentDay && <ChevronRight size={16} />}
              </button>
            ))}
          </div>
        </aside>

        <section style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div className="card glass" style={{ background: "var(--card)", padding: "1.5rem", borderRadius: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "48px", height: "48px", background: "var(--accent-light)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BookOpen size={24} color="var(--primary)" />
                </div>
                <div>
                  <h3 style={{ margin: 0 }}>Morning Circle & Story Time</h3>
                  <div style={{ fontSize: "0.85rem", color: "var(--muted)", display: "flex", gap: "1rem" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><Clock size={14} /> 09:00 - 09:30</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><Users size={14} /> Sunflowers (All)</span>
                  </div>
                </div>
              </div>
              <button className="btn btn-ghost" style={{ padding: "0.5rem" }}>Edit</button>
            </div>
            
            <div style={{ padding: "1rem", background: "var(--accent-light)", borderRadius: "1rem", fontSize: "0.9rem" }}>
              <strong style={{ display: "block", marginBottom: "0.5rem" }}>Learning Objectives:</strong>
              <p style={{ margin: 0, color: "var(--muted)" }}>Develop active listening, sentence structure, and focus through the story "The Very Hungry Caterpillar". Children will identify colors and numbers mentioned in the text.</p>
            </div>
          </div>

          <div className="card" style={{ background: "var(--card)", padding: "1.5rem", borderRadius: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
              <div style={{ width: "48px", height: "48px", background: "var(--warning-light)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Plus size={24} color="var(--warning)" />
              </div>
              <div>
                <h3 style={{ margin: 0 }}>Add Activity</h3>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted)" }}>Click to add a lesson block for the afternoon session.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
