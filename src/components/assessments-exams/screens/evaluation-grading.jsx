"use client";

import * as React from "react";
import {
  GraduationCap,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCcw,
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function EvaluationGradingScreen({ screen }) {
  if (screen.id === "summary") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending Evaluation</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">Exams being graded</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-700">45</div>
              <p className="text-xs text-emerald-600/80 mt-1">Fully evaluated this term</p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50/30">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-amber-800">Waiting for Review</CardTitle>
              <AlertCircle className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-700">8</div>
              <p className="text-xs text-amber-600/80 mt-1">Requires Super Admin review</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Revaluation Requests</CardTitle>
              <RefreshCcw className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">14</div>
              <p className="text-xs text-muted-foreground mt-1">Pending approval</p>
            </CardContent>
          </Card>
        </div>

        {/* Evaluation Progress Monitoring */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Evaluation Progress</CardTitle>
            <CardDescription>Monitor grading completion rates.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { exam: "Grade 10 Mathematics", total: 120, completed: 110, percent: 92 },
              { exam: "Grade 10 Physics", total: 120, completed: 40, percent: 33 },
              { exam: "Grade 11 Chemistry", total: 85, completed: 85, percent: 100 },
            ].map((item) => (
              <div key={item.exam} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{item.exam}</span>
                  <span className="text-muted-foreground">{item.completed}/{item.total} Graded</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${item.percent === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`} 
                      style={{ width: `${item.percent}%` }} 
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-8">{item.percent}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "grades") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search grades..." className="w-64 pl-8 bg-white dark:bg-slate-950" />
            </div>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Grade</TableHead>
                <TableHead>Minimum Marks</TableHead>
                <TableHead>Maximum Marks</TableHead>
                <TableHead>Grade Point</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "A+", min: "90", max: "100", point: "10.0", status: "Active" },
                { id: 2, name: "A", min: "80", max: "89.9", point: "9.0", status: "Active" },
                { id: 3, name: "B+", min: "70", max: "79.9", point: "8.0", status: "Active" },
                { id: 4, name: "B", min: "60", max: "69.9", point: "7.0", status: "Active" },
                { id: 5, name: "C", min: "50", max: "59.9", point: "6.0", status: "Active" },
                { id: 6, name: "F", min: "0", max: "49.9", point: "0.0", status: "Active" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium text-emerald-600">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.min}</TableCell>
                  <TableCell className="text-muted-foreground">{row.max}</TableCell>
                  <TableCell className="font-medium">{row.point}</TableCell>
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
                        <DropdownMenuSeparator />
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

  if (screen.id === "evaluation") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search evaluation progress..." className="w-64 pl-8 bg-white dark:bg-slate-950" />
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
                <TableHead>Exam</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Completed</TableHead>
                <TableHead>Pending</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "Final Mathematics", grade: "Grade 10", subject: "Math", total: 120, comp: 110, pend: 10, prog: "92%", status: "In Progress" },
                { id: 2, name: "Final Science", grade: "Grade 10", subject: "Science", total: 120, comp: 120, pend: 0, prog: "100%", status: "Completed" },
                { id: 3, name: "Internal English", grade: "Grade 9", subject: "English", total: 150, comp: 45, pend: 105, prog: "30%", status: "In Progress" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.subject}</TableCell>
                  <TableCell className="text-muted-foreground">{row.total}</TableCell>
                  <TableCell className="text-muted-foreground">{row.comp}</TableCell>
                  <TableCell className="text-muted-foreground">{row.pend}</TableCell>
                  <TableCell className="font-medium text-blue-600">{row.prog}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Completed" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        "bg-blue-50 text-blue-700 border-blue-200"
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
                        <DropdownMenuItem>Review</DropdownMenuItem>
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

  if (screen.id === "review") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search reviews..." className="w-64 pl-8 bg-white dark:bg-slate-950" />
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
                <TableHead>Subject</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Evaluator</TableHead>
                <TableHead>Average</TableHead>
                <TableHead>Pass Rate</TableHead>
                <TableHead>Difference</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, subject: "Physics", grade: "Grade 11", eval: "Dr. Smith", avg: "82%", pass: "95%", diff: "+5%", status: "Needs Review" },
                { id: 2, subject: "Chemistry", grade: "Grade 11", eval: "Prof. Davis", avg: "65%", pass: "72%", diff: "-15%", status: "Flagged" },
                { id: 3, subject: "Math", grade: "Grade 10", eval: "Ms. Green", avg: "78%", pass: "88%", diff: "+2%", status: "Approved" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.subject}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.eval}</TableCell>
                  <TableCell className="text-muted-foreground">{row.avg}</TableCell>
                  <TableCell className="text-muted-foreground">{row.pass}</TableCell>
                  <TableCell className={row.diff.startsWith('+') ? "text-emerald-600 font-medium" : "text-red-600 font-medium"}>
                    {row.diff}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Approved" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        row.status === "Flagged" ? "bg-red-50 text-red-700 border-red-200" :
                        "bg-amber-50 text-amber-700 border-amber-200"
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
                        <DropdownMenuItem>Review</DropdownMenuItem>
                        {(row.status === "Needs Review" || row.status === "Flagged") && (
                          <>
                            <DropdownMenuItem className="text-amber-600">Request Review</DropdownMenuItem>
                            <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                          </>
                        )}
                        {row.status !== "Flagged" && (
                          <DropdownMenuItem className="text-red-600">Flag</DropdownMenuItem>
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

  if (screen.id === "revaluation") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search requests..." className="w-64 pl-8 bg-white dark:bg-slate-950" />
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
                <TableHead>Request ID</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Exam</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: "REV-1042", student: "Alex Johnson", exam: "Mid-Term", subject: "Physics", date: "Oct 28, 2026", reason: "Calculation error in Q4", status: "Pending" },
                { id: "REV-1043", student: "Sarah Williams", exam: "Mid-Term", subject: "Math", date: "Oct 28, 2026", reason: "Unmarked section B", status: "Pending" },
                { id: "REV-1040", student: "Michael Brown", exam: "Mid-Term", subject: "History", date: "Oct 26, 2026", reason: "Formatting penalty dispute", status: "Approved" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs font-medium">{row.id}</TableCell>
                  <TableCell className="font-medium">{row.student}</TableCell>
                  <TableCell className="text-muted-foreground">{row.exam}</TableCell>
                  <TableCell className="text-muted-foreground">{row.subject}</TableCell>
                  <TableCell className="text-muted-foreground">{row.date}</TableCell>
                  <TableCell className="text-muted-foreground">
                    <div className="truncate max-w-[200px]" title={row.reason}>{row.reason}</div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Approved" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        "bg-amber-50 text-amber-700 border-amber-200"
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
                        <DropdownMenuItem>Review</DropdownMenuItem>
                        {row.status === "Pending" && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Reject</DropdownMenuItem>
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
