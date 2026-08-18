import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function PerformancePage() {
  return (
    <DemoPagePlaceholder
      category="Reports & Analytics"
      title="Performance Metrics"
      description="Monitor student outcome achievement, course success rates, drop-out risk indicators, and department benchmarks."
      stats={[
        { title: "Course Retention", value: "96.2%", status: "High" },
        { title: "At-Risk Flags", value: "14", status: "Monitored" },
      ]}
    />
  );
}
