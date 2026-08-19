"use client";

import * as React from "react";
import {
  BookOpen, Target, Clock, AlertCircle, FileText, Filter, Check, Edit, 
  Archive, Download, UploadCloud, Copy, Layers, ChevronDown, CheckCircle2
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

export function CurriculumPlanningScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <AcademicsKPICard title="Active Curricula" value="14" description="Across 8 departments" icon={BookOpen} trend="+2 this term" trendUp={true} />
          <AcademicsKPICard title="Under Review" value="3" description="Require administrative review" icon={AlertCircle} trend="Action needed" trendUp={false} />
          <AcademicsKPICard title="Competency Alignment" value="94.2%" description="Overall curriculum alignment" icon={Target} trend="Target: >90%" trendUp={true} />
          <AcademicsKPICard title="Changes Requested" value="5" description="Awaiting team updates" icon={FileText} trend="In progress" trendUp={false} />
          <AcademicsKPICard title="Review Cycles Due" value="3" description="Next review in 12 days" icon={Clock} />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AcademicsDataTable 
            title="Review Required"
            description="Curricula currently requiring Super Admin attention."
            searchPlaceholder="Search reviews..."
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            columns={[
              { key: "curr", label: "Curriculum" },
              { key: "grade", label: "Grade" },
              { key: "date", label: "Submitted Date" },
              { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
              { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm" className="h-6 text-[10px]">Review</Button> }
            ]}
            data={[
              { curr: "CUR-HUM-202", grade: "Grade 11", date: "Yesterday", status: "Under Review" },
              { curr: "CUR-STEM-101", grade: "Grade 10", date: "2 days ago", status: "Under Review" },
            ]}
          />
          <AcademicsDataTable 
            title="Recent Curriculum Activity"
            description="Latest submissions and review outcomes."
            searchPlaceholder="Search activity..."
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            columns={[
              { key: "curr", label: "Curriculum" },
              { key: "activity", label: "Activity" },
              { key: "by", label: "Performed By" },
              { key: "date", label: "Date" },
            ]}
            data={[
              { curr: "CUR-HUM-202", activity: "Submitted for Review", by: "Dr. Adams", date: "Yesterday" },
              { curr: "CUR-STEM-101", activity: "New Version Submitted", by: "Prof. Lin", date: "2 days ago" },
              { curr: "CUR-CS-301", activity: "Review Completed", by: "Super Admin", date: "Last week" },
            ]}
          />
        </div>
      </div>
    );
  }

  if (screen.id === "curriculum-frameworks") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          searchPlaceholder="Search frameworks..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "year", placeholder: "Academic Year", options: [{value: "2026-2027", label: "2026-2027"}, {value: "2025-2026", label: "2025-2026"}] },
            { key: "grade", placeholder: "Grade", options: [{value: "g10", label: "Grade 10"}, {value: "g11", label: "Grade 11"}] },
            { key: "status", placeholder: "Status", options: [{value: "active", label: "Active"}, {value: "review", label: "Under Review"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          actionButton={<Button size="sm"><Download className="mr-2 size-4" /> Export Log</Button>}
          columns={[
            { key: "code", label: "Curriculum Code" },
            { key: "name", label: "Curriculum Name" },
            { key: "grade", label: "Year / Grade", render: (r) => `${r.year} • ${r.grade}` },
            { key: "coord", label: "Coordinator" },
            { key: "compliance", label: "Compliance", render: (r) => <span className="font-medium text-emerald-600">{r.compliance}</span> },
            { key: "reviewed", label: "Last Reviewed" },
            { key: "v", label: "Ver." },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: (r) => (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><CheckCircle2 className="size-4" /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  {r.status === "Active" && <DropdownMenuItem>Publish to LMS</DropdownMenuItem>}
                  {r.status === "Under Review" && <DropdownMenuItem>Approve / Reject</DropdownMenuItem>}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          ]}
          data={[
            { code: "CUR-STEM-101", name: "Grade 10 Science & Math", year: "2026-27", grade: "Grade 10", coord: "Dr. Sharma", compliance: "100%", reviewed: "Oct 12, 2026", v: "v3", status: "Active" },
            { code: "CUR-HUM-202", name: "Grade 11 Humanities", year: "2026-27", grade: "Grade 11", coord: "Prof. Lin", compliance: "92%", reviewed: "Yesterday", v: "v2", status: "Under Review" },
            { code: "CUR-CS-301", name: "Grade 12 Computer Science", year: "2026-27", grade: "Grade 12", coord: "Dr. Adams", compliance: "85%", reviewed: "Oct 05, 2026", v: "v4", status: "Changes Requested" },
            { code: "CUR-LIT-201", name: "Grade 12 Literature", year: "2025-26", grade: "Grade 12", coord: "Prof. Davis", compliance: "98%", reviewed: "May 10, 2025", v: "v1", status: "Archived" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "planning") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Departmental Planning Progress"
          description="Monitor academic team curriculum authoring and planning statuses."
          searchPlaceholder="Search plans..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "dept", placeholder: "Department", options: [{value: "stem", label: "Science & Math"}, {value: "hum", label: "Humanities"}] },
            { key: "status", placeholder: "Status", options: [{value: "prog", label: "In Progress"}, {value: "done", label: "Completed"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "curr", label: "Curriculum" },
            { key: "dept", label: "Department / Grade" },
            { key: "coord", label: "Coordinator" },
            { key: "prog", label: "Progress", render: (r) => <span className="font-medium text-blue-600">{r.prog}</span> },
            { key: "target", label: "Target Completion" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View</Button> }
          ]}
          data={[
            { curr: "CUR-STEM-101", dept: "Science & Math (G10)", coord: "Dr. Sharma", prog: "82%", target: "30 Aug 2026", status: "In Progress" },
            { curr: "CUR-HUM-202", dept: "Humanities (G11)", coord: "Prof. Lin", prog: "100%", target: "15 Aug 2026", status: "Active" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "structure") {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Select defaultValue="g10">
            <SelectTrigger className="w-[200px] h-9"><SelectValue placeholder="Select Curriculum" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="g10">Grade 10 Science & Math</SelectItem>
              <SelectItem value="g11">Grade 11 Humanities</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm"><Edit className="mr-2 size-4" /> Edit Structure</Button>
        </div>
        <Card>
          <CardHeader className="p-4 pb-0">
            <CardTitle className="text-sm font-semibold">Curriculum Hierarchy</CardTitle>
            <CardDescription className="text-xs">Validate structure, units, and learning objectives.</CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-1">
              <div className="flex items-center p-2 hover:bg-muted/50 rounded-md">
                <ChevronDown className="size-4 mr-2 text-muted-foreground" />
                <Layers className="size-4 mr-2 text-primary" />
                <span className="text-sm font-semibold">Mathematics</span>
              </div>
              <div className="pl-6 space-y-1">
                <div className="flex items-center justify-between p-2 hover:bg-muted/50 rounded-md bg-muted/20">
                  <div className="flex items-center">
                    <ChevronDown className="size-4 mr-2 text-muted-foreground" />
                    <span className="text-sm font-medium">Algebra</span>
                  </div>
                  <Badge variant="outline" className="text-[10px] bg-emerald-50 text-emerald-700">Validated</Badge>
                </div>
                <div className="pl-6 space-y-1">
                  <div className="flex items-center p-2 text-sm text-muted-foreground">├─ Linear Equations</div>
                  <div className="flex items-center p-2 text-sm text-muted-foreground">├─ Quadratic Equations</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "mapping") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Competency Alignment"
          description="Validate learning outcomes against institutional competency frameworks."
          searchPlaceholder="Search mappings..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "dept", placeholder: "Department", options: [{value: "stem", label: "Science & Math"}] },
            { key: "comp", placeholder: "Competency", options: [{value: "ps", label: "Problem Solving"}, {value: "ct", label: "Critical Thinking"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "sub", label: "Subject / Unit" },
            { key: "lo", label: "Learning Outcome" },
            { key: "comp", label: "Competency" },
            { key: "cov", label: "Coverage" },
            { key: "status", label: "Validation Status", render: (r) => <StatusBadge status={r.status === 'Validated' ? 'Approved' : 'Pending Review'} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Review</Button> }
          ]}
          data={[
            { sub: "Mathematics / Algebra", lo: "Solve quadratic equations", comp: "Problem Solving", cov: "100%", status: "Validated" },
            { sub: "Physics / Motion", lo: "Apply Newton's Laws", comp: "Critical Thinking", cov: "85%", status: "Pending Validation" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "templates") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Institutional Curriculum Templates"
          description="Manage standardized formats used by all academic staff."
          searchPlaceholder="Search templates..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "type", placeholder: "Type", options: [{value: "framework", label: "Framework"}, {value: "planning", label: "Planning"}] }
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          actionButton={<Button size="sm">Create Template</Button>}
          columns={[
            { key: "name", label: "Template Name" },
            { key: "type", label: "Type" },
            { key: "grades", label: "Applicable Grades" },
            { key: "v", label: "Version" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Manage</Button> }
          ]}
          data={[
            { name: "Standard High School Framework", type: "Curriculum Framework", grades: "Grades 9-12", v: "v2.1", status: "Published" },
            { name: "Vocational Skills Planner", type: "Curriculum Planning", grades: "Grades 11-12", v: "v1.0", status: "Draft" },
          ]}
        />
      </div>
    );
  }

  return null;
}
