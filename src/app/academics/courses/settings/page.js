import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function CourseGlobalSettingsPage() {
  return (
    <DemoPagePlaceholder
      category="Courses"
      title="Course Settings"
      description="Configure global course defaults, grading scales, syllabus locks, and visibility policies."
      stats={[
        { title: "Grading Policy", value: "Standard 4.0", status: "Active" },
        { title: "Self-Enrollment", value: "Enabled", status: "Configured" },
      ]}
      quickLink="/academics/courses/details"
      quickLinkText="View Course Settings Tab"
    />
  );
}
