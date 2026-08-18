import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function CourseLearningContentPage() {
  return (
    <DemoPagePlaceholder
      category="Courses"
      title="Learning Content"
      description="Access course syllabus PDFs, lecture slides, video tutorials, and interactive lab resources."
      stats={[
        { title: "Uploaded Resources", value: "1,240", status: "Active" },
        { title: "Storage Usage", value: "48.2 GB", status: "Healthy" },
      ]}
      quickLink="/academics/courses/details"
      quickLinkText="View Course Content Tab"
    />
  );
}
