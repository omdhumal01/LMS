import { DemoPagePlaceholder } from "@/components/demo-page-placeholder";

export default function NotificationsPage() {
  return (
    <DemoPagePlaceholder
      category="System"
      title="Notifications"
      description="Manage system alerts, push notifications, announcements, and communication broadcast rules."
      stats={[
        { title: "Active Alerts", value: "3", status: "Active" },
        { title: "Broadcast Channels", value: "5", status: "Synced" },
        { title: "Delivery Rate", value: "99.8%", status: "Optimal" },
        { title: "Notification Logs", value: "1,420", status: "Synced" },
      ]}
    />
  );
}
