import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function LearningContentPage() {
  return (
    <DemoPagePlaceholder
      category="Learning"
      title="Content Repository"
      description="Centralized repository for digital learning objects, video lectures, and e-textbooks."
      stats={[
        { title: "Digital Objects", value: "3,480", status: "Active" },
        { title: "Storage Allocated", value: "120 GB", status: "Healthy" },
      ]}
    />
  );
}
