import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function ReportsPage() {
  return (
    <DemoPagePlaceholder
      category="Reports & Analytics"
      title="Institutional Reports"
      description="Generate compliance audit reports, accreditation exports, attendance summaries, and enrollment statistics."
      stats={[
        { title: "Generated Reports", value: "84", status: "Ready" },
        { title: "Automated Schedules", value: "6", status: "Active" },
      ]}
    />
  );
}
