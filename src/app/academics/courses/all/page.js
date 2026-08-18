"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  BookOpen,
  Filter,
  MoreHorizontal,
  Plus,
  Search,
} from "lucide-react";
import { useAccessControl } from "@/context/access-control-context";

// Mock Course Dataset
const allCoursesData = [
  {
    id: "CS101",
    code: "CS101",
    name: "Computer Science Fundamentals",
    category: "Engineering",
    faculty: "Dr. Alan Turing",
    students: 340,
    status: "Active",
    statusVariant: "default",
    lastUpdated: "12 Aug 2026",
  },
  {
    id: "MAT201",
    code: "MAT201",
    name: "Advanced Differential Mathematics",
    category: "Mathematics",
    faculty: "Prof. Katherine Johnson",
    students: 210,
    status: "Active",
    statusVariant: "default",
    lastUpdated: "10 Aug 2026",
  },
  {
    id: "PHY105",
    code: "PHY105",
    name: "Applied Physics & Thermodynamics",
    category: "Sciences",
    faculty: "Dr. Richard Feynman",
    students: 185,
    status: "Active",
    statusVariant: "default",
    lastUpdated: "08 Aug 2026",
  },
  {
    id: "DB302",
    code: "DB302",
    name: "Relational Database Management Systems",
    category: "Engineering",
    faculty: "Prof. Edgar Codd",
    students: 290,
    status: "Draft",
    statusVariant: "secondary",
    lastUpdated: "15 Aug 2026",
  },
  {
    id: "WEB401",
    code: "WEB401",
    name: "Full Stack Web Application Architecture",
    category: "Engineering",
    faculty: "Dr. Tim Berners-Lee",
    students: 412,
    status: "Active",
    statusVariant: "default",
    lastUpdated: "16 Aug 2026",
  },
  {
    id: "AI505",
    code: "AI505",
    name: "Neural Networks & Deep Learning",
    category: "Artificial Intelligence",
    faculty: "Prof. Geoffrey Hinton",
    students: 150,
    status: "Under Review",
    statusVariant: "outline",
    lastUpdated: "14 Aug 2026",
  },
  {
    id: "SEC202",
    code: "SEC202",
    name: "Cybersecurity & Network Protocols",
    category: "Security",
    faculty: "Dr. Whitfield Diffie",
    students: 95,
    status: "Archived",
    statusVariant: "destructive",
    lastUpdated: "01 Jul 2026",
  },
];

export default function AllCoursesPage() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("all");

  const filteredCourses = allCoursesData.filter((course) => {
    const matchesSearch =
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.faculty.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || course.category === categoryFilter;

    const matchesStatus =
      statusFilter === "all" || course.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const { hasPermission } = useAccessControl();
  const canCreate = hasPermission("academics", "courses", "create");
  const canEdit = hasPermission("academics", "courses", "edit");
  const canDelete = hasPermission("academics", "courses", "delete");
  const canView = hasPermission("academics", "courses", "view");

  return (
    <div className="space-y-6">
      {/* Header & Primary Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            All Courses
          </h1>
          <p className="text-sm text-muted-foreground">
            View, filter, and manage institution academic courses.
          </p>
        </div>

        {canCreate && (
          <Button className="gap-2">
            <Plus className="size-4" />
            Create New Course
          </Button>
        )}
      </div>

      {/* Filter Toolbar */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-xs">
            <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search course name, code, or faculty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="size-4 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">
                Filters:
              </span>
            </div>

            {/* Category Filter */}
            <div className="w-40">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Sciences">Sciences</SelectItem>
                  <SelectItem value="Artificial Intelligence">
                    AI & Data
                  </SelectItem>
                  <SelectItem value="Security">Security</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Status Filter */}
            <div className="w-36">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                  <SelectItem value="Archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {(searchTerm || categoryFilter !== "all" || statusFilter !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchTerm("");
                  setCategoryFilter("all");
                  setStatusFilter("all");
                }}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Reset Filters
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Course Data Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Course Code</TableHead>
              <TableHead>Course Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Faculty</TableHead>
              <TableHead className="text-right">Students</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCourses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                  No courses found matching criteria.
                </TableCell>
              </TableRow>
            ) : (
              filteredCourses.map((course) => (
                <TableRow key={course.id}>
                  {/* Course Code */}
                  <TableCell className="font-mono text-xs font-bold text-foreground">
                    {course.code}
                  </TableCell>

                  {/* Course Name */}
                  <TableCell>
                    <Link
                      href="/academics/courses/details"
                      className="font-medium text-foreground hover:underline"
                    >
                      {course.name}
                    </Link>
                  </TableCell>

                  {/* Category */}
                  <TableCell>
                    <span className="text-xs text-muted-foreground">
                      {course.category}
                    </span>
                  </TableCell>

                  {/* Faculty */}
                  <TableCell className="text-sm font-medium">
                    {course.faculty}
                  </TableCell>

                  {/* Students Count */}
                  <TableCell className="text-right text-sm tabular-nums">
                    {course.students.toLocaleString()}
                  </TableCell>

                  {/* Status Badge using semantic theme tokens */}
                  <TableCell>
                    <Badge variant={course.statusVariant}>
                      {course.status}
                    </Badge>
                  </TableCell>

                  {/* Last Updated */}
                  <TableCell className="text-xs text-muted-foreground">
                    {course.lastUpdated}
                  </TableCell>

                  {/* Actions DropdownMenu */}
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                          <MoreHorizontal className="size-4" />
                          <span className="sr-only">Actions menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {canView && (
                          <DropdownMenuItem asChild>
                            <Link href="/academics/courses/details">
                              View Course Details
                            </Link>
                          </DropdownMenuItem>
                        )}
                        {canEdit && (
                          <>
                            <DropdownMenuItem>
                              Edit Course Info
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              Manage Curriculum
                            </DropdownMenuItem>
                          </>
                        )}
                        {canDelete && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive focus:text-destructive">
                              Archive Course
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between border-t p-4">
          <p className="text-xs text-muted-foreground">
            Showing {filteredCourses.length} of {allCoursesData.length} courses
          </p>

          <Pagination className="w-auto mx-0">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </Card>
    </div>
  );
}
