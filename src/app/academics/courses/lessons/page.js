import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function CourseLessonsPage() {
  return (
    <DemoPagePlaceholder
      category="Courses"
      title="Lesson Plan Management"
      description="Design daily lesson plans, classroom lecture objectives, and interactive learning activities."
      stats={[
        { title: "Total Lessons", value: "840", status: "Active" },
        { title: "Completed", value: "620", status: "Recorded" },
      ]}
    />
  );
}
