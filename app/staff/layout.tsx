import StaffSidebar from "@/components/StaffSidebar";

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <StaffSidebar />
      <main style={{ flex: 1, backgroundColor: "var(--background)" }}>{children}</main>
    </div>
  );
}
