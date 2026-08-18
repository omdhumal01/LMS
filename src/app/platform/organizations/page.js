import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function OrganizationsPage() {
  return (
    <DemoPagePlaceholder
      category="Platform"
      title="Organizations"
      description="Manage multi-institution campuses, university branches, and organizational structures."
      stats={[
        { title: "Active Campuses", value: "12", status: "Active" },
        { title: "Regions", value: "4", status: "Global" },
      ]}
    />
  );
}
