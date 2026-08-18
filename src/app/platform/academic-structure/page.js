import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function AcademicStructurePage() {
  return (
    <DemoPagePlaceholder
      category="Platform"
      title="Academic Structure"
      description="Configure academic years, semesters, departments, and degree programs."
      stats={[
        { title: "Academic Years", value: "2025-2026", status: "Active" },
        { title: "Departments", value: "18", status: "Configured" },
      ]}
    />
  );
}
