"use client";

import * as React from "react";
import {
  Calendar, CheckCircle2, Clock, Layers, CalendarCheck, Edit, Send
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function AcademicCalendarScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Total Events" value="48" description="This academic year" icon={Calendar} />
          <AcademicsKPICard title="Completed" value="32" description="66.7% completion" icon={CheckCircle2} trend="On track" trendUp={true} />
          <AcademicsKPICard title="Upcoming" value="12" description="Next 30 days" icon={Clock} trend="Action needed" trendUp={false} />
          <AcademicsKPICard title="Working Days" value="184" description="Scheduled out of 200" icon={Layers} />
        </div>

        <AcademicsDataTable 
          title="Calendar Milestone Tracker"
          description="Scheduled vs completed academic milestones."
          searchPlaceholder="Search milestones..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "dept", placeholder: "Department", options: [{value: "all", label: "All"}, {value: "sci", label: "Science"}] },
            { key: "status", placeholder: "Status", options: [{value: "completed", label: "Completed"}, {value: "upcoming", label: "Upcoming"}] }
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          actionButton={<Button size="sm">Register Milestone</Button>}
          columns={[
            { key: "milestone", label: "Milestone" },
            { key: "planned", label: "Planned Date" },
            { key: "actual", label: "Actual Date" },
            { key: "status", label: "Status", render: (r) => (
              <span className={`text-xs font-semibold ${r.status === 'Completed' ? 'text-emerald-600' : r.status === 'Delayed' ? 'text-amber-600' : 'text-blue-600'}`}>
                {r.status}
              </span>
            )},
            { key: "dept", label: "Department" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Manage</Button> }
          ]}
          data={[
            { milestone: "Term 1 Start", planned: "01 Sep 2026", actual: "01 Sep 2026", status: "Completed", dept: "All" },
            { milestone: "Mid-Term Exams", planned: "15 Oct 2026", actual: "18 Oct 2026", status: "Delayed", dept: "All" },
            { milestone: "Science Fair", planned: "20 Jan 2027", actual: "—", status: "Upcoming", dept: "Science" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "academic-calendar") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Master Academic Calendar"
          description="Manage terms, semesters, and teaching periods."
          searchPlaceholder="Search terms..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button size="sm">Add Term</Button>}
          columns={[
            { key: "term", label: "Term / Semester" },
            { key: "start", label: "Start Date" },
            { key: "end", label: "End Date" },
            { key: "workingDays", label: "Working Days" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: (r) => (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">Options</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem><Edit className="mr-2 size-4" /> Edit Term</DropdownMenuItem>
                  {r.status === 'Draft' && <DropdownMenuItem className="text-emerald-600"><Send className="mr-2 size-4" /> Publish</DropdownMenuItem>}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          ]}
          data={[
            { term: "Term 1 (Fall)", start: "01 Sep 2026", end: "15 Dec 2026", workingDays: "75", status: "Active" },
            { term: "Term 2 (Spring)", start: "10 Jan 2027", end: "30 May 2027", workingDays: "95", status: "Draft" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "schedule-activities") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Schedule & Activities"
          description="Coordinated timetable of academic sessions."
          searchPlaceholder="Search activities..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "activity", label: "Activity" },
            { key: "type", label: "Type" },
            { key: "date", label: "Date / Time" },
            { key: "audience", label: "Target Audience" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Manage</Button> }
          ]}
          data={[
            { activity: "Science Exhibition", type: "Co-curricular", date: "20 Jan 2027", audience: "Grades 9-12" },
            { activity: "Math Olympiad", type: "Academic", date: "15 Feb 2027", audience: "All Grades" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "calendar-events") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Calendar Events"
          description="Key exams, holidays, workshops, and review milestones."
          searchPlaceholder="Search events..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "type", placeholder: "Event Type", options: [{value: "holiday", label: "Holiday"}, {value: "exam", label: "Exam"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          actionButton={<Button size="sm">Add Event</Button>}
          columns={[
            { key: "event", label: "Event Name" },
            { key: "type", label: "Type", render: (r) => (
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${r.type === 'Holiday' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                {r.type}
              </span>
            )},
            { key: "date", label: "Date(s)" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Edit</Button> }
          ]}
          data={[
            { event: "Winter Break", type: "Holiday", date: "16 Dec 2026 - 05 Jan 2027", status: "Published" },
            { event: "Mid-Term Exams", type: "Exam", date: "15 Oct 2026 - 25 Oct 2026", status: "Active" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "execution-tracking") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Execution Tracking"
          description="Track exceptions and calendar delays."
          searchPlaceholder="Search tracking..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "milestone", label: "Milestone / Event" },
            { key: "expected", label: "Expected Execution" },
            { key: "actual", label: "Actual / Revised" },
            { key: "variance", label: "Variance (Days)", render: (r) => (
              <span className={`font-medium ${r.variance > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                {r.variance > 0 ? `+${r.variance}` : r.variance}
              </span>
            )},
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Review</Button> }
          ]}
          data={[
            { milestone: "Mid-Term Exams", expected: "15 Oct 2026", actual: "18 Oct 2026", variance: 3 },
            { milestone: "Term 1 Start", expected: "01 Sep 2026", actual: "01 Sep 2026", variance: 0 },
          ]}
        />
      </div>
    );
  }

  return null;
}
