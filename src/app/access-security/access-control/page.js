import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function AccessControlPage() {
  return (
    <DemoPagePlaceholder
      category="Access & Security"
      title="Access Control Policies"
      description="Configure IP whitelist rules, single sign-on (SSO) providers, multi-factor authentication (MFA), and session timeout limits."
      stats={[
        { title: "SSO Status", value: "SAML 2.0", status: "Active" },
        { title: "MFA Enforcement", value: "Mandatory", status: "Enabled" },
      ]}
      quickLink="/access-security/roles-permissions"
      quickLinkText="View Roles & Permissions"
    />
  );
}
