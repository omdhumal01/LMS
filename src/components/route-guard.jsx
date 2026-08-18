"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccessControl } from "@/context/access-control-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, ArrowLeft, UserCheck } from "lucide-react";

export function RouteGuard({ children }) {
  const pathname = usePathname();
  const { isHydrated, canAccessRoute, currentUser, currentRole, switchUser } = useAccessControl();

  if (!isHydrated) {
    return <>{children}</>;
  }

  const isAllowed = canAccessRoute(pathname);

  if (!isAllowed) {
    return (
      <div className="flex flex-1 items-center justify-center p-6 min-h-[70vh]">
        <Card className="max-w-md w-full border-destructive/30 bg-destructive/5 shadow-lg">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <ShieldAlert className="size-6" />
            </div>
            <CardTitle className="text-xl font-bold tracking-tight text-foreground">
              Access Restricted (403)
            </CardTitle>
            <CardDescription className="text-sm">
              Your account does not have permission to view this route or module.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 pt-4">
            <div className="rounded-lg border bg-background p-3 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Active User:</span>
                <span className="font-medium text-foreground">{currentUser.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Assigned Role:</span>
                <Badge variant={currentRole.badgeVariant}>{currentRole.name}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Requested Path:</span>
                <span className="font-mono text-muted-foreground truncate max-w-[200px]">{pathname}</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              Access is managed dynamically by Super Admins through the Access Control matrix.
            </p>
          </CardContent>

          <CardFooter className="flex flex-col sm:flex-row gap-2 pt-2">
            <Button variant="outline" className="w-full sm:flex-1" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 size-4" />
                Dashboard
              </Link>
            </Button>
            <Button
              className="w-full sm:flex-1 gap-2"
              onClick={() => switchUser("user-1")}
            >
              <UserCheck className="size-4" />
              Switch to Super Admin
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
