"use client";

import * as React from "react";
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  Search,
  Filter
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AssessmentPlanningScreen({ screen }) {
  if (screen.id === "summary") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Plans</CardTitle>
              <FileText className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">14</div>
              <p className="text-xs text-muted-foreground mt-1">Across 8 departments</p>
            </CardContent>
          </Card>
          
          <Card className="border-amber-200 bg-amber-50/30">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-amber-800">Under Review</CardTitle>
              <AlertCircle className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-700">3</div>
              <p className="text-xs text-amber-600/80 mt-1">Requires attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Assessments</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground mt-1">Next assessment in 5 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">26</div>
              <p className="text-xs text-muted-foreground mt-1">This academic year</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Needs Review */}
          <Card className="border-amber-200/60 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" />
                Needs Review
              </CardTitle>
              <CardDescription>Plans requiring Super Admin attention.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Plan</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: 1, name: "Grade 8 Mathematics", grade: "Grade 8", status: "Under Review" },
                    { id: 2, name: "High School Science", grade: "Grades 9-10", status: "Under Review" },
                  ].map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-medium text-sm">{row.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{row.grade}</TableCell>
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

          {/* Recent Plans */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Plans</CardTitle>
              <CardDescription>Latest updates across the institution.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Plan</TableHead>
                    <TableHead>Updated</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: 1, name: "Primary English", updated: "2 hours ago", status: "Active" },
                    { id: 2, name: "Grade 10 Assessment Plan", updated: "2 days ago", status: "Draft" },
                  ].map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-medium text-sm">{row.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{row.updated}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={row.status === "Active" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-600 border-slate-200"}>
                          {row.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="h-7 text-xs">
                          View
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

  if (screen.id === "plans") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search plans..."
                className="w-64 pl-8 bg-white dark:bg-slate-950"
              />
            </div>
            <Button variant="outline" size="icon" className="bg-white dark:bg-slate-950">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Plan Name</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Academic Year</TableHead>
                <TableHead>Assessment Types</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "Grade 10 Assessment Plan", grade: "Grade 10", dept: "Science & Math", year: "2026-27", types: "4 Assessment Types", ver: "v3", updated: "2 days ago", status: "Active" },
                { id: 2, name: "Primary Evaluation Matrix", grade: "Grades 1-5", dept: "Primary", year: "2026-27", types: "2 Assessment Types", ver: "v1", updated: "1 week ago", status: "Under Review" },
                { id: 3, name: "High School Languages", grade: "Grades 9-12", dept: "Languages", year: "2026-27", types: "3 Assessment Types", ver: "v2", updated: "3 weeks ago", status: "Draft" },
                { id: 4, name: "2025 Middle School Assessment", grade: "Grades 6-8", dept: "All", year: "2025-26", types: "4 Assessment Types", ver: "v4", updated: "1 year ago", status: "Archived" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.dept}</TableCell>
                  <TableCell className="text-muted-foreground">{row.year}</TableCell>
                  <TableCell className="text-muted-foreground">{row.types}</TableCell>
                  <TableCell className="text-muted-foreground">{row.ver}</TableCell>
                  <TableCell className="text-muted-foreground">{row.updated}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Active" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        row.status === "Under Review" ? "bg-amber-50 text-amber-700 border-amber-200" :
                        row.status === "Draft" ? "bg-slate-50 text-slate-600 border-slate-200" :
                        "bg-red-50 text-red-700 border-red-200"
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
                        {row.status === "Under Review" && (
                          <>
                            <DropdownMenuItem>Review</DropdownMenuItem>
                            <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                            <DropdownMenuItem className="text-amber-600">Request Changes</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Reject</DropdownMenuItem>
                          </>
                        )}
                        {row.status === "Active" && (
                          <>
                            <DropdownMenuItem>Create New Version</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">Archive</DropdownMenuItem>
                          </>
                        )}
                        {row.status === "Archived" && (
                          <DropdownMenuItem>Restore</DropdownMenuItem>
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

  if (screen.id === "rules") {
    return (
      <div className="space-y-4">
        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Rule Name</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Assessment Type</TableHead>
                <TableHead>Weight</TableHead>
                <TableHead>Academic Year</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "Internal Assessment Policy", grade: "High School", type: "Internal", weight: "20%", year: "2026-27", status: "Active" },
                { id: 2, name: "Mid-Term Examination Weighting", grade: "High School", type: "Mid-Term", weight: "30%", year: "2026-27", status: "Active" },
                { id: 3, name: "Final Examination Weighting", grade: "High School", type: "Final", weight: "50%", year: "2026-27", status: "Active" },
                { id: 4, name: "Primary Continuous Evaluation", grade: "Primary", type: "Continuous", weight: "100%", year: "2026-27", status: "Draft" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.type}</TableCell>
                  <TableCell className="font-medium">{row.weight}</TableCell>
                  <TableCell className="text-muted-foreground">{row.year}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Active" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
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
                          <>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Review</DropdownMenuItem>
                            <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                          </>
                        )}
                        {row.status === "Active" && (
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

  if (screen.id === "schedule") {
    return (
      <div className="space-y-4">
        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Assessment</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "Mid-Term Math", grade: "Grade 10", subject: "Mathematics", date: "Oct 15, 2026", time: "09:00 AM", type: "Mid-Term", status: "Scheduled" },
                { id: 2, name: "Science Practical", grade: "Grade 10", subject: "Science", date: "Oct 18, 2026", time: "11:00 AM", type: "Practical", status: "Scheduled" },
                { id: 3, name: "Internal Unit 1", grade: "Grade 8", subject: "English", date: "Sep 20, 2026", time: "10:00 AM", type: "Internal", status: "Completed" },
                { id: 4, name: "Final History", grade: "Grade 12", subject: "History", date: "Mar 10, 2027", time: "TBD", type: "Final", status: "Draft" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.subject}</TableCell>
                  <TableCell className="text-muted-foreground">{row.date}</TableCell>
                  <TableCell className="text-muted-foreground">{row.time}</TableCell>
                  <TableCell className="text-muted-foreground">{row.type}</TableCell>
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
                          <>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Review</DropdownMenuItem>
                          </>
                        )}
                        {row.status === "Scheduled" && (
                          <>
                            <DropdownMenuItem>Reschedule</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Cancel</DropdownMenuItem>
                          </>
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
