"use client";

import * as React from "react";
import {
  Lightbulb, Users, Target, Activity, FileText, CheckCircle2, FlaskConical, TrendingUp, Search, Filter, Plus
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";

export function AcademicInnovationScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Innovation Pilots" value="12" description="Active pilot programs" icon={Lightbulb} trend="+2 this term" trendUp={true} />
          <AcademicsKPICard title="Faculty Adoption" value="68%" description="Using new methods" icon={Users} trend="Growing" trendUp={true} />
          <AcademicsKPICard title="Pilot Success Rate" value="82%" description="Positive learning outcomes" icon={Target} />
          <AcademicsKPICard title="Best Practices" value="45" description="Published internal guides" icon={FileText} />
        </div>

        <AcademicsDataTable 
          title="Innovation Adoption by Department"
          description="High-level tracking of pedagogical innovation adoption."
          searchPlaceholder="Search departments..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "dept", label: "Department" },
            { key: "activePilots", label: "Active Pilots" },
            { key: "adoptionRate", label: "Adoption Rate" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Programs</Button> }
          ]}
          data={[
            { dept: "Science & Math", activePilots: "5", adoptionRate: "85%", status: "Active" },
            { dept: "Humanities", activePilots: "4", adoptionRate: "62%", status: "Active" },
            { dept: "Language Arts", activePilots: "1", adoptionRate: "45%", status: "Under Review" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "teaching-methods") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Innovative Teaching Methods Library"
          description="Flipped classrooms, project-based learning, and peer instruction frameworks."
          searchPlaceholder="Search methods..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> Add Method</Button>}
          columns={[
            { key: "method", label: "Methodology Name" },
            { key: "category", label: "Category" },
            { key: "usage", label: "Teachers Using" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Edit Framework</Button> }
          ]}
          data={[
            { method: "Flipped Classroom", category: "Instructional Design", usage: "24", status: "Published" },
            { method: "Project-Based Learning (PBL)", category: "Experiential", usage: "35", status: "Published" },
            { method: "Socratic Seminars", category: "Discussion", usage: "12", status: "Active" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "innovation-programs") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Pilot Programs & Cohorts"
          description="Experimental pedagogy cohorts and pilot learning labs."
          searchPlaceholder="Search programs..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "status", placeholder: "Status", options: [{value: "active", label: "Active"}, {value: "eval", label: "Evaluating"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "program", label: "Program Name" },
            { key: "lead", label: "Lead Innovator" },
            { key: "participants", label: "Student Participants" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Metrics</Button> }
          ]}
          data={[
            { program: "AI-Assisted Writing Feedback Pilot", lead: "Dr. Adams", participants: "120", status: "Active" },
            { program: "VR History Expeditions", lead: "Mr. Brown", participants: "45", status: "Evaluating" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "best-practices") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Best Practices & Case Studies"
          description="Peer-reviewed teaching strategies and success case studies."
          searchPlaceholder="Search case studies..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> Publish Case Study</Button>}
          columns={[
            { key: "title", label: "Case Study Title" },
            { key: "author", label: "Author / Team" },
            { key: "date", label: "Published Date" },
            { key: "impact", label: "Impact Score" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Read Full</Button> }
          ]}
          data={[
            { title: "Improving Engagement via Gamified Quizzes", author: "Math Dept.", date: "12 Oct 2026", impact: "High" },
            { title: "Flipped Classroom Results in Grade 10", author: "Science Dept.", date: "05 Sep 2026", impact: "Very High" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "implementation-tracking") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Implementation & Efficacy Tracking"
          description="Pedagogy adoption metrics and outcome efficacy."
          searchPlaceholder="Search implementation tracking..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "method", label: "Method / Innovation" },
            { key: "metric", label: "Key Metric" },
            { key: "baseline", label: "Baseline" },
            { key: "current", label: "Current Result" },
            { key: "efficacy", label: "Efficacy Assessment", render: (r) => (
              <span className={`text-xs font-semibold ${r.efficacy === 'Positive' ? 'text-emerald-600' : 'text-amber-600'}`}>
                {r.efficacy}
              </span>
            )},
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Data</Button> }
          ]}
          data={[
            { method: "AI-Assisted Writing", metric: "Avg Essay Score", baseline: "72%", current: "84%", efficacy: "Positive" },
            { method: "VR Expeditions", metric: "Retention Rate Test", baseline: "65%", current: "68%", efficacy: "Inconclusive" },
          ]}
        />
      </div>
    );
  }

  return null;
}
