"use client";

import * as React from "react";
import {
  UserCheck, Users, Target, Activity, AlertCircle, FileText, CheckCircle2, TrendingUp, Filter, Plus
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";

export function PersonalizedLearningScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Learning Plans" value="342" description="Active customized IEPs" icon={UserCheck} trend="+15 this term" trendUp={true} />
          <AcademicsKPICard title="Interventions" value="28" description="Active intervention tracks" icon={AlertCircle} trend="Requires monitoring" trendUp={false} />
          <AcademicsKPICard title="Differentiation" value="100%" description="Classrooms applying strategies" icon={Users} trend="Target reached" trendUp={true} />
          <AcademicsKPICard title="Progress Velocity" value="82%" description="Milestone attainment" icon={TrendingUp} />
        </div>

        <AcademicsDataTable 
          title="Differentiated Learning Cohorts"
          description="Metrics and student counts by specialized learning pathway."
          searchPlaceholder="Search pathways..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "pathway", label: "Learning Pathway" },
            { key: "students", label: "Students Enrolled" },
            { key: "success", label: "Success Rate" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Cohort</Button> }
          ]}
          data={[
            { pathway: "Accelerated Mathematics", students: "45", success: "95%", status: "Active" },
            { pathway: "Remedial Reading Support", students: "112", success: "78%", status: "Active" },
            { pathway: "ESL Integration", students: "84", success: "88%", status: "Active" },
            { pathway: "Advanced Science Research", students: "22", success: "100%", status: "Under Review" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "student-learning-profiles") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Student Learning Profiles"
          description="Individual learning styles, strengths, and areas for growth."
          searchPlaceholder="Search students..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "grade", placeholder: "Grade", options: [{value: "g10", label: "Grade 10"}] },
            { key: "style", placeholder: "Learning Style", options: [{value: "visual", label: "Visual"}, {value: "kinesthetic", label: "Kinesthetic"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "student", label: "Student Name" },
            { key: "grade", label: "Grade" },
            { key: "style", label: "Primary Learning Style" },
            { key: "needs", label: "Identified Needs" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Profile</Button> }
          ]}
          data={[
            { student: "Alex Mercer", grade: "Grade 10", style: "Visual", needs: "None" },
            { student: "Sarah Jenkins", grade: "Grade 10", style: "Kinesthetic", needs: "Dyslexia Support" },
            { student: "David Chen", grade: "Grade 11", style: "Auditory", needs: "ADHD Accommodations" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "learning-plans") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Customized Learning Plans (IEPs)"
          description="Manage and review individual educational blueprints."
          searchPlaceholder="Search plans by student..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "status", placeholder: "Status", options: [{value: "active", label: "Active"}, {value: "review", label: "Under Review"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> Create Plan</Button>}
          columns={[
            { key: "student", label: "Student Name" },
            { key: "type", label: "Plan Type" },
            { key: "coordinator", label: "Assigned Coordinator" },
            { key: "reviewDate", label: "Next Review" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: (r) => (
              r.status === 'Under Review' ? 
                <Button size="sm" variant="outline" className="border-amber-200 text-amber-700 bg-amber-50">Approve Plan</Button> :
                <Button variant="ghost" size="sm">Manage</Button>
            )}
          ]}
          data={[
            { student: "Sarah Jenkins", type: "Remedial Blueprint", coordinator: "Ms. Thompson", reviewDate: "15 Nov 2026", status: "Active" },
            { student: "David Chen", type: "IEP (Accommodations)", coordinator: "Mr. Davis", reviewDate: "20 Dec 2026", status: "Under Review" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "differentiation-strategies") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Differentiation Strategies"
          description="Tiered assignments, flexible grouping, and adaptive resources catalog."
          searchPlaceholder="Search strategies..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button size="sm">Add Strategy</Button>}
          columns={[
            { key: "strategy", label: "Strategy Name" },
            { key: "type", label: "Focus Area" },
            { key: "usage", label: "Times Used (This Term)" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Edit</Button> }
          ]}
          data={[
            { strategy: "Tiered Math Problem Sets", type: "Content Differentiation", usage: "450", status: "Published" },
            { strategy: "Flexible Reading Groups", type: "Process Differentiation", usage: "120", status: "Published" },
            { strategy: "Audio Assessment Options", type: "Product Differentiation", usage: "35", status: "Draft" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "progress-tracking") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Milestone Progress Tracking"
          description="Individual milestone velocity and attainment curves for students on specific plans."
          searchPlaceholder="Search student progress..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "student", label: "Student" },
            { key: "plan", label: "Learning Plan" },
            { key: "milestones", label: "Milestones Reached" },
            { key: "velocity", label: "Velocity", render: (r) => (
               <span className={`text-xs font-semibold ${r.velocity === 'On Track' ? 'text-emerald-600' : 'text-amber-600'}`}>
                {r.velocity}
              </span>
            )},
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Chart</Button> }
          ]}
          data={[
            { student: "Sarah Jenkins", plan: "Remedial Blueprint (Reading)", milestones: "4 of 6", velocity: "On Track" },
            { student: "David Chen", plan: "IEP (Accommodations)", milestones: "1 of 5", velocity: "Behind Schedule" },
          ]}
        />
      </div>
    );
  }

  return null;
}
