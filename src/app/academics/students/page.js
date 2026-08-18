import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function StudentsPage() {
  return (
    <DemoPagePlaceholder
      category="Academics"
      title="Students Management"
      description="View student rosters, academic standing, attendance logs, and profile records."
      stats={[
        { title: "Enrolled Students", value: "13,500", status: "Active" },
        { title: "Graduation Cohort", value: "2026", status: "On Track" },
      ]}
      quickLink="/academics/courses/all"
      quickLinkText="View Course Roster"
    />
  );
}
