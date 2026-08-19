"use client";

import * as React from "react";
import {
  Presentation, CheckCircle2, Activity, Clock, FileText, Download, AlertTriangle, Eye, Video, FileEdit
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function LessonDeliveryScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Planned Lessons" value="128" description="This term" icon={Presentation} />
          <AcademicsKPICard title="Delivered" value="112" description="87.5% delivery rate" icon={CheckCircle2} trend="On track" trendUp={true} />
          <AcademicsKPICard title="Avg. Engagement" value="82%" description="Classroom participation" icon={Activity} trend="+5% from last week" trendUp={true} />
          <AcademicsKPICard title="Sessions Today" value="16" description="Across all grades" icon={Clock} />
        </div>

        <AcademicsDataTable 
          title="Institutional Lesson Delivery Progress"
          description="Planned vs delivered lessons aggregated by subject and teacher."
          searchPlaceholder="Search teachers or subjects..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button variant="outline" size="sm"><Download className="mr-2 size-4" /> Export Report</Button>}
          columns={[
            { key: "teacher", label: "Teacher" },
            { key: "subject", label: "Subject / Department" },
            { key: "planned", label: "Planned" },
            { key: "delivered", label: "Delivered" },
            { key: "status", label: "Pacing Status", render: (r) => <StatusBadge status={r.status === 'On Track' ? 'Active' : 'Changes Requested'} /> },
            { key: "actions", label: "Actions", align: "right", render: (r) => (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">Manage</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem><Eye className="mr-2 size-4" /> View Profile</DropdownMenuItem>
                  {r.status === "Behind Schedule" && (
                    <DropdownMenuItem className="text-amber-600"><AlertTriangle className="mr-2 size-4" /> Flag for Review</DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          ]}
          data={[
            { teacher: "Ms. Johnson", subject: "Mathematics", planned: 24, delivered: 22, status: "On Track" },
            { teacher: "Mr. Davis", subject: "Physics", planned: 20, delivered: 18, status: "On Track" },
            { teacher: "Ms. Garcia", subject: "Computer Science", planned: 18, delivered: 12, status: "Behind Schedule" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "lesson-planning") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Lesson Plans"
          description="Structured daily/weekly lesson plans with learning goals."
          searchPlaceholder="Search plans..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "grade", placeholder: "Grade", options: [{value: "g10", label: "Grade 10"}, {value: "g11", label: "Grade 11"}] },
            { key: "status", placeholder: "Status", options: [{value: "draft", label: "Draft"}, {value: "approved", label: "Approved"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "title", label: "Topic / Lesson Title" },
            { key: "teacher", label: "Teacher" },
            { key: "grade", label: "Grade" },
            { key: "date", label: "Scheduled Date" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Review</Button> }
          ]}
          data={[
            { title: "Introduction to Quadratic Equations", teacher: "Ms. Johnson", grade: "Grade 10", date: "Tommorow", status: "Approved" },
            { title: "Newton's First Law", teacher: "Mr. Davis", grade: "Grade 11", date: "Next Week", status: "Under Review" },
            { title: "Data Structures Basics", teacher: "Ms. Garcia", grade: "Grade 12", date: "Next Week", status: "Draft" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "classroom-sessions") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Live Classroom Sessions"
          description="Monitor ongoing and upcoming live classroom sessions."
          searchPlaceholder="Search sessions..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "status", placeholder: "Status", options: [{value: "live", label: "Live Now"}, {value: "upcoming", label: "Upcoming"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "session", label: "Session Name" },
            { key: "subject", label: "Subject" },
            { key: "teacher", label: "Teacher" },
            { key: "time", label: "Time" },
            { key: "status", label: "Status", render: (r) => (
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${r.status === 'Live Now' ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-blue-100 text-blue-700'}`}>
                {r.status}
              </span>
            )},
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Join Observer</Button> }
          ]}
          data={[
            { session: "Algebra II - Section A", subject: "Mathematics", teacher: "Ms. Johnson", time: "10:00 AM - 11:00 AM", status: "Live Now" },
            { session: "World History", subject: "History", teacher: "Mr. Brown", time: "11:30 AM - 12:30 PM", status: "Upcoming" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "teaching-resources") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Teaching Resources"
          description="Slide decks, worksheets, interactive aids, and references."
          searchPlaceholder="Search resources..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "type", placeholder: "Resource Type", options: [{value: "pdf", label: "Worksheet"}, {value: "ppt", label: "Presentation"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "name", label: "Resource Name" },
            { key: "type", label: "Type", render: (r) => (
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                {r.type === 'Presentation' ? <Presentation className="size-3" /> : r.type === 'Video' ? <Video className="size-3" /> : <FileText className="size-3" />}
                {r.type}
              </span>
            )},
            { key: "subject", label: "Subject" },
            { key: "downloads", label: "Usage/Downloads" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Manage</Button> }
          ]}
          data={[
            { name: "Algebra Practice Set 1", type: "Worksheet", subject: "Mathematics", downloads: "145" },
            { name: "Photosynthesis Slides", type: "Presentation", subject: "Biology", downloads: "89" },
            { name: "Newton's Laws Demo", type: "Video", subject: "Physics", downloads: "230" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "delivery-tracking") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Curriculum Delivery Tracking"
          description="Instructor lesson completion rates and syllabus pacing."
          searchPlaceholder="Search syllabus tracking..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "grade", placeholder: "Grade", options: [{value: "g10", label: "Grade 10"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "teacher", label: "Teacher" },
            { key: "class", label: "Class / Section" },
            { key: "syllabus", label: "Syllabus Coverage" },
            { key: "pacing", label: "Pacing", render: (r) => (
              <span className={`text-xs font-medium ${r.pacing === 'Ahead' ? 'text-blue-600' : r.pacing === 'On Track' ? 'text-emerald-600' : 'text-amber-600'}`}>
                {r.pacing}
              </span>
            )},
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Plan</Button> }
          ]}
          data={[
            { teacher: "Ms. Johnson", class: "Grade 10-A", syllabus: "45%", pacing: "On Track" },
            { teacher: "Mr. Davis", class: "Grade 11-B", syllabus: "38%", pacing: "Behind Schedule" },
            { teacher: "Ms. Garcia", class: "Grade 12-A", syllabus: "52%", pacing: "Ahead" },
          ]}
        />
      </div>
    );
  }

  return null;
}
