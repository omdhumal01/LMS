"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  CheckSquare,
  ClipboardList,
  Database,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  History,
  Layers,
  LayoutDashboard,
  Lock,
  MessageSquare,
  PieChart,
  Server,
  Settings,
  ShieldCheck,
  Sliders,
  TrendingUp,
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
    group: "PLATFORM",
    items: [
      {
        title: "Organizations",
        url: "/platform/organizations",
        icon: Building2,
      },
      {
        title: "Users & Roles",
        url: "/platform/users-roles",
        icon: Users,
      },
      {
        title: "Academic Structure",
        url: "/platform/academic-structure",
        icon: GraduationCap,
      },
    ],
  },
  {
    group: "ACADEMICS",
    items: [
      {
        title: "Courses",
        url: "/academics/courses",
        icon: BookOpen,
      },
      {
        title: "Students",
        url: "/academics/students",
        icon: Users,
      },
      {
        title: "Faculty",
        url: "/academics/faculty",
        icon: UserCheck,
      },
      {
        title: "Batches & Sections",
        url: "/academics/batches-sections",
        icon: Layers,
      },
      {
        title: "Enrollments",
        url: "/academics/enrollments",
        icon: UserPlus,
      },
    ],
  },
  {
    group: "LEARNING",
    items: [
      {
        title: "Content",
        url: "/learning/content",
        icon: FileText,
      },
      {
        title: "Assignments",
        url: "/learning/assignments",
        icon: ClipboardList,
      },
      {
        title: "Assessments",
        url: "/learning/assessments",
        icon: Award,
      },
      {
        title: "Results",
        url: "/learning/results",
        icon: BarChart3,
      },
    ],
  },
  {
    group: "OPERATIONS",
    items: [
      {
        title: "Attendance",
        url: "/academics-learning/attendance",
        icon: CheckSquare,
      },
      {
        title: "Timetable",
        url: "/operations/timetable",
        icon: Calendar,
      },
      {
        title: "Events",
        url: "/operations/events",
        icon: Bell,
      },
      {
        title: "Communication",
        url: "/operations/communication",
        icon: MessageSquare,
      },
    ],
  },
  {
    group: "REPORTS & ANALYTICS",
    items: [
      {
        title: "Reports",
        url: "/reports-analytics/reports",
        icon: FileSpreadsheet,
      },
      {
        title: "Analytics",
        url: "/reports-analytics/analytics",
        icon: PieChart,
      },
      {
        title: "Performance",
        url: "/reports-analytics/performance",
        icon: TrendingUp,
      },
    ],
  },
  {
    group: "ACCESS & SECURITY",
    items: [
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
        title: "Settings",
        url: "/settings",
        icon: Settings,
      },
      {
        title: "Integrations",
        url: "/system/integrations",
        icon: Sliders,
      },
      {
        title: "System Configuration",
        url: "/system/configuration",
        icon: Server,
      },
    ],
  },
];

import { useAccessControl } from "@/context/access-control-context";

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
              <Link
                href="/"
                className="flex w-full items-center gap-3"
              >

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