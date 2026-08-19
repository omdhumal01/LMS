"use client";

import * as React from "react";
import {
  TrendingUp, AlertTriangle, CheckCircle2, Target, Users, BarChart3, Clock, LineChart, FileText, Search, Filter
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";

export function MonitoringLearningProgressScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Institutional Mastery" value="78%" description="Avg competency score" icon={Target} trend="+2% from Q1" trendUp={true} />
          <AcademicsKPICard title="At-Risk Students" value="45" description="Flagged for intervention" icon={AlertTriangle} trend="Action needed" trendUp={false} />
          <AcademicsKPICard title="Passing Rate" value="92%" description="Across core subjects" icon={CheckCircle2} trend="Target reached" trendUp={true} />
          <AcademicsKPICard title="Active Interventions" value="120" description="Support plans running" icon={Users} />
        </div>

        <AcademicsDataTable 
          title="Grade-Level Performance Radar"
          description="High-level tracking of average grades and mastery indexes across cohorts."
          searchPlaceholder="Search cohorts..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "cohort", label: "Cohort" },
            { key: "gpa", label: "Avg GPA" },
            { key: "mastery", label: "Mastery Index" },
            { key: "status", label: "Performance Status", render: (r) => (
               <span className={`text-xs font-semibold ${r.status === 'On Target' ? 'text-emerald-600' : r.status === 'Below Target' ? 'text-amber-600' : 'text-red-600'}`}>
                {r.status}
              </span>
            )},
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Deep Dive</Button> }
          ]}
          data={[
            { cohort: "Grade 10", gpa: "3.2", mastery: "76%", status: "On Target" },
            { cohort: "Grade 11", gpa: "3.4", mastery: "82%", status: "On Target" },
            { cohort: "Grade 12", gpa: "2.8", mastery: "65%", status: "Below Target" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "progress-overview") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Academic Progress Trends"
          description="Grade-level distribution and quarterly mastery trends."
          searchPlaceholder="Search departments..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button variant="outline" size="sm"><LineChart className="mr-2 size-4" /> Export Trends</Button>}
          columns={[
            { key: "dept", label: "Department / Subject" },
            { key: "q1", label: "Q1 Avg" },
            { key: "q2", label: "Q2 Avg" },
            { key: "trend", label: "Trend" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Chart</Button> }
          ]}
          data={[
            { dept: "Mathematics", q1: "74%", q2: "78%", trend: "+4%" },
            { dept: "Science", q1: "82%", q2: "80%", trend: "-2%" },
            { dept: "Language Arts", q1: "88%", q2: "90%", trend: "+2%" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "student-progress") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Student Report Cards & Progress"
          description="Granular student records, subject grades, and trend charts."
          searchPlaceholder="Search students (ID/Name)..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "grade", placeholder: "Grade", options: [{value: "g10", label: "Grade 10"}] },
            { key: "status", placeholder: "Academic Standing", options: [{value: "good", label: "Good Standing"}, {value: "probation", label: "Probation"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "student", label: "Student" },
            { key: "gpa", label: "Current GPA" },
            { key: "credits", label: "Credits Earned" },
            { key: "standing", label: "Academic Standing", render: (r) => <StatusBadge status={r.standing} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Report Card</Button> }
          ]}
          data={[
            { student: "Alex Mercer", gpa: "3.8", credits: "14", standing: "Active" },
            { student: "Sarah Jenkins", gpa: "2.1", credits: "10", standing: "Under Review" },
            { student: "David Chen", gpa: "3.5", credits: "14", standing: "Active" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "performance-tracking") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Performance & Benchmark Tracking"
          description="Cohort benchmarks, standardized exam percentiles, and SLA metrics."
          searchPlaceholder="Search exams..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "exam", label: "Assessment / Benchmark" },
            { key: "cohort", label: "Target Cohort" },
            { key: "average", label: "Class Average" },
            { key: "percentile", label: "National Percentile" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Results</Button> }
          ]}
          data={[
            { exam: "State Math Benchmark Test", cohort: "Grade 10", average: "84%", percentile: "78th" },
            { exam: "Science Advanced Placement", cohort: "Grade 11", average: "72%", percentile: "64th" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "intervention-tracking") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Intervention & Support Tracking"
          description="Targeted support plans, remedial assignments, and progress logs for at-risk students."
          searchPlaceholder="Search support plans..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "status", placeholder: "Status", options: [{value: "active", label: "Active"}, {value: "resolved", label: "Resolved"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "student", label: "Student" },
            { key: "reason", label: "Flagged Reason" },
            { key: "intervention", label: "Active Intervention" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Log Meeting</Button> }
          ]}
          data={[
            { student: "Sarah Jenkins", reason: "Failing Math Mid-Term", intervention: "After-school Math Tutoring", status: "Active" },
            { student: "David Chen", reason: "Attendance < 80%", intervention: "Counseling & Parent Meeting", status: "Resolved" },
          ]}
        />
      </div>
    );
  }

  return null;
}
