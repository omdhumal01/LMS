"use client";

import * as React from "react";
import { useAccessControl } from "@/context/access-control-context";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, ChevronDown, ShieldCheck, User } from "lucide-react";

export function UserRoleSwitcher() {
  const { users, roles, currentUser, currentRole, switchUser, isHydrated } = useAccessControl();

  if (!isHydrated) {
    return (
      <div className="flex items-center gap-2">
        <Avatar className="size-8 border bg-primary/10 text-primary">
          <AvatarFallback>
            <User className="size-4" />
          </AvatarFallback>
        </Avatar>
        <div className="hidden text-left text-xs md:block">
          <p className="font-semibold leading-none text-foreground">Super Admin</p>
          <p className="mt-0.5 text-muted-foreground leading-none">System Admin</p>
        </div>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex h-9 items-center gap-2 px-2 hover:bg-accent focus-visible:ring-1"
        >
          <Avatar className="size-7 border bg-primary/10 text-primary">
            <AvatarFallback className="text-[11px] font-bold">
              {currentUser.avatar || <User className="size-3.5" />}
            </AvatarFallback>
          </Avatar>

          <div className="hidden text-left text-xs md:block">
            <div className="flex items-center gap-1.5">
              <p className="font-semibold leading-none text-foreground truncate max-w-[110px]">
                {currentUser.name}
              </p>
              <Badge variant={currentRole.badgeVariant} className="px-1 py-0 text-[9px] h-4">
                {currentRole.name}
              </Badge>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-foreground leading-none truncate max-w-[130px]">
              {currentUser.department}
            </p>
          </div>

          <ChevronDown className="size-3.5 text-muted-foreground opacity-60 ml-0.5" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex items-center justify-between text-xs">
          <span>Switch Active User / Role</span>
          <ShieldCheck className="size-3.5 text-primary" />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {users.map((user) => {
          const userRole = roles.find((r) => r.id === user.roleId) || roles[0];
          const isSelected = user.id === currentUser.id;

          return (
            <DropdownMenuItem
              key={user.id}
              onClick={() => switchUser(user.id)}
              className="flex items-center justify-between py-2 cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Avatar className="size-7 border bg-muted text-[11px] font-bold">
                  <AvatarFallback>{user.avatar}</AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="text-xs font-semibold leading-tight text-foreground">
                    {user.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground leading-tight">
                    {userRole.name} &bull; {user.department}
                  </p>
                </div>
              </div>

              {isSelected && <Check className="size-4 text-primary shrink-0" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
