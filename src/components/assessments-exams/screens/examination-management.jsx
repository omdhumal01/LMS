"use client";

import * as React from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  PlayCircle
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ExaminationManagementScreen({ screen }) {
  if (screen.id === "summary") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Exams</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">Starting this month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Exams</CardTitle>
              <PlayCircle className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-700">2</div>
              <p className="text-xs text-emerald-600/80 mt-1">Currently ongoing</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed Exams</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45</div>
              <p className="text-xs text-muted-foreground mt-1">This academic year</p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50/30">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-amber-800">Pending Approval</CardTitle>
              <AlertCircle className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-700">4</div>
              <p className="text-xs text-amber-600/80 mt-1">Exams awaiting review</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Upcoming Exams */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upcoming Exams</CardTitle>
              <CardDescription>Scheduled exams in the near future.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Exam</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: 1, name: "Mid-Term Physics", grade: "Grade 11", date: "Oct 15, 2026", status: "Scheduled" },
                    { id: 2, name: "Internal English", grade: "Grade 9", date: "Oct 18, 2026", status: "Scheduled" },
                  ].map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-medium text-sm">{row.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{row.grade}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{row.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          {row.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Pending Approval */}
          <Card className="border-amber-200/60 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" />
                Pending Approval
              </CardTitle>
              <CardDescription>Exams requiring Super Admin review.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Exam</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Submitted By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: 1, name: "Final Biology", dept: "Science", by: "Dr. Smith", status: "Under Review" },
                    { id: 2, name: "Mid-Term Math", dept: "Mathematics", by: "Prof. Davis", status: "Under Review" },
                  ].map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-medium text-sm">{row.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{row.dept}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{row.by}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                          {row.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" className="h-7 text-xs bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-200">
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (screen.id === "exams") {
    return (
      <div className="space-y-4">
        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Exam</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Academic Year</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "Mid-Term Exams 2026", type: "Mid-Term", grade: "Grades 9-12", dept: "All", year: "2026-27", start: "Oct 15, 2026", end: "Oct 25, 2026", status: "Scheduled" },
                { id: 2, name: "Internal Assessments 1", type: "Internal", grade: "Grades 1-8", dept: "All", year: "2026-27", start: "Sep 10, 2026", end: "Sep 20, 2026", status: "Completed" },
                { id: 3, name: "Final Exams 2027", type: "Final", grade: "Grades 9-12", dept: "All", year: "2026-27", start: "Mar 01, 2027", end: "Mar 15, 2027", status: "Draft" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.type}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.dept}</TableCell>
                  <TableCell className="text-muted-foreground">{row.year}</TableCell>
                  <TableCell className="text-muted-foreground">{row.start}</TableCell>
                  <TableCell className="text-muted-foreground">{row.end}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Scheduled" ? "bg-blue-50 text-blue-700 border-blue-200" :
                        row.status === "Completed" ? "bg-slate-100 text-slate-700 border-slate-300" :
                        "bg-slate-50 text-slate-600 border-slate-200"
                      }
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View</DropdownMenuItem>
                        {row.status === "Draft" && (
                          <DropdownMenuItem>Review</DropdownMenuItem>
                        )}
                        {row.status === "Scheduled" && (
                          <>
                            <DropdownMenuItem>Review</DropdownMenuItem>
                            <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                            <DropdownMenuItem>Reschedule</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Cancel</DropdownMenuItem>
                          </>
                        )}
                        {row.status === "Completed" && (
                          <DropdownMenuItem className="text-red-600">Archive</DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    );
  }

  if (screen.id === "types") {
    return (
      <div className="space-y-4">
        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Exam Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Grades</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, type: "Mid-Term", desc: "Mid-semester examination covering half syllabus.", grades: "All", status: "Active" },
                { id: 2, type: "Final", desc: "End of year comprehensive examination.", grades: "All", status: "Active" },
                { id: 3, type: "Practical", desc: "Laboratory or field-based practical assessment.", grades: "High School", status: "Active" },
                { id: 4, type: "Internal", desc: "Continuous unit assessments and assignments.", grades: "All", status: "Active" },
                { id: 5, type: "Entrance", desc: "Admission testing for new enrollments.", grades: "Selected", status: "Active" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.type}</TableCell>
                  <TableCell className="text-muted-foreground">{row.desc}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grades}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View</DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-emerald-600">Activate</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Archive</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    );
  }

  if (screen.id === "operations") {
    return (
      <div className="space-y-4">
        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Exam</TableHead>
                <TableHead>Coordinator</TableHead>
                <TableHead>Venue</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Issues</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "Mid-Term Physics", coord: "Dr. Smith", venue: "Main Hall", students: "120", status: "In Progress", issues: "None" },
                { id: 2, name: "Mid-Term Math", coord: "Prof. Davis", venue: "Hall B", students: "145", status: "Completed", issues: "None" },
                { id: 3, name: "Internal English", coord: "Ms. Green", venue: "Room 101", students: "30", status: "Scheduled", issues: "Teacher Absent" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.coord}</TableCell>
                  <TableCell className="text-muted-foreground">{row.venue}</TableCell>
                  <TableCell className="text-muted-foreground">{row.students}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "In Progress" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        row.status === "Completed" ? "bg-slate-100 text-slate-700 border-slate-300" :
                        "bg-blue-50 text-blue-700 border-blue-200"
                      }
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {row.issues === "None" ? (
                      <span className="text-muted-foreground text-sm">None</span>
                    ) : (
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                        {row.issues}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View</DropdownMenuItem>
                        <DropdownMenuItem>Review</DropdownMenuItem>
                        {row.issues !== "None" && (
                          <DropdownMenuItem className="text-emerald-600">Resolve Issue</DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    );
  }

  return null;
}
