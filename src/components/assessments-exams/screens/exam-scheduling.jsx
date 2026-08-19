"use client";

import * as React from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  AlertTriangle,
  MoreVertical,
  CheckCircle2,
  CalendarDays,
  List,
  ChevronLeft,
  ChevronRight,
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ExamSchedulingScreen({ screen }) {
  if (screen.id === "calendar") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between bg-white dark:bg-slate-950 p-4 rounded-lg border shadow-sm">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">October 2026</h2>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" className="h-8 w-8">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" className="h-8 px-3">
                Today
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-md">
            <Button variant="ghost" size="sm" className="h-7 bg-white dark:bg-slate-700 shadow-sm">Month</Button>
            <Button variant="ghost" size="sm" className="h-7 text-muted-foreground">Week</Button>
            <Button variant="ghost" size="sm" className="h-7 text-muted-foreground">List</Button>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <div className="grid grid-cols-7 border-b bg-slate-50 dark:bg-slate-900/50">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div key={day} className="py-2 text-center text-sm font-medium text-muted-foreground border-r last:border-r-0">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 grid-rows-5 h-[500px]">
            {Array.from({ length: 35 }).map((_, i) => {
              const dayNum = i - 2; // Offset for mock calendar start
              const isCurrentMonth = dayNum > 0 && dayNum <= 31;
              const hasEvents = isCurrentMonth && [15, 18, 25, 28].includes(dayNum);
              
              return (
                <div key={i} className={`p-2 border-r border-b ${isCurrentMonth ? 'bg-white dark:bg-slate-950' : 'bg-slate-50 dark:bg-slate-900'} relative min-h-[100px]`}>
                  <span className={`text-sm ${isCurrentMonth ? 'font-medium' : 'text-muted-foreground/50'}`}>
                    {isCurrentMonth ? dayNum : (dayNum <= 0 ? 30 + dayNum : dayNum - 31)}
                  </span>
                  
                  {hasEvents && (
                    <div className="mt-2 space-y-1">
                      {dayNum === 15 && (
                        <div className="text-[10px] bg-blue-100 text-blue-800 p-1 rounded border border-blue-200 truncate cursor-pointer hover:bg-blue-200">
                          9:00 AM Mid-Term Math
                        </div>
                      )}
                      {dayNum === 18 && (
                        <div className="text-[10px] bg-emerald-100 text-emerald-800 p-1 rounded border border-emerald-200 truncate cursor-pointer hover:bg-emerald-200">
                          11:00 AM Science Practical
                        </div>
                      )}
                      {dayNum === 25 && (
                        <div className="text-[10px] bg-purple-100 text-purple-800 p-1 rounded border border-purple-200 truncate cursor-pointer hover:bg-purple-200">
                          Result Date
                        </div>
                      )}
                      {dayNum === 28 && (
                        <div className="text-[10px] bg-amber-100 text-amber-800 p-1 rounded border border-amber-200 truncate cursor-pointer hover:bg-amber-200">
                          Revaluation Deadline
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    );
  }

  if (screen.id === "schedule") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search schedule..."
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
                <TableHead>Exam</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Start Time</TableHead>
                <TableHead>End Time</TableHead>
                <TableHead>Venue</TableHead>
                <TableHead>Coordinator</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: 1, name: "Mid-Term", grade: "Grade 10", subject: "Mathematics", date: "Oct 15, 2026", start: "09:00 AM", end: "11:00 AM", venue: "Hall A", coord: "Dr. Smith", status: "Published" },
                { id: 2, name: "Mid-Term", grade: "Grade 10", subject: "Science", date: "Oct 16, 2026", start: "09:00 AM", end: "11:00 AM", venue: "Hall B", coord: "Dr. Davis", status: "Draft" },
                { id: 3, name: "Practical", grade: "Grade 11", subject: "Physics", date: "Oct 18, 2026", start: "11:00 AM", end: "01:00 PM", venue: "Physics Lab", coord: "Mr. Jones", status: "Published" },
              ].map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.grade}</TableCell>
                  <TableCell className="font-medium">{row.subject}</TableCell>
                  <TableCell className="text-muted-foreground">{row.date}</TableCell>
                  <TableCell className="text-muted-foreground">{row.start}</TableCell>
                  <TableCell className="text-muted-foreground">{row.end}</TableCell>
                  <TableCell className="text-muted-foreground">{row.venue}</TableCell>
                  <TableCell className="text-muted-foreground">{row.coord}</TableCell>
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
                        {row.status === "Draft" ? (
                          <>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem className="text-emerald-600">Publish</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Cancel</DropdownMenuItem>
                          </>
                        ) : (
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

  if (screen.id === "conflicts") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-red-200 bg-red-50/50 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-800 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Active Conflicts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-700">2</div>
              <p className="text-xs text-red-600/80 mt-1">Requires immediate resolution</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="border-red-200 shadow-sm overflow-hidden">
            <div className="bg-red-50 border-b border-red-100 p-4">
              <h3 className="font-semibold text-red-800 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Time / Student Conflict
              </h3>
              <p className="text-sm text-red-600 mt-1">
                45 Grade 10 students are scheduled for two overlapping exams.
              </p>
            </div>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Exam</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Venue</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Grade 10 Mathematics</TableCell>
                    <TableCell>Oct 15, 2026</TableCell>
                    <TableCell className="text-red-600 font-medium bg-red-50/50">09:00 AM - 11:00 AM</TableCell>
                    <TableCell>Hall A</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Grade 10 Physics</TableCell>
                    <TableCell>Oct 15, 2026</TableCell>
                    <TableCell className="text-red-600 font-medium bg-red-50/50">09:00 AM - 11:00 AM</TableCell>
                    <TableCell>Hall B</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
            <div className="bg-slate-50 p-4 flex justify-end gap-2 border-t">
              <Button variant="outline" size="sm">View Impact</Button>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">Resolve & Reschedule</Button>
            </div>
          </Card>

          <Card className="border-amber-200 shadow-sm overflow-hidden">
            <div className="bg-amber-50 border-b border-amber-100 p-4">
              <h3 className="font-semibold text-amber-800 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Teacher / Invigilator Conflict
              </h3>
              <p className="text-sm text-amber-600 mt-1">
                Dr. Smith is assigned to invigilate two venues simultaneously.
              </p>
            </div>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Exam</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Assigned Invigilator</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Grade 9 English</TableCell>
                    <TableCell>Oct 18, 2026</TableCell>
                    <TableCell>10:00 AM - 12:00 PM</TableCell>
                    <TableCell className="text-amber-600 font-medium bg-amber-50/50">Dr. Smith</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Grade 11 Chemistry</TableCell>
                    <TableCell>Oct 18, 2026</TableCell>
                    <TableCell>10:00 AM - 01:00 PM</TableCell>
                    <TableCell className="text-amber-600 font-medium bg-amber-50/50">Dr. Smith</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
            <div className="bg-slate-50 p-4 flex justify-end gap-2 border-t">
              <Button variant="outline" size="sm">View Schedule</Button>
              <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white">Reassign Invigilator</Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return null;
}
