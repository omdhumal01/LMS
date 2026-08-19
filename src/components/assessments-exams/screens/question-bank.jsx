"use client";

import * as React from "react";
import {
  Database,
  CheckCircle2,
  AlertCircle,
  FileText,
  Search,
  Filter,
  MoreVertical,
  Plus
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

export function QuestionBankScreen({ screen }) {
  if (screen.id === "summary") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Questions</CardTitle>
              <Database className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12,450</div>
              <p className="text-xs text-muted-foreground mt-1">Across all subjects</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Approved Questions</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-700">11,200</div>
              <p className="text-xs text-emerald-600/80 mt-1">Ready for exam use</p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50/30">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-amber-800">Questions to Review</CardTitle>
              <AlertCircle className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-700">145</div>
              <p className="text-xs text-amber-600/80 mt-1">Awaiting moderation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Question Papers</CardTitle>
              <FileText className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">84</div>
              <p className="text-xs text-muted-foreground mt-1">Generated this year</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg">Questions by Grade</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { grade: "High School (9-12)", count: 5400, percent: 80 },
                { grade: "Middle School (6-8)", count: 4200, percent: 65 },
                { grade: "Primary (1-5)", count: 2850, percent: 40 },
              ].map((item) => (
                <div key={item.grade} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{item.grade}</span>
                    <span className="text-muted-foreground">{item.count}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Questions by Difficulty</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { difficulty: "Easy", count: 4500, percent: 36, color: "bg-emerald-500" },
                { difficulty: "Medium", count: 5800, percent: 46, color: "bg-amber-500" },
                { difficulty: "Hard", count: 2150, percent: 18, color: "bg-red-500" },
              ].map((item) => (
                <div key={item.difficulty} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{item.difficulty}</span>
                    <span className="text-muted-foreground">{item.count} ({item.percent}%)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (screen.id === "questions") {
    return (
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search question bank..."
                className="w-full sm:w-80 pl-8 bg-white dark:bg-slate-950"
              />
            </div>
            <Button variant="outline" size="icon" className="bg-white dark:bg-slate-950 shrink-0">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="bg-white dark:bg-slate-950">Bulk Import</Button>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead className="w-[30%]">Question</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Topic</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Marks</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: "Q-8932", text: "Explain the process of photosynthesis...", subject: "Biology", topic: "Plant Physiology", diff: "Medium", marks: "5", status: "Approved" },
                { id: "Q-8933", text: "Solve the quadratic equation x² - 5x + 6 = 0", subject: "Mathematics", topic: "Algebra", diff: "Easy", marks: "2", status: "Under Review" },
                { id: "Q-8934", text: "Analyze the themes of isolation in Frankenstein.", subject: "English Lit", topic: "Romanticism", diff: "Hard", marks: "10", status: "Draft" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{row.id}</TableCell>
                  <TableCell className="font-medium">
                    <div className="truncate max-w-[250px]" title={row.text}>
                      {row.text}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{row.subject}</TableCell>
                  <TableCell className="text-muted-foreground">{row.topic}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={
                      row.diff === 'Hard' ? 'text-red-700 bg-red-100' : 
                      row.diff === 'Medium' ? 'text-amber-700 bg-amber-100' : 
                      'text-emerald-700 bg-emerald-100'
                    }>
                      {row.diff}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{row.marks}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Approved" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        row.status === "Under Review" ? "bg-amber-50 text-amber-700 border-amber-200" :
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
                        {row.status === "Under Review" && (
                          <>
                            <DropdownMenuItem>Review</DropdownMenuItem>
                            <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                          </>
                        )}
                        {row.status === "Draft" && (
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                        )}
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

  if (screen.id === "papers") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search papers..." className="w-64 pl-8 bg-white dark:bg-slate-950" />
            </div>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Paper Code</TableHead>
                <TableHead>Exam</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Total Marks</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: "P-101", exam: "Mid-Term", subject: "Physics", grade: "Grade 11", marks: "100", dur: "3 Hrs", ver: "v2", status: "Approved" },
                { id: "P-102", exam: "Final", subject: "Math", grade: "Grade 10", marks: "100", dur: "3 Hrs", ver: "v1", status: "Under Review" },
                { id: "P-103", exam: "Internal", subject: "English", grade: "Grade 9", marks: "50", dur: "1.5 Hrs", ver: "v1", status: "Draft" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs font-medium">{row.id}</TableCell>
                  <TableCell className="text-muted-foreground">{row.exam}</TableCell>
                  <TableCell className="font-medium">{row.subject}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.marks}</TableCell>
                  <TableCell className="text-muted-foreground">{row.dur}</TableCell>
                  <TableCell className="text-muted-foreground">{row.ver}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Approved" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        row.status === "Under Review" ? "bg-amber-50 text-amber-700 border-amber-200" :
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
                        {row.status === "Under Review" && (
                          <>
                            <DropdownMenuItem>Review</DropdownMenuItem>
                            <DropdownMenuItem className="text-emerald-600">Approve</DropdownMenuItem>
                            <DropdownMenuItem className="text-amber-600">Request Changes</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Reject</DropdownMenuItem>
                          </>
                        )}
                        {row.status === "Approved" && (
                          <>
                            <DropdownMenuItem>Create Version</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">Archive</DropdownMenuItem>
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

  if (screen.id === "templates") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search templates..." className="w-64 pl-8 bg-white dark:bg-slate-950" />
            </div>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Template
          </Button>
        </div>

        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Template</TableHead>
                <TableHead>Exam Type</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Total Marks</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "Standard Final Exam Pattern", type: "Final", grade: "High School", marks: "100", ver: "v3", status: "Published" },
                { id: 2, name: "MCQ Only Template", type: "Internal", grade: "All", marks: "50", ver: "v1", status: "Published" },
                { id: 3, name: "Science Practical Layout", type: "Practical", grade: "Grades 9-12", marks: "30", ver: "v2", status: "Draft" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.type}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.marks}</TableCell>
                  <TableCell className="text-muted-foreground">{row.ver}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        row.status === "Published" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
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
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        {row.status === "Draft" && (
                          <DropdownMenuItem className="text-emerald-600">Publish</DropdownMenuItem>
                        )}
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

  return null;
}
