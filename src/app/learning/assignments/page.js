import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function AssignmentsPage() {
  return (
    <DemoPagePlaceholder
      category="Learning"
      title="Assignments Management"
      description="Track student assignment submissions, plagiarism checks, and faculty grading workflows."
      stats={[
        { title: "Active Assignments", value: "420", status: "Active" },
        { title: "Submissions Today", value: "1,280", status: "Grading" },
      ]}
    />
  );
}
