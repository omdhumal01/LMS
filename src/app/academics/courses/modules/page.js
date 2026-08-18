import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function CourseModulesPage() {
  return (
    <DemoPagePlaceholder
      category="Courses"
      title="Course Modules"
      description="Manage modular unit sequences, weekly syllabus breakdowns, and module publishing states."
      stats={[
        { title: "Active Modules", value: "312", status: "Active" },
        { title: "Published Units", value: "280", status: "Live" },
      ]}
      quickLink="/academics/courses/details"
      quickLinkText="View Curriculum Breakdown"
    />
  );
}
