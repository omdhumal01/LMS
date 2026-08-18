"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronRight,
  Filter,
  Info,
  Layers,
  Lock,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  User,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { useAccessControl } from "@/context/access-control-context";
import { MODULE_DEFINITIONS } from "@/lib/access-control";

export default function AccessManagementPage() {
  const {
    roles,
    users,
    rolePermissions,
    userOverrides,
    updateRolePermissions,
    updateUserOverrides,
    resetUserOverrides,
    currentUser,
  } = useAccessControl();

  // Search & Filtering State
  const [userSearch, setUserSearch] = React.useState("");
  const [moduleSearch, setModuleSearch] = React.useState("");

  // Role Permission Modal State
  const [editingRole, setEditingRole] = React.useState(null);
  const [roleMatrixDraft, setRoleMatrixDraft] = React.useState(null);

  // User Overrides Modal State
  const [editingUser, setEditingUser] = React.useState(null);
  const [userOverridesDraft, setUserOverridesDraft] = React.useState(null);

  // Open Role Edit Modal
  const handleOpenRoleModal = (role) => {
    setEditingRole(role);
    const existing = rolePermissions[role.id] || {};
    setRoleMatrixDraft(JSON.parse(JSON.stringify(existing)));
  };

  // Open User Overrides Modal
  const handleOpenUserModal = (user) => {
    setEditingUser(user);
    const existing = userOverrides[user.id] || {};
    setUserOverridesDraft(JSON.parse(JSON.stringify(existing)));
  };

  // Save Role Matrix
  const handleSaveRoleMatrix = () => {
    if (editingRole && roleMatrixDraft) {
      updateRolePermissions(editingRole.id, roleMatrixDraft);
      setEditingRole(null);
      setRoleMatrixDraft(null);
    }
  };

  // Save User Overrides
  const handleSaveUserOverrides = () => {
    if (editingUser && userOverridesDraft) {
      updateUserOverrides(editingUser.id, userOverridesDraft);
      setEditingUser(null);
      setUserOverridesDraft(null);
    }
  };

  // Helper: Toggle Module in Role Draft
  const toggleRoleModule = (modId, checked) => {
    if (!roleMatrixDraft) return;
    const updated = { ...roleMatrixDraft };
    if (!updated[modId]) {
      updated[modId] = { enabled: checked, submodules: {} };
    } else {
      updated[modId].enabled = checked;
    }

    // Toggle submodules and actions
    const modDef = MODULE_DEFINITIONS.find((m) => m.id === modId);
    if (modDef) {
      modDef.submodules.forEach((sub) => {
        if (!updated[modId].submodules[sub.id]) {
          updated[modId].submodules[sub.id] = { enabled: checked, actions: {} };
        } else {
          updated[modId].submodules[sub.id].enabled = checked;
        }
        ["view", "create", "edit", "delete"].forEach((act) => {
          updated[modId].submodules[sub.id].actions[act] = checked;
        });
      });
    }
    setRoleMatrixDraft({ ...updated });
  };

  // Helper: Toggle Submodule in Role Draft
  const toggleRoleSubmodule = (modId, subId, checked) => {
    if (!roleMatrixDraft) return;
    const updated = { ...roleMatrixDraft };
    if (!updated[modId]) updated[modId] = { enabled: true, submodules: {} };
    if (!updated[modId].submodules[subId]) {
      updated[modId].submodules[subId] = { enabled: checked, actions: {} };
    } else {
      updated[modId].submodules[subId].enabled = checked;
    }
    ["view", "create", "edit", "delete"].forEach((act) => {
      updated[modId].submodules[subId].actions[act] = checked;
    });

    // If a submodule is enabled, ensure module is enabled
    if (checked) {
      updated[modId].enabled = true;
    }
    setRoleMatrixDraft({ ...updated });
  };

  // Helper: Toggle Action in Role Draft
  const toggleRoleAction = (modId, subId, actionKey) => {
    if (!roleMatrixDraft) return;
    const updated = { ...roleMatrixDraft };
    if (!updated[modId]) updated[modId] = { enabled: true, submodules: {} };
    if (!updated[modId].submodules[subId]) {
      updated[modId].submodules[subId] = { enabled: true, actions: {} };
    }
    const currentVal = Boolean(updated[modId].submodules[subId]?.actions?.[actionKey]);
    updated[modId].submodules[subId].actions[actionKey] = !currentVal;

    // If any action is enabled, ensure submodule and module are enabled
    if (!currentVal) {
      updated[modId].enabled = true;
      updated[modId].submodules[subId].enabled = true;
    }
    setRoleMatrixDraft({ ...updated });
  };

  // Helper: Select All for Role Draft
  const handleSelectAllRole = () => {
    if (!roleMatrixDraft) return;
    const updated = { ...roleMatrixDraft };
    MODULE_DEFINITIONS.forEach((mod) => {
      updated[mod.id] = { enabled: true, submodules: {} };
      mod.submodules.forEach((sub) => {
        updated[mod.id].submodules[sub.id] = {
          enabled: true,
          actions: { view: true, create: true, edit: true, delete: true },
        };
      });
    });
    setRoleMatrixDraft(updated);
  };

  // Helper: Clear All for Role Draft
  const handleClearAllRole = () => {
    if (!roleMatrixDraft) return;
    const updated = { ...roleMatrixDraft };
    MODULE_DEFINITIONS.forEach((mod) => {
      updated[mod.id] = { enabled: false, submodules: {} };
      mod.submodules.forEach((sub) => {
        updated[mod.id].submodules[sub.id] = {
          enabled: false,
          actions: { view: false, create: false, edit: false, delete: false },
        };
      });
    });
    setRoleMatrixDraft(updated);
  };

  // Count active modules for a role
  const getAssignedModulesCount = (roleId) => {
    if (roleId === "super_admin") return "All (7 Modules)";
    const matrix = rolePermissions[roleId];
    if (!matrix) return "0 Modules";
    let count = 0;
    MODULE_DEFINITIONS.forEach((mod) => {
      if (matrix[mod.id]?.enabled) count++;
    });
    return `${count} of ${MODULE_DEFINITIONS.length} Modules`;
  };

  // Count active overrides for a user
  const getUserOverridesCount = (userId) => {
    const overrides = userOverrides[userId];
    if (!overrides) return 0;
    let count = 0;
    Object.keys(overrides).forEach((modKey) => {
      if (overrides[modKey]?.enabled !== undefined) count++;
      if (overrides[modKey]?.submodules) {
        Object.keys(overrides[modKey].submodules).forEach((subKey) => {
          if (overrides[modKey].submodules[subKey]?.enabled !== undefined) count++;
          if (overrides[modKey].submodules[subKey]?.actions) {
            count += Object.keys(overrides[modKey].submodules[subKey].actions).length;
          }
        });
      }
    });
    return count;
  };

  // Filtered Users list
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.department.toLowerCase().includes(userSearch.toLowerCase())
  );

  // Filtered Modules list
  const filteredModules = MODULE_DEFINITIONS.filter(
    (m) =>
      m.title.toLowerCase().includes(moduleSearch.toLowerCase()) ||
      m.submodules.some((s) => s.title.toLowerCase().includes(moduleSearch.toLowerCase()))
  );

  return (
    <div className="space-y-6 p-6">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Access &amp; Security</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Access Management</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Access Management &amp; Permissions
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage 4-tier access hierarchy: Role/User &rarr; Module &rarr; Submodule &rarr; Actions (View, Create, Edit, Delete).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1 px-3 py-1 font-mono text-xs">
            <ShieldCheck className="size-3.5 text-primary" />
            Super Admin Enforced
          </Badge>
        </div>
      </div>

      {/* 3-Tab Structure: Roles | Users | Modules */}
      <Tabs defaultValue="roles" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="roles" className="gap-2">
            <Shield className="size-4" />
            Roles
          </TabsTrigger>
          <TabsTrigger value="users" className="gap-2">
            <Users className="size-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="modules" className="gap-2">
            <Layers className="size-4" />
            Modules
          </TabsTrigger>
        </TabsList>

        {/* ================= TAB 1: ROLES ================= */}
        <TabsContent value="roles" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-lg">System Role Definitions</CardTitle>
                <CardDescription>
                  Configure baseline permission matrices for each platform role.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Role</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-center">Assigned Modules</TableHead>
                    <TableHead>Access Level</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Manage</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {roles.map((role) => {
                    const isImmutable = role.id === "super_admin";

                    return (
                      <TableRow key={role.id}>
                        {/* Role Name */}
                        <TableCell className="font-semibold text-foreground">
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="size-4 text-primary" />
                            <span>{role.name}</span>
                          </div>
                        </TableCell>

                        {/* Description */}
                        <TableCell className="max-w-md text-xs text-muted-foreground">
                          {role.description}
                        </TableCell>

                        {/* Assigned Modules */}
                        <TableCell className="text-center font-mono text-xs font-bold">
                          {getAssignedModulesCount(role.id)}
                        </TableCell>

                        {/* Access Level */}
                        <TableCell>
                          <Badge variant="outline">{role.level}</Badge>
                        </TableCell>

                        {/* Status */}
                        <TableCell>
                          <Badge variant={role.badgeVariant}>{role.status}</Badge>
                        </TableCell>

                        {/* Manage Access Button */}
                        <TableCell className="text-right">
                          <Button
                            variant={isImmutable ? "outline" : "default"}
                            size="sm"
                            onClick={() => handleOpenRoleModal(role)}
                          >
                            {isImmutable ? "View Matrix" : "Manage Access"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ================= TAB 2: USERS ================= */}
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-lg">User Access &amp; Overrides</CardTitle>
                <CardDescription>
                  Apply user-specific access overrides on top of default role permissions.
                </CardDescription>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                <Input
                  placeholder="Search user, email, dept..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="h-9 pl-9 text-xs"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Assigned Role</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Access Status</TableHead>
                    <TableHead className="text-right">Manage Access</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                        No users found matching search criteria.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user) => {
                      const userRole = roles.find((r) => r.id === user.roleId) || roles[0];
                      const overridesCount = getUserOverridesCount(user.id);
                      const hasOverrides = overridesCount > 0;

                      return (
                        <TableRow key={user.id}>
                          {/* User Name & Email */}
                          <TableCell>
                            <div className="flex items-center gap-2.5">
                              <Avatar className="size-8 border bg-primary/10 text-primary font-bold text-xs">
                                <AvatarFallback>{user.avatar}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold text-sm leading-tight text-foreground">
                                  {user.name}
                                </p>
                                <p className="text-xs text-muted-foreground">{user.email}</p>
                              </div>
                            </div>
                          </TableCell>

                          {/* Role */}
                          <TableCell>
                            <Badge variant={userRole.badgeVariant}>{userRole.name}</Badge>
                          </TableCell>

                          {/* Department */}
                          <TableCell className="text-xs text-muted-foreground">
                            {user.department}
                          </TableCell>

                          {/* Access Status */}
                          <TableCell>
                            {user.roleId === "super_admin" ? (
                              <Badge variant="default" className="gap-1">
                                <ShieldCheck className="size-3" /> Full Access
                              </Badge>
                            ) : hasOverrides ? (
                              <Badge variant="secondary" className="gap-1 font-mono">
                                <Sliders className="size-3 text-primary" /> {overridesCount} Overrides
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-muted-foreground">
                                Role Defaults
                              </Badge>
                            )}
                          </TableCell>

                          {/* Manage Actions */}
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              {hasOverrides && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => resetUserOverrides(user.id)}
                                  className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-destructive"
                                  title="Reset to Role Defaults"
                                >
                                  <RotateCcw className="size-3.5" />
                                  Reset
                                </Button>
                              )}
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleOpenUserModal(user)}
                                className="h-8 text-xs"
                                disabled={user.roleId === "super_admin"}
                              >
                                {user.roleId === "super_admin" ? "Unrestricted" : "Manage Overrides"}
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ================= TAB 3: MODULES ================= */}
        <TabsContent value="modules" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-lg">System Modules &amp; Submodules</CardTitle>
                <CardDescription>
                  Master inventory of all platform routes and role access breakdown.
                </CardDescription>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                <Input
                  placeholder="Search modules..."
                  value={moduleSearch}
                  onChange={(e) => setModuleSearch(e.target.value)}
                  className="h-9 pl-9 text-xs"
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {filteredModules.map((mod) => (
                <div key={mod.id} className="rounded-lg border bg-card p-4 space-y-3">
                  <div className="flex items-center justify-between border-b pb-3">
                    <div className="flex items-center gap-2">
                      <Layers className="size-5 text-primary" />
                      <h3 className="font-bold text-base text-foreground">{mod.title}</h3>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground">
                      {mod.submodules.length} Submodules
                    </span>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {mod.submodules.map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-md border bg-muted/20 p-3 flex flex-col justify-between gap-2"
                      >
                        <div>
                          <p className="text-sm font-semibold text-foreground">{sub.title}</p>
                          <p className="text-[11px] font-mono text-muted-foreground truncate">
                            {sub.route}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 pt-1 border-t">
                          {roles.map((r) => {
                            const isAllowed =
                              r.id === "super_admin" ||
                              Boolean(rolePermissions[r.id]?.[mod.id]?.submodules?.[sub.id]?.enabled);

                            return (
                              <Badge
                                key={r.id}
                                variant={isAllowed ? "default" : "outline"}
                                className={`text-[10px] px-1.5 py-0 ${!isAllowed ? "opacity-40" : ""}`}
                              >
                                {r.name[0]}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ================= DIALOG 1: ROLE PERMISSION MATRIX ================= */}
      <Dialog open={Boolean(editingRole)} onOpenChange={(open) => !open && setEditingRole(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col p-6">
          <DialogHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="size-5 text-primary" />
                <DialogTitle className="text-xl">
                  Permission Matrix: {editingRole?.name}
                </DialogTitle>
              </div>
              <Badge variant={editingRole?.badgeVariant}>{editingRole?.level} Level</Badge>
            </div>
            <DialogDescription>
              Configure 4-tier granular permissions: Module &rarr; Submodule &rarr; Screen &rarr; Actions.
            </DialogDescription>
          </DialogHeader>

          {editingRole?.id === "super_admin" ? (
            <div className="flex flex-col items-center justify-center p-8 text-center space-y-3 bg-muted/20 rounded-lg">
              <ShieldCheck className="size-12 text-primary" />
              <h3 className="font-bold text-lg text-foreground">Super Admin Full Unrestricted Access</h3>
              <p className="text-sm text-muted-foreground max-w-md">
                Super Admin retains immutable access to all modules, screens, and administrative capabilities by design to ensure platform safety.
              </p>
            </div>
          ) : (
            <>
              {/* Top Controls */}
              <div className="flex items-center justify-between bg-muted/40 p-3 rounded-lg border">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Bulk Configuration
                </span>
                <div className="flex gap-2">
                  <Button variant="outline" size="xs" onClick={handleSelectAllRole}>
                    Select All
                  </Button>
                  <Button variant="ghost" size="xs" onClick={handleClearAllRole}>
                    Clear All
                  </Button>
                </div>
              </div>

              {/* Matrix Scroll Area */}
              <ScrollArea className="flex-1 max-h-[48vh] pr-4">
                <div className="space-y-6 pt-2">
                  {MODULE_DEFINITIONS.map((mod) => {
                    const isModEnabled = Boolean(roleMatrixDraft?.[mod.id]?.enabled);

                    return (
                      <div key={mod.id} className="space-y-3 rounded-lg border p-4 bg-card">
                        {/* MODULE LEVEL */}
                        <div className="flex items-center justify-between border-b pb-2">
                          <div className="flex items-center gap-3">
                            <Switch
                              checked={isModEnabled}
                              onCheckedChange={(checked) => toggleRoleModule(mod.id, checked)}
                            />
                            <span className="text-sm font-bold text-foreground">
                              Module: {mod.title}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground font-mono">
                            {mod.submodules.length} Submodules
                          </span>
                        </div>

                        {/* SUBMODULES & ACTIONS */}
                        {isModEnabled && (
                          <div className="space-y-3 pl-2">
                            {mod.submodules.map((sub) => {
                              const isSubEnabled = Boolean(
                                roleMatrixDraft?.[mod.id]?.submodules?.[sub.id]?.enabled
                              );
                              const subActions =
                                roleMatrixDraft?.[mod.id]?.submodules?.[sub.id]?.actions || {};

                              return (
                                <div
                                  key={sub.id}
                                  className="rounded-md border bg-muted/30 p-3 space-y-2"
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                      <Switch
                                        checked={isSubEnabled}
                                        onCheckedChange={(checked) =>
                                          toggleRoleSubmodule(mod.id, sub.id, checked)
                                        }
                                      />
                                      <span className="text-xs font-semibold text-foreground">
                                        {sub.title}
                                      </span>
                                    </div>
                                    <span className="text-[10px] font-mono text-muted-foreground">
                                      {sub.route}
                                    </span>
                                  </div>

                                  {isSubEnabled && (
                                    <div className="flex flex-wrap gap-4 pl-8 pt-1 border-t border-border/40">
                                      {["view", "create", "edit", "delete"].map((act) => {
                                        const isChecked = Boolean(subActions[act]);

                                        return (
                                          <label
                                            key={act}
                                            className="flex items-center gap-1.5 cursor-pointer text-xs font-medium text-foreground hover:text-primary transition-colors capitalize"
                                          >
                                            <Checkbox
                                              checked={isChecked}
                                              onCheckedChange={() =>
                                                toggleRoleAction(mod.id, sub.id, act)
                                              }
                                            />
                                            <span>{act}</span>
                                          </label>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </>
          )}

          <DialogFooter className="border-t pt-4">
            <Button variant="outline" onClick={() => setEditingRole(null)}>
              {editingRole?.id === "super_admin" ? "Close" : "Cancel"}
            </Button>
            {editingRole?.id !== "super_admin" && (
              <Button onClick={handleSaveRoleMatrix}>Save Matrix Changes</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ================= DIALOG 2: USER OVERRIDES ================= */}
      <Dialog open={Boolean(editingUser)} onOpenChange={(open) => !open && setEditingUser(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col p-6">
          <DialogHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCheck className="size-5 text-primary" />
                <DialogTitle className="text-xl">
                  User Overrides: {editingUser?.name}
                </DialogTitle>
              </div>
              <Badge variant="outline">{editingUser?.email}</Badge>
            </div>
            <DialogDescription>
              Grant or revoke specific access overrides for this user beyond role defaults.
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="flex-1 max-h-[50vh] pr-4">
            <div className="space-y-4 pt-2">
              {MODULE_DEFINITIONS.map((mod) => {
                const userRole = roles.find((r) => r.id === editingUser?.roleId);
                const roleDefaultMod = Boolean(rolePermissions[userRole?.id]?.[mod.id]?.enabled);
                const overrideMod = userOverridesDraft?.[mod.id]?.enabled;
                const effectiveMod = overrideMod !== undefined ? overrideMod : roleDefaultMod;

                return (
                  <div key={mod.id} className="rounded-lg border p-4 bg-card space-y-3">
                    <div className="flex items-center justify-between border-b pb-2">
                      <div className="flex items-center gap-3">
                        <Switch
                          checked={effectiveMod}
                          onCheckedChange={(checked) => {
                            const updated = { ...userOverridesDraft };
                            if (!updated[mod.id]) updated[mod.id] = { submodules: {} };
                            updated[mod.id].enabled = checked;
                            setUserOverridesDraft(updated);
                          }}
                        />
                        <div>
                          <span className="text-sm font-bold text-foreground">
                            {mod.title}
                          </span>
                          {overrideMod !== undefined && (
                            <Badge variant="secondary" className="ml-2 text-[9px]">
                              Override
                            </Badge>
                          )}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        Role default: {roleDefaultMod ? "Allowed" : "Blocked"}
                      </span>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {mod.submodules.map((sub) => {
                        const roleDefaultSub = Boolean(
                          rolePermissions[userRole?.id]?.[mod.id]?.submodules?.[sub.id]?.enabled
                        );
                        const overrideSub =
                          userOverridesDraft?.[mod.id]?.submodules?.[sub.id]?.enabled;
                        const effectiveSub =
                          overrideSub !== undefined ? overrideSub : roleDefaultSub;

                        return (
                          <div
                            key={sub.id}
                            className="rounded-md border bg-muted/20 p-2.5 flex items-center justify-between"
                          >
                            <div>
                              <p className="text-xs font-semibold">{sub.title}</p>
                              <p className="text-[10px] font-mono text-muted-foreground">
                                {sub.route}
                              </p>
                            </div>

                            <Switch
                              checked={effectiveSub}
                              onCheckedChange={(checked) => {
                                const updated = { ...userOverridesDraft };
                                if (!updated[mod.id]) updated[mod.id] = { submodules: {} };
                                if (!updated[mod.id].submodules[sub.id]) {
                                  updated[mod.id].submodules[sub.id] = { actions: {} };
                                }
                                updated[mod.id].submodules[sub.id].enabled = checked;
                                setUserOverridesDraft(updated);
                              }}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>

          <DialogFooter className="border-t pt-4 flex justify-between items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUserOverridesDraft({})}
              className="text-xs text-muted-foreground hover:text-destructive"
            >
              Clear All Overrides
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setEditingUser(null)}>
                Cancel
              </Button>
              <Button onClick={handleSaveUserOverrides}>Save User Overrides</Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
