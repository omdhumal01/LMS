"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  MoreHorizontal,
  Settings,
  User,
  Users,
} from "lucide-react";

export default function CourseDetailsPage() {
  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/academics/courses">Courses</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/academics/courses/all">All Courses</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Full Stack Development</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Full Stack Development
            </h1>
            <span className="font-mono text-sm font-bold text-muted-foreground">
              CS101
            </span>
            <Badge variant="default">Active</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Comprehensive curriculum covering modern web architecture, frontend frameworks, backend microservices, and cloud databases.
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href="/academics/courses/all">Back to All Courses</Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" className="gap-2">
                Actions
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Edit Course Details</DropdownMenuItem>
              <DropdownMenuItem>Export Syllabus PDF</DropdownMenuItem>
              <DropdownMenuItem>Manage Enrolled Students</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                Archive Course
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Course Detail Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1 bg-muted p-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="faculty">Faculty</TabsTrigger>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* 1. OVERVIEW TAB */}
        <TabsContent value="overview" className="space-y-6 pt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Credits</CardTitle>
                <BookOpen className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.0 Credits</div>
                <p className="text-xs text-muted-foreground">Core Requirement</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Duration</CardTitle>
                <Calendar className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">16 Weeks</div>
                <p className="text-xs text-muted-foreground">Fall Semester 2026</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Enrolled</CardTitle>
                <Users className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">340 Students</div>
                <p className="text-xs text-muted-foreground">4 Active Sections</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Department</CardTitle>
                <GraduationCap className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Engineering</div>
                <p className="text-xs text-muted-foreground">Computer Science Division</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>About This Course</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-foreground/90 leading-relaxed">
                <p>
                  Full Stack Development provides an in-depth exploration of client-server application architecture, modern JavaScript runtime environments, microservice patterns, and relational & non-relational database management.
                </p>
                <p>
                  Students learn to build scalable, secure, and production-ready web applications using industrial best practices, automated CI/CD pipelines, and cloud deployment frameworks.
                </p>

                <Separator className="my-4" />

                <h3 className="font-semibold text-foreground">Learning Objectives</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    Master reactive frontend component design and state management.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    Design secure RESTful APIs and GraphQL query endpoints.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    Implement schema migrations, indexing, and ORM database layers.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    Deploy production services with containerization and cloud infrastructure.
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Prerequisites</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border p-3">
                  <p className="font-semibold text-sm">CS100 - Intro to Programming</p>
                  <p className="text-xs text-muted-foreground">Grade C or higher required</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="font-semibold text-sm">MAT105 - Discrete Mathematics</p>
                  <p className="text-xs text-muted-foreground">Corequisite</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 2. CURRICULUM TAB */}
        <TabsContent value="curriculum" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Curriculum Units & Structure</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Unit Code</TableHead>
                  <TableHead>Unit Title</TableHead>
                  <TableHead>Topics</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Assessment Type</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-mono text-xs font-bold">UNIT-01</TableCell>
                  <TableCell className="font-medium">Web Architecture & HTML/CSS Systems</TableCell>
                  <TableCell className="text-xs text-muted-foreground">4 Topics</TableCell>
                  <TableCell className="text-xs">2 Weeks</TableCell>
                  <TableCell className="text-xs">Quiz & Lab 1</TableCell>
                  <TableCell><Badge variant="default">Completed</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs font-bold">UNIT-02</TableCell>
                  <TableCell className="font-medium">JavaScript ES6+ & Reactive Frontend</TableCell>
                  <TableCell className="text-xs text-muted-foreground">6 Topics</TableCell>
                  <TableCell className="text-xs">4 Weeks</TableCell>
                  <TableCell className="text-xs">Project Assignment</TableCell>
                  <TableCell><Badge variant="default">Active</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs font-bold">UNIT-03</TableCell>
                  <TableCell className="font-medium">Backend REST APIs & Node.js Runtimes</TableCell>
                  <TableCell className="text-xs text-muted-foreground">5 Topics</TableCell>
                  <TableCell className="text-xs">4 Weeks</TableCell>
                  <TableCell className="text-xs">Midterm Exam</TableCell>
                  <TableCell><Badge variant="secondary">Scheduled</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs font-bold">UNIT-04</TableCell>
                  <TableCell className="font-medium">Relational Databases & ORMs</TableCell>
                  <TableCell className="text-xs text-muted-foreground">4 Topics</TableCell>
                  <TableCell className="text-xs">3 Weeks</TableCell>
                  <TableCell className="text-xs">Lab Exam 2</TableCell>
                  <TableCell><Badge variant="secondary">Scheduled</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs font-bold">UNIT-05</TableCell>
                  <TableCell className="font-medium">Cloud Deployment & Capstone Project</TableCell>
                  <TableCell className="text-xs text-muted-foreground">3 Topics</TableCell>
                  <TableCell className="text-xs">3 Weeks</TableCell>
                  <TableCell className="text-xs">Final Capstone</TableCell>
                  <TableCell><Badge variant="outline">Upcoming</Badge></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* 3. CONTENT TAB */}
        <TabsContent value="content" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Course Learning Resources & Media</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Resource Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>File Size</TableHead>
                  <TableHead>Uploaded</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="flex items-center gap-2 font-medium">
                    <FileText className="size-4 text-primary" />
                    Full_Stack_Syllabus_2026.pdf
                  </TableCell>
                  <TableCell><Badge variant="outline">PDF Document</Badge></TableCell>
                  <TableCell className="text-xs text-muted-foreground">2.4 MB</TableCell>
                  <TableCell className="text-xs text-muted-foreground">01 Aug 2026</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon-sm">
                      <Download className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="flex items-center gap-2 font-medium">
                    <FileText className="size-4 text-primary" />
                    Module_1_Frontend_Architecture.pdf
                  </TableCell>
                  <TableCell><Badge variant="outline">Lecture Slides</Badge></TableCell>
                  <TableCell className="text-xs text-muted-foreground">8.1 MB</TableCell>
                  <TableCell className="text-xs text-muted-foreground">05 Aug 2026</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon-sm">
                      <Download className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="flex items-center gap-2 font-medium">
                    <FileText className="size-4 text-primary" />
                    Lab_Manual_Node_Express.pdf
                  </TableCell>
                  <TableCell><Badge variant="outline">Lab Manual</Badge></TableCell>
                  <TableCell className="text-xs text-muted-foreground">4.2 MB</TableCell>
                  <TableCell className="text-xs text-muted-foreground">10 Aug 2026</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon-sm">
                      <Download className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* 4. FACULTY TAB */}
        <TabsContent value="faculty" className="pt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Instructors & Teaching Staff</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-4">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <User className="size-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">Dr. Alan Turing</p>
                      <Badge variant="default">Lead Instructor</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">alan.turing@lms.edu • Office: Turing Hall 302</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Contact Professor</Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <User className="size-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">Ada Lovelace</p>
                      <Badge variant="secondary">Teaching Assistant</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">ada.lovelace@lms.edu • Office Hours: Tue/Thu 2-4 PM</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Contact TA</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 5. STUDENTS TAB */}
        <TabsContent value="students" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Enrolled Student Roster</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Section</TableHead>
                  <TableHead className="text-right">Attendance</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-mono text-xs font-bold">STU-2026-001</TableCell>
                  <TableCell className="font-medium">Grace Hopper</TableCell>
                  <TableCell><Badge variant="outline font-normal">Section A</Badge></TableCell>
                  <TableCell className="text-right font-semibold">98%</TableCell>
                  <TableCell><Badge variant="default">Active</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs font-bold">STU-2026-002</TableCell>
                  <TableCell className="font-medium">John von Neumann</TableCell>
                  <TableCell><Badge variant="outline font-normal">Section A</Badge></TableCell>
                  <TableCell className="text-right font-semibold">95%</TableCell>
                  <TableCell><Badge variant="default">Active</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs font-bold">STU-2026-003</TableCell>
                  <TableCell className="font-medium">Claude Shannon</TableCell>
                  <TableCell><Badge variant="outline font-normal">Section B</Badge></TableCell>
                  <TableCell className="text-right font-semibold">92%</TableCell>
                  <TableCell><Badge variant="default">Active</Badge></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* 6. ASSESSMENTS TAB */}
        <TabsContent value="assessments" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Assessment & Grading Schedule</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableRow>
                    <TableHead>Assessment Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Weightage</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Total Points</TableHead>
                  </TableRow>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Assignment 1: Component State Design</TableCell>
                  <TableCell><Badge variant="outline">Assignment</Badge></TableCell>
                  <TableCell className="font-semibold">10%</TableCell>
                  <TableCell className="text-xs text-muted-foreground">15 Sep 2026</TableCell>
                  <TableCell className="tabular-nums">100 Pts</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Midterm Practical Examination</TableCell>
                  <TableCell><Badge variant="default">Exam</Badge></TableCell>
                  <TableCell className="font-semibold">30%</TableCell>
                  <TableCell className="text-xs text-muted-foreground">20 Oct 2026</TableCell>
                  <TableCell className="tabular-nums">150 Pts</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Final Capstone Web Application</TableCell>
                  <TableCell><Badge variant="default">Capstone</Badge></TableCell>
                  <TableCell className="font-semibold">40%</TableCell>
                  <TableCell className="text-xs text-muted-foreground">10 Dec 2026</TableCell>
                  <TableCell className="tabular-nums">200 Pts</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* 7. SETTINGS TAB */}
        <TabsContent value="settings" className="pt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Course Configuration & Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between border-b pb-4">
                <div>
                  <p className="font-semibold text-sm">Course Enrollment Visibility</p>
                  <p className="text-xs text-muted-foreground">Allow students to self-enroll in this course</p>
                </div>
                <Badge variant="default">Enabled</Badge>
              </div>

              <div className="flex items-center justify-between border-b pb-4">
                <div>
                  <p className="font-semibold text-sm">Syllabus Revision Lock</p>
                  <p className="text-xs text-muted-foreground">Require administrator approval to modify course units</p>
                </div>
                <Badge variant="secondary">Locked</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">Maximum Student Capacity</p>
                  <p className="text-xs text-muted-foreground">Maximum enrollment across all sections</p>
                </div>
                <span className="font-mono text-sm font-bold">400 Students</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
