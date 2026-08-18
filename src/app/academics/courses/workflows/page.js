import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function CourseWorkflowsPage() {
  return (
    <DemoPagePlaceholder
      category="Courses"
      title="Approval Workflows"
      description="Review course publishing requests, syllabus change approvals, and faculty authorizations."
      stats={[
        { title: "Pending Approvals", value: "12", status: "Review" },
        { title: "Approved this Month", value: "34", status: "Completed" },
      ]}
      quickLink="/"
      quickLinkText="Return to Dashboard Overview"
    />
  );
}
