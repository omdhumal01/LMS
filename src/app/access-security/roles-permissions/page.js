"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
  CheckSquare,
  ChevronRight,
  Layers,
  Lock,
  Plus,
  Shield,
  ShieldCheck,
  Sliders,
  UserCheck,
} from "lucide-react";

// Mock Roles Data
const rolesData = [
  {
    id: "role-1",
    name: "Super Admin",
    description: "Full platform management, system settings, security audits, and organization rules.",
    modules: 40,
    level: "Unrestricted",
    status: "Active",
    badgeVariant: "default",
  },
  {
    id: "role-2",
    name: "Admin",
    description: "Academic administration, institution setup, user management, and operational reports.",
    modules: 28,
    level: "High",
    status: "Active",
    badgeVariant: "default",
  },
  {
    id: "role-3",
    name: "Faculty",
    description: "Course delivery, curriculum topics, student assignments, grading, and attendance.",
    modules: 12,
    level: "Medium",
    status: "Active",
    badgeVariant: "secondary",
  },
  {
    id: "role-4",
    name: "Student",
    description: "Access to enrolled courses, study materials, assignment submission, and personal progress.",
    modules: 6,
    level: "Standard",
    status: "Active",
    badgeVariant: "outline",
  },
];

// Initial Permission Matrix State
const initialPermissions = {
  courses: {
    enabled: true,
    submodules: {
      courseManagement: {
        title: "Course Management",
        screens: {
          overview: {
            title: "Overview",
            enabled: true,
            actions: { View: true },
          },
          allCourses: {
            title: "All Courses",
            enabled: true,
            actions: { View: true, Create: true, Edit: true, Delete: true, Export: true },
          },
          courseApproval: {
            title: "Course Approval",
            enabled: true,
            actions: { View: true, Approve: true, Reject: true },
          },
        },
      },
      contentMaterials: {
        title: "Content & Materials",
        screens: {
          learningContent: {
            title: "Learning Content",
            enabled: true,
            actions: { View: true, Create: true, Edit: true, Delete: false },
          },
          lessons: {
            title: "Lessons",
            enabled: true,
            actions: { View: true, Create: true, Edit: true },
          },
        },
      },
    },
  },
};

export default function RolesPermissionsPage() {
  const [selectedRole, setSelectedRole] = React.useState(rolesData[1]);
  const [permissions, setPermissions] = React.useState(initialPermissions);

  // Helper: Select All
  const handleSelectAll = () => {
    const updated = JSON.parse(JSON.stringify(permissions));
    Object.keys(updated.courses.submodules).forEach((subKey) => {
      Object.keys(updated.courses.submodules[subKey].screens).forEach((screenKey) => {
        updated.courses.submodules[subKey].screens[screenKey].enabled = true;
        Object.keys(updated.courses.submodules[subKey].screens[screenKey].actions).forEach((act) => {
          updated.courses.submodules[subKey].screens[screenKey].actions[act] = true;
        });
      });
    });
    setPermissions(updated);
  };

  // Helper: Clear All
  const handleClearAll = () => {
    const updated = JSON.parse(JSON.stringify(permissions));
    Object.keys(updated.courses.submodules).forEach((subKey) => {
      Object.keys(updated.courses.submodules[subKey].screens).forEach((screenKey) => {
        updated.courses.submodules[subKey].screens[screenKey].enabled = false;
        Object.keys(updated.courses.submodules[subKey].screens[screenKey].actions).forEach((act) => {
          updated.courses.submodules[subKey].screens[screenKey].actions[act] = false;
        });
      });
    });
    setPermissions(updated);
  };

  // Helper: Toggle Action
  const toggleAction = (subKey, screenKey, actionKey) => {
    setPermissions((prev) => {
      const updated = JSON.parse(JSON.stringify(prev));
      const current = updated.courses.submodules[subKey].screens[screenKey].actions[actionKey];
      updated.courses.submodules[subKey].screens[screenKey].actions[actionKey] = !current;
      return updated;
    });
  };

  // Helper: Toggle Screen
  const toggleScreen = (subKey, screenKey, enabledState) => {
    setPermissions((prev) => {
      const updated = JSON.parse(JSON.stringify(prev));
      updated.courses.submodules[subKey].screens[screenKey].enabled = enabledState;
      Object.keys(updated.courses.submodules[subKey].screens[screenKey].actions).forEach((act) => {
        updated.courses.submodules[subKey].screens[screenKey].actions[act] = enabledState;
      });
      return updated;
    });
  };

  // Helper: Toggle Module
  const toggleModule = (enabledState) => {
    setPermissions((prev) => {
      const updated = JSON.parse(JSON.stringify(prev));
      updated.courses.enabled = enabledState;
      Object.keys(updated.courses.submodules).forEach((subKey) => {
        Object.keys(updated.courses.submodules[subKey].screens).forEach((screenKey) => {
          updated.courses.submodules[subKey].screens[screenKey].enabled = enabledState;
          Object.keys(updated.courses.submodules[subKey].screens[screenKey].actions).forEach((act) => {
            updated.courses.submodules[subKey].screens[screenKey].actions[act] = enabledState;
          });
        });
      });
      return updated;
    });
  };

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
            <BreadcrumbPage>Roles & Permissions</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Roles & Permissions
          </h1>
          <p className="text-sm text-muted-foreground">
            Define system roles, access levels, and granular action-level permission matrices.
          </p>
        </div>

        <Button className="gap-2">
          <Plus className="size-4" />
          Create New Role
        </Button>
      </div>

      {/* Roles Overview Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">System Roles</CardTitle>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-center">Assigned Modules</TableHead>
              <TableHead>Access Level</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rolesData.map((role) => (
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
                  {role.modules} Modules
                </TableCell>

                {/* Access Level */}
                <TableCell>
                  <Badge variant="outline">{role.level}</Badge>
                </TableCell>

                {/* Status */}
                <TableCell>
                  <Badge variant={role.badgeVariant}>{role.status}</Badge>
                </TableCell>

                {/* Actions Triggering Permission Dialog */}
                <TableCell className="text-right">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedRole(role)}
                      >
                        Manage Permissions
                      </Button>
                    </DialogTrigger>

                    {/* Permission Manager Modal Dialog */}
                    <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col p-6">
                      <DialogHeader className="border-b pb-4">
                        <div className="flex items-center gap-2">
                          <Shield className="size-5 text-primary" />
                          <DialogTitle className="text-xl">
                            Permission Matrix: {selectedRole?.name}
                          </DialogTitle>
                        </div>
                        <DialogDescription>
                          Configure 4-tier granular permissions: Module → Submodule → Screen → Action.
                        </DialogDescription>
                      </DialogHeader>

                      {/* Top Controls: Select All / Clear All */}
                      <div className="flex items-center justify-between bg-muted/40 p-3 rounded-lg border">
                        <div className="flex items-center gap-3">
                          <Switch
                            checked={permissions.courses.enabled}
                            onCheckedChange={toggleModule}
                          />
                          <span className="text-xs font-semibold uppercase tracking-wider">
                            Module: Courses
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="xs"
                            onClick={handleSelectAll}
                          >
                            Select All
                          </Button>
                          <Button
                            variant="ghost"
                            size="xs"
                            onClick={handleClearAll}
                          >
                            Clear All
                          </Button>
                        </div>
                      </div>

                      {/* Permission Hierarchy Matrix List */}
                      <ScrollArea className="flex-1 max-h-[50vh] pr-4">
                        <div className="space-y-6 pt-2">
                          {Object.keys(permissions.courses.submodules).map((subKey) => {
                            const submodule = permissions.courses.submodules[subKey];

                            return (
                              <div
                                key={subKey}
                                className="space-y-3 rounded-lg border p-4 bg-card"
                              >
                                {/* SUBMODULE LEVEL */}
                                <div className="flex items-center justify-between border-b pb-2">
                                  <div className="flex items-center gap-2">
                                    <Layers className="size-4 text-primary" />
                                    <span className="text-sm font-bold text-foreground">
                                      {submodule.title}
                                    </span>
                                  </div>
                                  <span className="text-xs text-muted-foreground font-mono">
                                    Submodule
                                  </span>
                                </div>

                                {/* SCREEN LEVEL & ACTIONS */}
                                <div className="space-y-4 pl-2">
                                  {Object.keys(submodule.screens).map((screenKey) => {
                                    const screen = submodule.screens[screenKey];

                                    return (
                                      <div
                                        key={screenKey}
                                        className="rounded-md border bg-muted/30 p-3"
                                      >
                                        <div className="flex items-center justify-between mb-3">
                                          <div className="flex items-center gap-2">
                                            <Switch
                                              checked={screen.enabled}
                                              onCheckedChange={(checked) =>
                                                toggleScreen(subKey, screenKey, checked)
                                              }
                                            />
                                            <span className="text-sm font-semibold text-foreground">
                                              Screen: {screen.title}
                                            </span>
                                          </div>
                                        </div>

                                        {/* ACTION LEVEL CHECKBOXES */}
                                        <div className="flex flex-wrap gap-4 pl-8 pt-1">
                                          {Object.keys(screen.actions).map((actionKey) => {
                                            const isChecked = screen.actions[actionKey];

                                            return (
                                              <label
                                                key={actionKey}
                                                className="flex items-center gap-2 cursor-pointer text-xs font-medium text-foreground hover:text-primary transition-colors"
                                              >
                                                <Checkbox
                                                  checked={isChecked}
                                                  onCheckedChange={() =>
                                                    toggleAction(subKey, screenKey, actionKey)
                                                  }
                                                />
                                                <span>{actionKey}</span>
                                              </label>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </ScrollArea>

                      <DialogFooter className="border-t pt-4">
                        <DialogTrigger asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogTrigger>
                        <Button>Save Matrix Changes</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
