"use client";

import * as React from "react";
import {
  Award,
  RefreshCcw,
  AlertCircle,
  CheckCircle2,
  Share,
  Search,
  Filter,
  MoreVertical,
  Settings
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

export function ResultsReportCardsScreen({ screen }) {
  if (screen.id === "summary") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Results Processing</CardTitle>
              <RefreshCcw className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground mt-1">Exams currently processing</p>
            </CardContent>
          </Card>
          
          <Card className="border-amber-200 bg-amber-50/30">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-amber-800">Waiting for Review</CardTitle>
              <AlertCircle className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-700">3</div>
              <p className="text-xs text-amber-600/80 mt-1">Requires Super Admin approval</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Approved</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">Ready for publication</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Published</CardTitle>
              <Share className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">28</div>
              <p className="text-xs text-muted-foreground mt-1">Visible to students/parents</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Publication Pipeline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Publication Pipeline</CardTitle>
              <CardDescription>Track the workflow of result releases.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { stage: "Draft", count: 8, color: "bg-slate-200" },
                  { stage: "Reviewed", count: 3, color: "bg-amber-300" },
                  { stage: "Approved", count: 12, color: "bg-emerald-300" },
                  { stage: "Published", count: 28, color: "bg-purple-300" },
                ].map((item, index, arr) => (
                  <div key={item.stage} className="flex items-center gap-4">
                    <div className={`h-8 w-8 rounded-full ${item.color} flex items-center justify-center font-bold text-xs text-slate-800`}>
                      {item.count}
                    </div>
                    <div className="flex-1 font-medium">{item.stage}</div>
                    {index < arr.length - 1 && (
                      <div className="text-muted-foreground text-xs font-medium">↓</div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (screen.id === "results") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search results..." className="w-64 pl-8 bg-white dark:bg-slate-950" />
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
                <TableHead>Average</TableHead>
                <TableHead>Pass Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, exam: "Mid-Term", grade: "Grade 10", subject: "Mathematics", students: 120, avg: "78%", pass: "88%", status: "Waiting for Review" },
                { id: 2, exam: "Mid-Term", grade: "Grade 10", subject: "Physics", students: 120, avg: "82%", pass: "95%", status: "Approved" },
                { id: 3, exam: "Internal", grade: "Grade 9", subject: "English", students: 150, avg: "68%", pass: "75%", status: "Processing" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.exam}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.subject}</TableCell>
                  <TableCell className="text-muted-foreground">{row.students}</TableCell>
                  <TableCell className="text-muted-foreground">{row.avg}</TableCell>
                  <TableCell className="text-muted-foreground">{row.pass}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Approved" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        row.status === "Waiting for Review" ? "bg-amber-50 text-amber-700 border-amber-200" :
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
                        {row.status === "Waiting for Review" && (
                          <>
                            <DropdownMenuItem>Review</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                            <DropdownMenuItem className="text-amber-600">Request Correction</DropdownMenuItem>
                          </>
                        )}
                        {row.status === "Approved" && (
                          <DropdownMenuItem className="text-amber-600">Request Correction</DropdownMenuItem>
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

  if (screen.id === "report-cards") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search report cards..." className="w-64 pl-8 bg-white dark:bg-slate-950" />
            </div>
          </div>
          <Button variant="outline" className="gap-2 bg-white dark:bg-slate-950">
            <Settings className="h-4 w-4" />
            Configure Template
          </Button>
        </div>

        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Grade</TableHead>
                <TableHead>Academic Year</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Generated</TableHead>
                <TableHead>Pending</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, grade: "Grade 10 (Mid-Term)", year: "2026-27", students: 120, gen: 120, pend: 0, status: "Ready for Publication" },
                { id: 2, grade: "Grade 9 (Mid-Term)", year: "2026-27", students: 150, gen: 145, pend: 5, status: "Draft" },
                { id: 3, grade: "Grade 12 (Final)", year: "2025-26", students: 95, gen: 95, pend: 0, status: "Published" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.year}</TableCell>
                  <TableCell className="text-muted-foreground">{row.students}</TableCell>
                  <TableCell className="text-emerald-600 font-medium">{row.gen}</TableCell>
                  <TableCell className="text-amber-600 font-medium">{row.pend}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Ready for Publication" ? "bg-blue-50 text-blue-700 border-blue-200" :
                        row.status === "Published" ? "bg-purple-50 text-purple-700 border-purple-200" :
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
                        <DropdownMenuItem>Preview</DropdownMenuItem>
                        {row.status === "Draft" && (
                          <>
                            <DropdownMenuItem>Generate</DropdownMenuItem>
                            <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                          </>
                        )}
                        {row.status === "Ready for Publication" && (
                          <DropdownMenuItem className="text-purple-600">Publish</DropdownMenuItem>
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

  if (screen.id === "publish") {
    return (
      <div className="space-y-4">
        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Publication Target</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date Approved</TableHead>
                <TableHead>Publish Date</TableHead>
                <TableHead>Workflow Stage</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, target: "Grade 10 Mid-Term Results", type: "Result Sheet", appr: "Oct 28, 2026", pub: "Nov 01, 2026", stage: "Approved" },
                { id: 2, target: "Grade 10 Report Cards", type: "Report Card", appr: "Oct 29, 2026", pub: "Nov 01, 2026", stage: "Approved" },
                { id: 3, target: "Grade 12 Final Results", type: "Result Sheet", appr: "May 15, 2026", pub: "May 20, 2026", stage: "Published" },
                { id: 4, target: "Grade 9 Internal 1", type: "Result Sheet", appr: "-", pub: "-", stage: "Reviewed" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.target}</TableCell>
                  <TableCell className="text-muted-foreground">{row.type}</TableCell>
                  <TableCell className="text-muted-foreground">{row.appr}</TableCell>
                  <TableCell className="text-muted-foreground">{row.pub}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.stage === "Published" ? "bg-purple-50 text-purple-700 border-purple-200" :
                        row.stage === "Approved" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        "bg-amber-50 text-amber-700 border-amber-200"
                      }
                    >
                      {row.stage}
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
                        <DropdownMenuItem>Preview</DropdownMenuItem>
                        {row.stage === "Reviewed" && (
                          <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                        )}
                        {row.stage === "Approved" && (
                          <DropdownMenuItem className="text-purple-600">Publish</DropdownMenuItem>
                        )}
                        {row.stage === "Published" && (
                          <DropdownMenuItem className="text-red-600">Unpublish</DropdownMenuItem>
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
