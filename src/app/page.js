"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Clock3,
  FileCheck,
  GraduationCap,
  Plus,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { useAccessControl } from "@/context/access-control-context";

export default function Home() {
  const { canAccessRoute } = useAccessControl();
  const canAccessRoles = canAccessRoute("/access-security/roles-permissions");
  const canAccessCourses = canAccessRoute("/academics/courses/all");

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Super Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Comprehensive system overview, platform metrics, pending approvals, and system health.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {canAccessRoles && (
            <Button variant="outline" size="sm" asChild>
              <Link href="/access-security/roles-permissions" className="inline-flex items-center gap-2 whitespace-nowrap">
                <ShieldCheck className="size-4" />
                Roles & Permissions
              </Link>
            </Button>
          )}

          {canAccessCourses && (
            <Button size="sm" asChild>
              <Link href="/academics/courses/all" className="inline-flex items-center gap-2 whitespace-nowrap">
                <Plus className="size-4" />
                Manage Courses
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* 1. PLATFORM OVERVIEW */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          1. Platform Overview
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Organizations</CardTitle>
              <Building2 className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">+2 new campuses this quarter</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">14,280</div>
              <p className="text-xs text-muted-foreground">Across all institutions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
              <BookOpen className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">148</div>
              <p className="text-xs text-muted-foreground">Fall Semester 2026</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Faculty</CardTitle>
              <UserCheck className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">320</div>
              <p className="text-xs text-muted-foreground">Full-time & Adjunct</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 2. USER OVERVIEW & 3. COURSE OVERVIEW */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 2. USER OVERVIEW */}
        <Card className="space-y-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">
                2. User Overview
              </CardTitle>
              <Badge variant="outline">User Distribution</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <GraduationCap className="size-4" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Students</p>
                  <p className="text-xs text-muted-foreground">Enrolled active learners</p>
                </div>
              </div>
              <span className="font-mono text-base font-bold">13,500</span>
            </div>

            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                  <UserCheck className="size-4" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Faculty</p>
                  <p className="text-xs text-muted-foreground">Professors & TAs</p>
                </div>
              </div>
              <span className="font-mono text-base font-bold">320</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <ShieldCheck className="size-4" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Admins & Staff</p>
                  <p className="text-xs text-muted-foreground">System & Academic Administrators</p>
                </div>
              </div>
              <span className="font-mono text-base font-bold">460</span>
            </div>
          </CardContent>
        </Card>

        {/* 3. COURSE OVERVIEW */}
        <Card className="space-y-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">
                3. Course Overview
              </CardTitle>
              <Badge variant="outline">Catalog Status</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="size-5 text-primary" />
                <div>
                  <p className="font-semibold text-sm">Published Courses</p>
                  <p className="text-xs text-muted-foreground">Live and open for student enrollment</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-base font-bold">112</span>
                <Badge variant="default">Published</Badge>
              </div>
            </div>

            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-3">
                <Clock3 className="size-5 text-muted-foreground" />
                <div>
                  <p className="font-semibold text-sm">Draft Courses</p>
                  <p className="text-xs text-muted-foreground">Under active development by faculty</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-base font-bold">24</span>
                <Badge variant="secondary">Draft</Badge>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileCheck className="size-5 text-muted-foreground" />
                <div>
                  <p className="font-semibold text-sm">Pending Approval</p>
                  <p className="text-xs text-muted-foreground">Awaiting Super Admin publishing sign-off</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-base font-bold">12</span>
                <Badge variant="outline">Pending</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4. RECENT ACTIVITY & 5. PENDING ACTIONS */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* 4. RECENT ACTIVITY */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              4. Recent Activity
            </CardTitle>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User / Action</TableHead>
                <TableHead>Module</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium text-sm">
                  Dr. Turing created CS101 Course Details
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">Courses</TableCell>
                <TableCell className="text-xs text-muted-foreground">10 mins ago</TableCell>
                <TableCell className="text-right"><Badge variant="default">Completed</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-sm">
                  Admin updated Faculty Permissions
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">Access & Security</TableCell>
                <TableCell className="text-xs text-muted-foreground">45 mins ago</TableCell>
                <TableCell className="text-right"><Badge variant="default">Success</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-sm">
                  Student STU-802 submitted Web Assignment
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">Learning</TableCell>
                <TableCell className="text-xs text-muted-foreground">2 hours ago</TableCell>
                <TableCell className="text-right"><Badge variant="secondary">Recorded</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-sm">
                  System Automated Audit Log Backup
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">System</TableCell>
                <TableCell className="text-xs text-muted-foreground">4 hours ago</TableCell>
                <TableCell className="text-right"><Badge variant="outline">Automated</Badge></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>

        {/* 5. PENDING ACTIONS */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              5. Pending Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm">Course Approval: AI505</p>
                <Badge variant="outline">High</Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Deep Learning syllabus review requested by Prof. Hinton.
              </p>
            </div>

            <div className="rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm">Role Privilege Request</p>
                <Badge variant="secondary">Medium</Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Faculty elevation request for Assistant TA account.
              </p>
            </div>

            <div className="rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm">Campus License Renewal</p>
                <Badge variant="outline">Routine</Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Annual engineering division seat count re-validation.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 6. SYSTEM NOTIFICATIONS & 7. QUICK ACTIONS */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 6. SYSTEM NOTIFICATIONS */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">
                6. System Notifications
              </CardTitle>
              <Bell className="size-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 rounded-lg border p-3">
              <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold">Database Migration Completed</p>
                <p className="text-xs text-muted-foreground">
                  PostgreSQL cluster snapshot created cleanly with zero downtime.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border p-3">
              <AlertTriangle className="size-4 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold">Security Audit Scheduled</p>
                <p className="text-xs text-muted-foreground">
                  Quarterly access token rotation will initiate Sunday at 02:00 UTC.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 7. QUICK ACTIONS */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              7. Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            <Button variant="outline" className="justify-between h-auto py-3 px-4" asChild>
              <Link href="/academics/courses/all">
                <div className="text-left">
                  <p className="font-semibold text-sm">All Courses</p>
                  <p className="text-xs text-muted-foreground">Manage catalog & table</p>
                </div>
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button variant="outline" className="justify-between h-auto py-3 px-4" asChild>
              <Link href="/academics/courses/details">
                <div className="text-left">
                  <p className="font-semibold text-sm">Course Details</p>
                  <p className="text-xs text-muted-foreground">View 7-tab course screen</p>
                </div>
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button variant="outline" className="justify-between h-auto py-3 px-4" asChild>
              <Link href="/access-security/roles-permissions">
                <div className="text-left">
                  <p className="font-semibold text-sm">Roles & Permissions</p>
                  <p className="text-xs text-muted-foreground">Configure 4-tier matrix</p>
                </div>
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button variant="outline" className="justify-between h-auto py-3 px-4" asChild>
              <Link href="/academics-learning/attendance">
                <div className="text-left">
                  <p className="font-semibold text-sm">Attendance Reports</p>
                  <p className="text-xs text-muted-foreground">Operations dashboard</p>
                </div>
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}