"use client";

import * as React from "react";
import {
  Microscope, BookOpen, Layers, CheckCircle2, FlaskConical, FileText, Send, UserCheck, Search, Filter, Plus
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";

export function ResearchKnowledgeScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Active Projects" value="24" description="Student & faculty research" icon={Microscope} trend="+4 this term" trendUp={true} />
          <AcademicsKPICard title="Published Papers" value="12" description="School journal & external" icon={FileText} trend="On track" trendUp={true} />
          <AcademicsKPICard title="Grant Applications" value="3" description="Pending funding" icon={Send} />
          <AcademicsKPICard title="Ethics Reviews" value="5" description="Awaiting board approval" icon={UserCheck} trend="Action needed" trendUp={false} />
        </div>

        <AcademicsDataTable 
          title="Departmental Research Output"
          description="High-level tracking of active research and publications by department."
          searchPlaceholder="Search departments..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "dept", label: "Department" },
            { key: "active", label: "Active Projects" },
            { key: "published", label: "Published (YTD)", render: (r) => <span className="font-semibold text-emerald-600">{r.published}</span> },
            { key: "grants", label: "Grants Won" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Details</Button> }
          ]}
          data={[
            { dept: "Science & Engineering", active: "14", published: "8", grants: "$12,000" },
            { dept: "Humanities & Arts", active: "6", published: "3", grants: "$4,500" },
            { dept: "Computer Science", active: "4", published: "1", grants: "$0" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "research-projects") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Research Projects & Investigations"
          description="Manage active student theses, science fair projects, and faculty research."
          searchPlaceholder="Search projects..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "type", placeholder: "Project Type", options: [{value: "student", label: "Student Thesis"}, {value: "faculty", label: "Faculty Research"}] },
            { key: "status", placeholder: "Status", options: [{value: "active", label: "Active"}, {value: "review", label: "Under Review"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> New Project</Button>}
          columns={[
            { key: "title", label: "Project Title" },
            { key: "type", label: "Type" },
            { key: "investigator", label: "Lead Investigator" },
            { key: "mentor", label: "Mentor" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Manage</Button> }
          ]}
          data={[
            { title: "Renewable Energy Models", type: "Student Thesis", investigator: "Sarah Jenkins (G12)", mentor: "Dr. Sharma", status: "Active" },
            { title: "Historical Migration Patterns", type: "Student Thesis", investigator: "Alex Mercer (G12)", mentor: "Mr. Davis", status: "Under Review" },
            { title: "AI in Classroom Pedagogy", type: "Faculty Research", investigator: "Prof. Lin", mentor: "N/A", status: "Active" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "knowledge-resources") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Knowledge Resources & Databases"
          description="Academic journals, citation databases, and research methodology guides."
          searchPlaceholder="Search resources..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "resource", label: "Resource Name" },
            { key: "type", label: "Type" },
            { key: "access", label: "Access Level" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Edit Access</Button> }
          ]}
          data={[
            { resource: "JSTOR Academic Archive", type: "Database", access: "All Students", status: "Active" },
            { resource: "IEEE Xplore", type: "Database", access: "Grade 11-12 & Faculty", status: "Active" },
            { resource: "Research Methodology Guide v2", type: "Internal Document", access: "Public", status: "Published" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "publications") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Publications & Journals"
          description="Published papers, school journals, and annual conference proceedings."
          searchPlaceholder="Search publications..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> Log Publication</Button>}
          columns={[
            { key: "title", label: "Publication Title" },
            { key: "authors", label: "Authors" },
            { key: "journal", label: "Journal / Venue" },
            { key: "date", label: "Publish Date" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View PDF</Button> }
          ]}
          data={[
            { title: "Solar Efficiency in Micro-Climates", authors: "Sarah Jenkins, Dr. Sharma", journal: "National STEM Journal", date: "Oct 12, 2026", status: "Published" },
            { title: "The Role of Micro-Finance", authors: "Alex Mercer", journal: "School Annual Journal", date: "Sep 01, 2026", status: "Published" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "research-tracking") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Research Tracking & Approvals"
          description="Milestone reviews, ethics board approvals, and mentor evaluations."
          searchPlaceholder="Search tracking..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "status", placeholder: "Status", options: [{value: "review", label: "Needs Review"}, {value: "approved", label: "Approved"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "project", label: "Project" },
            { key: "type", label: "Review Type" },
            { key: "submitted", label: "Submitted Date" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: (r) => (
              r.status === 'Needs Review' ? 
                <Button size="sm" variant="outline" className="border-amber-200 text-amber-700 bg-amber-50">Conduct Review</Button> :
                <Button variant="ghost" size="sm">View Log</Button>
            )}
          ]}
          data={[
            { project: "Historical Migration Patterns", type: "Methodology Review", submitted: "Yesterday", status: "Needs Review" },
            { project: "Renewable Energy Models", type: "Ethics Board Approval", submitted: "15 Oct 2026", status: "Approved" },
          ]}
        />
      </div>
    );
  }

  return null;
}
