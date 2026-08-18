"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Activity,
  Award,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Globe,
  GraduationCap,
  HeartHandshake,
  History,
  LayoutDashboard,
  Lock,
  Scale,
  Settings,
  ShieldCheck,
  Sliders,
  Sparkles,
  User,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { useAccessControl } from "@/context/access-control-context";

const navSections = [
  {
    group: null,
    items: [
      {
        title: "Dashboard",
        url: "/",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    group: "ACADEMICS",
    items: [
      {
        title: "Academics & Learning",
        url: "/academics-learning",
        icon: BookOpen,
      },
      {
        title: "Assessments & Exams",
        url: "/assessments-exams",
        icon: Award,
      },
      {
        title: "Student Development",
        url: "/student-development",
        icon: GraduationCap,
      },
      {
        title: "Teacher Development",
        url: "/teacher-development",
        icon: UserCheck,
      },
    ],
  },
  {
    group: "STUDENT & EXPERIENCE",
    items: [
      {
        title: "Events & Celebrations",
        url: "/events-celebrations",
        icon: Calendar,
      },
      {
        title: "Sports & Physical Education",
        url: "/sports-physical-education",
        icon: Activity,
      },
      {
        title: "Trips & Experiential Learning",
        url: "/trips-experiential-learning",
        icon: Compass,
      },
      {
        title: "Parent Engagement",
        url: "/parent-engagement",
        icon: HeartHandshake,
      },
    ],
  },
  {
    group: "ADMISSIONS & OUTREACH",
    items: [
      {
        title: "Admissions & Marketing",
        url: "/admissions-marketing",
        icon: UserPlus,
      },
      {
        title: "Branding & Reputation",
        url: "/branding-reputation",
        icon: Sparkles,
      },
      {
        title: "Community & Outreach",
        url: "/community-outreach",
        icon: Globe,
      },
    ],
  },
  {
    group: "OPERATIONS",
    items: [
      {
        title: "Operations & Administration",
        url: "/operations-administration",
        icon: Building2,
      },
      {
        title: "Infrastructure & Safety",
        url: "/infrastructure-safety",
        icon: ShieldCheck,
      },
    ],
  },
  {
    group: "GOVERNANCE",
    items: [
      {
        title: "Compliance & Governance",
        url: "/compliance-governance",
        icon: Scale,
      },
    ],
  },
  {
    group: "ADMINISTRATION",
    items: [
      {
        title: "Organizations",
        url: "/platform/organizations",
        icon: Building2,
      },
      {
        title: "Users",
        url: "/platform/users-roles",
        icon: Users,
      },
      {
        title: "Roles & Permissions",
        url: "/access-security/roles-permissions",
        icon: ShieldCheck,
      },
      {
        title: "Access Control",
        url: "/access-security/access-control",
        icon: Lock,
      },
      {
        title: "Audit Logs",
        url: "/access-security/audit-logs",
        icon: History,
      },
    ],
  },
  {
    group: "SYSTEM",
    items: [
      {
        title: "Notifications",
        url: "/system/notifications",
        icon: Bell,
      },
      {
        title: "Integrations",
        url: "/system/integrations",
        icon: Sliders,
      },
      {
        title: "System Settings",
        url: "/settings",
        icon: Settings,
      },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { canAccessRoute, currentUser, currentRole, isHydrated } = useAccessControl();

  // Filter sections and items based on permissions
  const visibleSections = React.useMemo(() => {
    if (!isHydrated) return navSections;

    return navSections
      .map((section) => {
        const accessibleItems = section.items.filter((item) => canAccessRoute(item.url));
        return {
          ...section,
          items: accessibleItems,
        };
      })
      .filter((section) => section.items.length > 0);
  }, [isHydrated, canAccessRoute]);

  return (
    <Sidebar collapsible="icon">
      {/* ================= HEADER ================= */}
      <SidebarHeader className="px-2 py-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              size="lg"
              tooltip="LMS Super Admin"
              className="w-full"
            >
              <Link href="/" className="flex w-full items-center gap-3">
                {/* Logo */}
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <GraduationCap className="size-5" />
                </div>

                {/* Brand */}
                <div className="grid min-w-0 flex-1 text-left leading-tight">
                  <span className="truncate text-sm font-semibold">
                    LMS Super Admin
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    Management Console
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* ================= CONTENT ================= */}
      <SidebarContent>
        {visibleSections.map((section, idx) => (
          <SidebarGroup key={section.group || `group-${idx}`} className="px-2">
            {section.group && (
              <SidebarGroupLabel className="px-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70">
                {section.group}
              </SidebarGroupLabel>
            )}

            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const isActive =
                    item.url === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.url);

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.title}
                        className="h-9 w-full"
                      >
                        <Link
                          href={item.url}
                          className="flex w-full items-center gap-3"
                        >
                          <item.icon className="size-4 shrink-0" />
                          <span className="truncate">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* ================= FOOTER ================= */}
      <SidebarFooter className="px-2 py-2 border-t border-sidebar-border/50">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip={`${currentUser?.name || "Super Admin"} (${currentRole?.name || "Super Admin"})`}
              className="w-full"
            >
              {/* Avatar */}
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">
                {currentUser?.avatar || <User className="size-4" />}
              </div>

              {/* User Information */}
              <div className="grid min-w-0 flex-1 text-left leading-tight">
                <span className="truncate text-sm font-medium">
                  {currentUser?.name || "Super Admin"}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {currentRole?.name || "System Administrator"}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}