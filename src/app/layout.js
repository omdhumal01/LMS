import "./globals.css";
import { Inter } from "next/font/google";
import { ThemeToggle } from "@/components/theme-toggle";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bell, Search, User } from "lucide-react";

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

import { AccessControlProvider } from "@/context/access-control-context";
import { RouteGuard } from "@/components/route-guard";
import { UserRoleSwitcher } from "@/components/user-role-switcher";

export const metadata = {
  title: "LMS Super Admin",
  description: "Learning Management System Super Admin Console",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AccessControlProvider>
            <SidebarProvider>
              <AppSidebar />

              <SidebarInset>
                <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between gap-4 border-b bg-background/95 px-4 backdrop-blur-sm">
                  
                  {/* Left: Sidebar Toggle & Search */}
                  <div className="flex items-center gap-3">
                    <SidebarTrigger />

                    <div className="relative hidden w-64 md:block">
                      <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search platform..."
                        className="h-9 w-full bg-muted/40 pl-9 text-sm"
                      />
                    </div>
                  </div>

                  {/* Right: Notifications, Theme Toggle, User Profile Switcher */}
                  <div className="flex items-center gap-2">
                    
                    {/* Notification Access */}
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="relative text-muted-foreground hover:text-foreground"
                      title="Notifications"
                    >
                      <Bell className="size-4" />
                      <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                        3
                      </span>
                    </Button>

                    <ThemeToggle />

                    {/* Divider */}
                    <div className="mx-1 h-4 w-px bg-border" />

                    {/* Interactive User/Role Profile Switcher */}
                    <UserRoleSwitcher />

                  </div>

                </header>

                <main className="flex flex-1 flex-col">
                  <RouteGuard>{children}</RouteGuard>
                </main>
              </SidebarInset>
            </SidebarProvider>
          </AccessControlProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}