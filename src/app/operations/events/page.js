import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function EventsPage() {
  return (
    <DemoPagePlaceholder
      category="Operations"
      title="Campus Events & Calendar"
      description="Publish institutional events, academic calendar deadlines, workshops, and holiday schedules."
      stats={[
        { title: "Upcoming Events", value: "14", status: "Active" },
        { title: "Academic Terms", value: "Fall 2026", status: "Active" },
      ]}
    />
  );
}
