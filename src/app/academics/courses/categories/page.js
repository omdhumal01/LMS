import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function CourseCategoriesPage() {
  return (
    <DemoPagePlaceholder
      category="Courses"
      title="Course Categories"
      description="Organize academic catalog categories, discipline tags, and subject taxonomies."
      stats={[
        { title: "Active Categories", value: "8", status: "Active" },
        { title: "Taxonomies", value: "24", status: "Configured" },
      ]}
      quickLink="/academics/courses/all"
      quickLinkText="Back to All Courses"
    />
  );
}
