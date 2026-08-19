"use client";

import * as React from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  PieChart,
  Search,
  Filter,
  MoreVertical,
  Download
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AssessmentAnalyticsScreen({ screen }) {
  if (screen.id === "summary") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <BarChart3 className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">76.4%</div>
              <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> +2.1% from last term
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pass Rate</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92.8%</div>
              <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> +1.5% from last term
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Failure Rate</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7.2%</div>
              <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                <TrendingDown className="h-3 w-3" /> -1.5% from last term
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <PieChart className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">98.5%</div>
              <p className="text-xs text-muted-foreground mt-1">Exams taken vs scheduled</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Performance Trend Chart Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performance Trend</CardTitle>
              <CardDescription>Average institutional scores over the academic year.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] w-full flex items-end justify-between px-2 pb-2 mt-4 border-b border-l">
                {/* Mock Bar Chart */}
                {[65, 68, 72, 70, 75, 78, 76].map((val, i) => (
                  <div key={i} className="w-[10%] bg-blue-500 rounded-t-sm transition-all hover:bg-blue-600 group relative" style={{ height: `${val}%` }}>
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded">
                      {val}%
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-muted-foreground px-2">
                <span>Sep</span>
                <span>Oct</span>
                <span>Nov</span>
                <span>Dec</span>
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
              </div>
            </CardContent>
          </Card>

          {/* Pass/Fail Trend Chart Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Pass/Fail Distribution</CardTitle>
              <CardDescription>Percentage of students passing vs failing across terms.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] w-full flex flex-col justify-end gap-6 mt-4">
                {/* Mock Horizontal Stacked Bar Chart */}
                {[
                  { term: "Term 1", pass: 88, fail: 12 },
                  { term: "Term 2", pass: 91, fail: 9 },
                  { term: "Term 3", pass: 94, fail: 6 },
                ].map((item) => (
                  <div key={item.term} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span>{item.term}</span>
                    </div>
                    <div className="h-6 w-full flex rounded-full overflow-hidden">
                      <div className="bg-emerald-500 flex items-center px-2 text-[10px] text-white font-medium" style={{ width: `${item.pass}%` }}>
                        {item.pass}% Pass
                      </div>
                      <div className="bg-red-400 flex items-center justify-end px-2 text-[10px] text-white font-medium" style={{ width: `${item.fail}%` }}>
                        {item.fail}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (screen.id === "grades") {
    return (
      <div className="space-y-4">
        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Grade Level</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Subjects</TableHead>
                <TableHead>Average Score</TableHead>
                <TableHead>Pass Rate</TableHead>
                <TableHead>Failure Rate</TableHead>
                <TableHead className="text-right">Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { grade: "Grade 9", students: 150, subjects: 8, avg: "74.5%", pass: "88%", fail: "12%", trend: "up" },
                { grade: "Grade 10", students: 120, subjects: 8, avg: "78.2%", pass: "94%", fail: "6%", trend: "up" },
                { grade: "Grade 11", students: 105, subjects: 5, avg: "72.1%", pass: "85%", fail: "15%", trend: "down" },
                { grade: "Grade 12", students: 95, subjects: 5, avg: "79.8%", pass: "96%", fail: "4%", trend: "up" },
              ].map((row, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{row.grade}</TableCell>
                  <TableCell className="text-muted-foreground">{row.students}</TableCell>
                  <TableCell className="text-muted-foreground">{row.subjects}</TableCell>
                  <TableCell className="font-medium">{row.avg}</TableCell>
                  <TableCell className="text-emerald-600 font-medium">{row.pass}</TableCell>
                  <TableCell className="text-red-600 font-medium">{row.fail}</TableCell>
                  <TableCell className="text-right">
                    {row.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-emerald-500 inline-block" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500 inline-block" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    );
  }

  if (screen.id === "subjects") {
    return (
      <div className="space-y-4">
        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Subject</TableHead>
                <TableHead>Average Score</TableHead>
                <TableHead>Pass Rate</TableHead>
                <TableHead>Highest Score</TableHead>
                <TableHead>Lowest Score</TableHead>
                <TableHead className="text-right">Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { subject: "Mathematics", avg: "72.4%", pass: "85%", high: "100%", low: "34%", trend: "up" },
                { subject: "Science", avg: "76.8%", pass: "91%", high: "98%", low: "45%", trend: "up" },
                { subject: "English Literature", avg: "81.2%", pass: "96%", high: "97%", low: "52%", trend: "down" },
                { subject: "Computer Science", avg: "85.5%", pass: "98%", high: "100%", low: "60%", trend: "up" },
              ].map((row, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{row.subject}</TableCell>
                  <TableCell className="font-medium">{row.avg}</TableCell>
                  <TableCell className="text-emerald-600 font-medium">{row.pass}</TableCell>
                  <TableCell className="text-muted-foreground">{row.high}</TableCell>
                  <TableCell className="text-muted-foreground">{row.low}</TableCell>
                  <TableCell className="text-right">
                    {row.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-emerald-500 inline-block" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500 inline-block" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    );
  }

  if (screen.id === "departments") {
    return (
      <div className="space-y-4">
        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-50">
                <TableHead>Department</TableHead>
                <TableHead>Total Students</TableHead>
                <TableHead>Average Score</TableHead>
                <TableHead>Pass Rate</TableHead>
                <TableHead className="text-right">Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { dept: "Sciences", students: 450, avg: "74.6%", pass: "88%", trend: "up" },
                { dept: "Humanities", students: 450, avg: "79.2%", pass: "94%", trend: "up" },
                { dept: "Languages", students: 470, avg: "82.1%", pass: "97%", trend: "up" },
                { dept: "Physical Education", students: 470, avg: "91.5%", pass: "99%", trend: "up" },
              ].map((row, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{row.dept}</TableCell>
                  <TableCell className="text-muted-foreground">{row.students}</TableCell>
                  <TableCell className="font-medium">{row.avg}</TableCell>
                  <TableCell className="text-emerald-600 font-medium">{row.pass}</TableCell>
                  <TableCell className="text-right">
                    <TrendingUp className="h-4 w-4 text-emerald-500 inline-block" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    );
  }

  if (screen.id === "reports") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search reports..." className="w-64 pl-8 bg-white dark:bg-slate-950" />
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
                <TableHead>Report Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Last Generated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "Assessment Report", desc: "Detailed breakdown of assessment plans and status.", last: "2 days ago" },
                { id: 2, name: "Exam Schedule Report", desc: "Full institutional calendar of scheduled exams.", last: "1 week ago" },
                { id: 3, name: "Grade Distribution Report", desc: "Bell curve analysis of all final grades.", last: "1 month ago" },
                { id: 4, name: "Subject Performance Report", desc: "Comparative analysis of subject averages.", last: "2 days ago" },
                { id: 5, name: "Institutional Performance Report", desc: "High-level summary of academic health.", last: "Yesterday" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium text-blue-600 cursor-pointer hover:underline">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.desc}</TableCell>
                  <TableCell className="text-muted-foreground">{row.last}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View</DropdownMenuItem>
                        <DropdownMenuItem>Generate</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2">
                          <Download className="h-4 w-4" /> Export PDF
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <Download className="h-4 w-4" /> Export CSV
                        </DropdownMenuItem>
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
