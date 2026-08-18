import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function BatchesSectionsPage() {
  return (
    <DemoPagePlaceholder
      category="Academics"
      title="Batches & Sections"
      description="Manage student batch cohorts, class sections, room allocations, and section capacity limits."
      stats={[
        { title: "Active Batches", value: "32", status: "Active" },
        { title: "Sections", value: "128", status: "Scheduled" },
      ]}
    />
  );
}
