import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function UsersRolesPage() {
  return (
    <DemoPagePlaceholder
      category="Platform"
      title="Users & Roles"
      description="System-wide user accounts overview and global role distribution."
      stats={[
        { title: "Total Users", value: "14,280", status: "Active" },
        { title: "Global Roles", value: "4", status: "Configured" },
      ]}
      quickLink="/access-security/roles-permissions"
      quickLinkText="Manage Roles & Matrix"
    />
  );
}
