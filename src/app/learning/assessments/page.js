import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function AssessmentsPage() {
  return (
    <DemoPagePlaceholder
      category="Learning"
      title="Assessments & Exams"
      description="Design online quizzes, midterm exams, automated test banks, and proctored testing rules."
      stats={[
        { title: "Exam Question Banks", value: "84", status: "Active" },
        { title: "Proctored Exams", value: "18", status: "Scheduled" },
      ]}
    />
  );
}
