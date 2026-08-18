import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function SystemSettingsPage() {
  return (
    <DemoPagePlaceholder
      category="System"
      title="System Settings"
      description="Manage platform branding, language localization, email gateways, and global site preferences."
      stats={[
        { title: "Platform Name", value: "LMS Super Admin", status: "Active" },
        { title: "Theme Mode", value: "System", status: "Active" },
      ]}
    />
  );
}
