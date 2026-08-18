import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function EnrollmentsPage() {
  return (
    <DemoPagePlaceholder
      category="Academics"
      title="Enrollments Management"
      description="Process course registrations, add/drop requests, prerequisite overrides, and enrollment capacity."
      stats={[
        { title: "Registrations", value: "28,400", status: "Processed" },
        { title: "Pending Overrides", value: "14", status: "Review" },
      ]}
    />
  );
}
