import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function TimetablePage() {
  return (
    <DemoPagePlaceholder
      category="Operations"
      title="Timetable & Schedules"
      description="Manage master campus timetables, classroom schedules, lab reservations, and exam slots."
      stats={[
        { title: "Active Schedules", value: "148", status: "Published" },
        { title: "Classrooms Allocated", value: "64", status: "Active" },
      ]}
    />
  );
}
