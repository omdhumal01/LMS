import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function CommunicationPage() {
  return (
    <DemoPagePlaceholder
      category="Operations"
      title="Communication & Broadcasts"
      description="Send campus announcements, emergency alerts, SMS notifications, and department newsletters."
      stats={[
        { title: "Sent Messages", value: "1,420", status: "Delivered" },
        { title: "Broadcast Channels", value: "8", status: "Active" },
      ]}
    />
  );
}
