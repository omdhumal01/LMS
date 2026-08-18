import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function FacultyPage() {
  return (
    <DemoPagePlaceholder
      category="Academics"
      title="Faculty Management"
      description="Manage professors, teaching assistants, department allocations, and teaching workloads."
      stats={[
        { title: "Active Faculty", value: "320", status: "Active" },
        { title: "Assigned Courses", value: "148", status: "Allocated" },
      ]}
      quickLink="/academics/courses/details"
      quickLinkText="View Course Faculty"
    />
  );
}
