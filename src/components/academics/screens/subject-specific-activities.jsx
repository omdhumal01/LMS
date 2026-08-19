"use client";

import * as React from "react";
import {
  FlaskConical, CheckCircle2, Activity, FileText, Beaker, Plus, Target, Check
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";

export function SubjectSpecificActivitiesScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Total Activities" value="84" description="Scheduled this term" icon={FlaskConical} trend="+12 this month" trendUp={true} />
          <AcademicsKPICard title="Completed" value="45" description="Successfully executed" icon={CheckCircle2} />
          <AcademicsKPICard title="Pending Approval" value="8" description="Require admin review" icon={Activity} trend="Action needed" trendUp={false} />
          <AcademicsKPICard title="Resource Utilization" value="92%" description="Lab/material allocation" icon={Beaker} />
        </div>

        <AcademicsDataTable 
          title="Subject-Specific Lab Experiments & Projects"
          description="High-level overview of practical academic activities."
          searchPlaceholder="Search departments..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "dept", label: "Department" },
            { key: "planned", label: "Planned Activities" },
            { key: "executed", label: "Executed" },
            { key: "compliance", label: "Curriculum Compliance", render: (r) => <span className="font-semibold text-emerald-600">{r.compliance}</span> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Log</Button> }
          ]}
          data={[
            { dept: "Science (Physics & Chemistry)", planned: "42", executed: "25", compliance: "100%" },
            { dept: "Mathematics", planned: "12", executed: "8", compliance: "100%" },
            { dept: "Language Arts", planned: "15", executed: "5", compliance: "85%" },
            { dept: "Computer Science", planned: "15", executed: "7", compliance: "90%" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "activity-planning") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Activity Planning"
          description="Manage templates for science labs, math projects, and history excursions."
          searchPlaceholder="Search plans..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "dept", placeholder: "Department", options: [{value: "sci", label: "Science"}, {value: "math", label: "Math"}] },
            { key: "status", placeholder: "Status", options: [{value: "pub", label: "Published"}, {value: "draft", label: "Draft"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> Create Activity Template</Button>}
          columns={[
            { key: "name", label: "Activity Name" },
            { key: "dept", label: "Department" },
            { key: "grades", label: "Applicable Grades" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Edit</Button> }
          ]}
          data={[
            { name: "Acid-Base Titration Lab", dept: "Science", grades: "Grades 11-12", status: "Published" },
            { name: "Geometry City Project", dept: "Mathematics", grades: "Grade 9", status: "Published" },
            { name: "Local Museum Excursion", dept: "History", grades: "Grade 10", status: "Draft" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "subject-activities") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Scheduled Subject Activities"
          description="Practical sessions and assignment guidelines assigned to specific classes."
          searchPlaceholder="Search scheduled activities..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "status", placeholder: "Status", options: [{value: "scheduled", label: "Scheduled"}, {value: "review", label: "Under Review"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "activity", label: "Activity" },
            { key: "class", label: "Class / Section" },
            { key: "teacher", label: "Teacher" },
            { key: "date", label: "Scheduled Date" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: (r) => (
              r.status === 'Under Review' ? 
                <Button size="sm" variant="outline" className="border-amber-200 text-amber-700 bg-amber-50">Review</Button> :
                <Button variant="ghost" size="sm">Manage</Button>
            )}
          ]}
          data={[
            { activity: "Acid-Base Titration Lab", class: "Grade 11-A", teacher: "Dr. Sharma", date: "Tommorow", status: "Scheduled" },
            { activity: "Geometry City Project", class: "Grade 9-B", teacher: "Ms. Johnson", date: "Next Week", status: "Under Review" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "resources") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Lab Manuals & Resources"
          description="Manage safety protocols, manuals, and experiment guides."
          searchPlaceholder="Search resources..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> Add Resource</Button>}
          columns={[
            { key: "name", label: "Resource Name" },
            { key: "type", label: "Type" },
            { key: "dept", label: "Department" },
            { key: "mandatory", label: "Mandatory Safety Reading", render: (r) => (
              r.mandatory ? <span className="text-red-600 font-semibold text-xs flex items-center"><Target className="size-3 mr-1"/> Yes</span> : <span className="text-muted-foreground text-xs">No</span>
            )},
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Edit</Button> }
          ]}
          data={[
            { name: "Chemistry Lab Safety Manual", type: "Safety Guide", dept: "Science", mandatory: true },
            { name: "Titration Experiment Worksheet", type: "Worksheet", dept: "Science", mandatory: false },
            { name: "Computer Lab Acceptable Use", type: "Policy", dept: "Computer Science", mandatory: true },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "activity-tracking") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Activity Tracking & Evidence"
          description="Student experiment submissions, photos, and practical assessments."
          searchPlaceholder="Search tracking..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "activity", label: "Activity" },
            { key: "class", label: "Class / Section" },
            { key: "completion", label: "Completion Rate" },
            { key: "evidence", label: "Evidence Uploaded", render: (r) => (
              r.evidence ? <span className="text-emerald-600 font-semibold text-xs flex items-center"><Check className="size-3 mr-1"/> Yes</span> : <span className="text-amber-600 text-xs">Pending</span>
            )},
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Submissions</Button> }
          ]}
          data={[
            { activity: "Acid-Base Titration Lab", class: "Grade 11-A", completion: "100%", evidence: true },
            { activity: "Geometry City Project", class: "Grade 9-B", completion: "45%", evidence: false },
          ]}
        />
      </div>
    );
  }

  return null;
}
