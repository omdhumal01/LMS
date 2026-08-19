"use client";

import * as React from "react";
import {
  FileEdit, BookOpen, Layers, Send, CheckCircle2, Search, Filter, Plus, Clock, History, FileText
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";

export function AcademicContentCreationScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Total Courseware" value="1,842" description="Published modules" icon={BookOpen} trend="+45 this month" trendUp={true} />
          <AcademicsKPICard title="In Authoring" value="156" description="Draft content" icon={FileEdit} />
          <AcademicsKPICard title="Pending Review" value="32" description="Requires editorial approval" icon={Clock} trend="Action needed" trendUp={false} />
          <AcademicsKPICard title="Publishing Queue" value="14" description="Ready for distribution" icon={Send} />
        </div>

        <AcademicsDataTable 
          title="Content Authoring Pipeline"
          description="High-level tracking of curriculum resources being created across departments."
          searchPlaceholder="Search pipeline..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "dept", label: "Department" },
            { key: "drafting", label: "Drafting" },
            { key: "reviewing", label: "In Review" },
            { key: "publishing", label: "Publishing Queue" },
            { key: "published", label: "Published (YTD)", render: (r) => <span className="font-semibold text-emerald-600">{r.published}</span> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Workflow</Button> }
          ]}
          data={[
            { dept: "Science & Math", drafting: "45", reviewing: "12", publishing: "5", published: "120" },
            { dept: "Humanities", drafting: "65", reviewing: "18", publishing: "8", published: "85" },
            { dept: "Computer Science", drafting: "22", reviewing: "2", publishing: "1", published: "45" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "content-library") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Central Content Repository"
          description="Digital modules, videos, worksheets, and presentations."
          searchPlaceholder="Search content..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "type", placeholder: "Content Type", options: [{value: "module", label: "Module"}, {value: "video", label: "Video"}] },
            { key: "status", placeholder: "Status", options: [{value: "pub", label: "Published"}, {value: "archived", label: "Archived"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "title", label: "Content Title" },
            { key: "type", label: "Type" },
            { key: "author", label: "Author / Team" },
            { key: "version", label: "Version" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Manage</Button> }
          ]}
          data={[
            { title: "Introduction to Calculus Module", type: "Digital Module", author: "Math Team", version: "v2.1", status: "Published" },
            { title: "Photosynthesis Presentation", type: "Presentation", author: "Dr. Sharma", version: "v1.0", status: "Published" },
            { title: "Old Geometry Curriculum", type: "Document", author: "Math Team", version: "v1.0", status: "Archived" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "create-content") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Authoring Workspace"
          description="Manage active drafts and multimedia content authoring."
          searchPlaceholder="Search drafts..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> Start New Content</Button>}
          columns={[
            { key: "title", label: "Draft Title" },
            { key: "type", label: "Target Type" },
            { key: "lastEdited", label: "Last Edited" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Resume Editing</Button> }
          ]}
          data={[
            { title: "World History: Industrial Revolution", type: "Digital Module", lastEdited: "Today, 10:45 AM", status: "Draft" },
            { title: "Physics Lab Simulation Quiz", type: "Quiz Block", lastEdited: "Yesterday", status: "Draft" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "content-review") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Editorial Review Queue"
          description="Peer review and quality approval workflows."
          searchPlaceholder="Search reviews..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "dept", placeholder: "Department", options: [{value: "sci", label: "Science"}, {value: "math", label: "Math"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "title", label: "Content Title" },
            { key: "author", label: "Author" },
            { key: "submitted", label: "Submitted Date" },
            { key: "status", label: "Review Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: (r) => (
              r.status === 'Under Review' ? 
                <Button size="sm" variant="outline" className="border-amber-200 text-amber-700 bg-amber-50">Review Now</Button> :
                <Button variant="ghost" size="sm">View Feedback</Button>
            )}
          ]}
          data={[
            { title: "Newton's Laws Worksheet v2", author: "Mr. Davis", submitted: "2 days ago", status: "Under Review" },
            { title: "Algebra Basics Assessment", author: "Ms. Johnson", submitted: "Last week", status: "Changes Requested" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "content-publishing") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Publishing Release Queue"
          description="Publishing releases, version control, and syllabus distribution."
          searchPlaceholder="Search releases..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "title", label: "Content Title" },
            { key: "approvedBy", label: "Approved By" },
            { key: "targetDate", label: "Target Release Date" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">Publish Release</Button> }
          ]}
          data={[
            { title: "Grade 10 Mathematics Master Package", approvedBy: "Super Admin", targetDate: "01 Sep 2026", status: "Pending Review" },
            { title: "Biology Term 1 Video Series", approvedBy: "Science Head", targetDate: "15 Aug 2026", status: "Pending Review" },
          ]}
        />
      </div>
    );
  }

  return null;
}
