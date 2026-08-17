"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Bell,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Settings,
  User,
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

const navigation = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Academics & Learning",
    url: "/academics-learning",
    icon: BookOpen,
  },
  {
    title: "Notifications",
    url: "/notifications",
    icon: Bell,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">

      {/* ================= HEADER ================= */}

      <SidebarHeader className="px-2 py-2">
        <SidebarMenu>
          <SidebarMenuItem>

            <SidebarMenuButton
              asChild
              size="lg"
              tooltip="LMS"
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
                    LMS
                  </span>

                  <span className="truncate text-xs text-muted-foreground">
                    Learning Management
                  </span>

                </div>

              </Link>
            </SidebarMenuButton>

          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>


      {/* ================= CONTENT ================= */}

      <SidebarContent>

        <SidebarGroup className="px-2">

          <SidebarGroupLabel className="px-2 text-xs font-medium">
            Platform
          </SidebarGroupLabel>


          <SidebarGroupContent>

            <SidebarMenu>

              {navigation.map((item) => {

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
                      className="h-10 w-full"
                    >

                      <Link
                        href={item.url}
                        className="flex w-full items-center gap-3"
                      >

                        <item.icon className="size-5 shrink-0" />

                        <span className="truncate">
                          {item.title}
                        </span>

                      </Link>

                    </SidebarMenuButton>

                  </SidebarMenuItem>
                );
              })}

            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>

      </SidebarContent>


      {/* ================= FOOTER ================= */}

      <SidebarFooter className="px-2 py-2">

        <SidebarMenu>

          <SidebarMenuItem>

            <SidebarMenuButton
              size="lg"
              tooltip="Admin"
              className="w-full"
            >

              {/* Avatar */}

              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                <User className="size-4" />
              </div>


              {/* User Information */}

              <div className="grid min-w-0 flex-1 text-left leading-tight">

                <span className="truncate text-sm font-medium">
                  Admin
                </span>

                <span className="truncate text-xs text-muted-foreground">
                  Administrator
                </span>

              </div>

            </SidebarMenuButton>

          </SidebarMenuItem>

        </SidebarMenu>

      </SidebarFooter>

    </Sidebar>
  );
}