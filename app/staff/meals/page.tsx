import prisma from "@/lib/prisma";
import { Utensils, ClipboardCheck, Tag, MoreHorizontal, CheckCircle, ChevronRight, Share2 } from "lucide-react";

export default async function StaffMealsPage() {
  const children = await prisma.child.findMany({
    include: { class: true }
  });

  return (
    <div className="main-content" style={{ marginLeft: "260px" }}>
      <header className="navbar glass" style={{ padding: "0 2rem", marginBottom: "2rem", border: "none" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Meal Logs</h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Log today's food intake for each child</p>
        </div>
        <button className="btn btn-primary">
          <Share2 size={18} />
          Broadcast to Parents
        </button>
      </header>

      <section style={{ marginBottom: "2rem" }}>
        <h3 style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Tag size={20} />
          Today's Menu
        </h3>
        <div className="card glass" style={{ background: "var(--card)", padding: "1.5rem", borderRadius: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <div style={{ padding: "1rem", background: "var(--error-light)", borderRadius: "1rem" }}>
              <Utensils size={32} color="var(--error)" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: "0.80rem", color: "var(--muted)", fontWeight: "600" }}>MAIN MEAL (LUNCH)</p>
              <h2 style={{ fontSize: "1.25rem", margin: "0.25rem 0" }}>Stewed Beef & Basmati Rice</h2>
              <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted)" }}>Served with steamed seasonal vegetables</p>
            </div>
          </div>
          <button className="btn btn-outline">Edit Menu</button>
        </div>
      </section>

      <section>
        <h3 style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <ClipboardCheck size={20} />
          Student Intake
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {children.map((child, i) => (
            <div key={i} className="card" style={{ display: "flex", alignItems: "center", gap: "1.5rem", padding: "1.25rem" }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "var(--accent-light)", overflow: "hidden" }}>
                 <img src={`https://ui-avatars.com/api/?name=${child.firstName}+${child.lastName}&background=random`} alt={child.firstName} />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0 }}>{child.firstName} {child.lastName}</h4>
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                  <button className="btn" style={{ padding: "0.25rem 0.75rem", fontSize: "0.75rem", background: "var(--success-light)", color: "var(--success)", border: "1px solid var(--success-light)", fontWeight: "700" }}>Ate All</button>
                  <button className="btn" style={{ padding: "0.25rem 0.75rem", fontSize: "0.75rem", background: "var(--warning-light)", color: "var(--warning)", border: "1px solid var(--warning-light)", fontWeight: "700" }}>Ate Half</button>
                  <button className="btn" style={{ padding: "0.25rem 0.75rem", fontSize: "0.75rem", background: "var(--error-light)", color: "var(--error)", border: "1px solid var(--error-light)", fontWeight: "700" }}>Poor appetite</button>
                </div>
              </div>
              <div style={{ width: "200px" }}>
                <input 
                  type="text" 
                  placeholder="Notes (optional)" 
                  style={{ width: "100%", padding: "0.5rem", borderRadius: "0.5rem", border: "1px solid var(--accent-light)", background: "var(--card)", fontSize: "0.85rem", color: "var(--foreground)" }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
