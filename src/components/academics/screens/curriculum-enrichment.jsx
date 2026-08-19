"use client";

import * as React from "react";
import {
  BookmarkCheck, BookOpen, Users, Award, FileText, CheckCircle2, Star, Search, Filter, Plus
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";

export function CurriculumEnrichmentScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Reading Programs" value="8" description="Active institutional programs" icon={BookmarkCheck} />
          <AcademicsKPICard title="Student Participation" value="75%" description="Engaged in enrichment" icon={Users} trend="+10% this term" trendUp={true} />
          <AcademicsKPICard title="Books Read" value="4,250" description="Logged by students (YTD)" icon={BookOpen} trend="Record high" trendUp={true} />
          <AcademicsKPICard title="Badges Awarded" value="1,240" description="Recognition for achievement" icon={Award} />
        </div>

        <AcademicsDataTable 
          title="Enrichment Metrics by Grade"
          description="High-level tracking of reading and enrichment participation."
          searchPlaceholder="Search grades..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "grade", label: "Grade" },
            { key: "participation", label: "Participation Rate" },
            { key: "avgBooks", label: "Avg Books/Student" },
            { key: "status", label: "Engagement Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Cohort</Button> }
          ]}
          data={[
            { grade: "Grade 6", participation: "85%", avgBooks: "12", status: "Active" },
            { grade: "Grade 7", participation: "72%", avgBooks: "8", status: "Active" },
            { grade: "Grade 8", participation: "54%", avgBooks: "4", status: "Under Review" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "reading-programs") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Reading Programs & Challenges"
          description="Curated reading lists, leveled reading assignments, and book challenges."
          searchPlaceholder="Search programs..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> New Program</Button>}
          columns={[
            { key: "program", label: "Program Title" },
            { key: "target", label: "Target Audience" },
            { key: "books", label: "Required Books" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Edit List</Button> }
          ]}
          data={[
            { program: "Summer Reading Challenge 2026", target: "Middle School", books: "5", status: "Active" },
            { program: "Advanced Literature Circle", target: "Grade 11-12", books: "3", status: "Active" },
            { program: "Sci-Fi November", target: "All Grades", books: "2", status: "Draft" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "enrichment-activities") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Enrichment Activities & Clubs"
          description="Academic clubs, debate circles, and supplemental workshops."
          searchPlaceholder="Search activities..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "category", placeholder: "Category", options: [{value: "club", label: "Academic Club"}, {value: "workshop", label: "Workshop"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "activity", label: "Activity / Club" },
            { key: "category", label: "Category" },
            { key: "sponsor", label: "Faculty Sponsor" },
            { key: "enrollment", label: "Enrollment" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Manage Roster</Button> }
          ]}
          data={[
            { activity: "Model United Nations", category: "Academic Club", sponsor: "Mr. Brown", enrollment: "42" },
            { activity: "Creative Writing Workshop", category: "Workshop", sponsor: "Ms. Lee", enrollment: "25" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "resources") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Digital Library & Reading Resources"
          description="E-books, reading guides, and discussion prompts for enrichment."
          searchPlaceholder="Search resources..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "title", label: "Resource Title" },
            { key: "type", label: "Type" },
            { key: "associated", label: "Associated Program" },
            { key: "downloads", label: "Downloads" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View File</Button> }
          ]}
          data={[
            { title: "To Kill a Mockingbird - Discussion Guide", type: "Reading Guide", associated: "Advanced Literature Circle", downloads: "85" },
            { title: "List of Approved Biographies", type: "Reading List", associated: "Summer Challenge", downloads: "240" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "participation-tracking") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Student Participation Tracking"
          description="Student reading logs, activity completion, and recognition badges."
          searchPlaceholder="Search students..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "grade", placeholder: "Grade", options: [{value: "g10", label: "Grade 10"}, {value: "g11", label: "Grade 11"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "student", label: "Student Name" },
            { key: "grade", label: "Grade" },
            { key: "booksRead", label: "Books Logged" },
            { key: "badges", label: "Badges Earned", render: (r) => (
              <span className="flex items-center text-amber-600 font-semibold text-xs">
                <Star className="size-3 mr-1 fill-amber-600" /> {r.badges}
              </span>
            )},
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Log</Button> }
          ]}
          data={[
            { student: "Sarah Jenkins", grade: "Grade 11", booksRead: "14", badges: "3" },
            { student: "Alex Mercer", grade: "Grade 10", booksRead: "8", badges: "1" },
            { student: "David Chen", grade: "Grade 11", booksRead: "2", badges: "0" },
          ]}
        />
      </div>
    );
  }

  return null;
}
