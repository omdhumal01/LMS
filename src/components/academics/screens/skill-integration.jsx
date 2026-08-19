"use client";

import * as React from "react";
import {
  Award, Target, Brain, Lightbulb, Users, BarChart3, CheckCircle2, TrendingUp, Search, Filter, Plus
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";

export function SkillIntegrationScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Mapped Skills" value="16" description="Active competency frameworks" icon={Target} />
          <AcademicsKPICard title="Integration Rate" value="94%" description="Subjects with skill rubrics" icon={Award} trend="On track" trendUp={true} />
          <AcademicsKPICard title="Critical Thinking" value="82%" description="Avg student score" icon={Brain} trend="+5% this year" trendUp={true} />
          <AcademicsKPICard title="Collaboration" value="88%" description="Avg student score" icon={Users} />
        </div>

        <AcademicsDataTable 
          title="Skill Integration Matrix"
          description="High-level overview of competency integration by department."
          searchPlaceholder="Search departments..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "dept", label: "Department" },
            { key: "skills", label: "Targeted Skills" },
            { key: "activities", label: "Embedded Activities" },
            { key: "score", label: "Avg Competency Score", render: (r) => <span className="font-semibold text-emerald-600">{r.score}</span> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Matrix</Button> }
          ]}
          data={[
            { dept: "Science", skills: "Critical Thinking, Problem Solving", activities: "24", score: "85%" },
            { dept: "Humanities", skills: "Communication, Empathy", activities: "32", score: "88%" },
            { dept: "Arts", skills: "Creativity, Collaboration", activities: "18", score: "92%" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "skill-framework") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="21st Century Skills Framework"
          description="Critical thinking, communication, collaboration, and creativity."
          searchPlaceholder="Search frameworks..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> Add Skill</Button>}
          columns={[
            { key: "skill", label: "Skill / Competency" },
            { key: "category", label: "Category" },
            { key: "levels", label: "Proficiency Levels" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Edit Rubric</Button> }
          ]}
          data={[
            { skill: "Critical Thinking", category: "Cognitive", levels: "4 (Novice to Expert)", status: "Active" },
            { skill: "Digital Literacy", category: "Technical", levels: "3 (Basic to Advanced)", status: "Active" },
            { skill: "Cross-cultural Collaboration", category: "Interpersonal", levels: "4 (Novice to Expert)", status: "Under Review" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "skill-mapping") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Cross-Curricular Skill Mapping"
          description="Competency rubrics mapped directly to subject lessons and units."
          searchPlaceholder="Search mappings..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "grade", placeholder: "Grade", options: [{value: "g10", label: "Grade 10"}] },
            { key: "subject", placeholder: "Subject", options: [{value: "math", label: "Math"}, {value: "sci", label: "Science"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "subject", label: "Subject / Unit" },
            { key: "skill", label: "Mapped Skill" },
            { key: "weight", label: "Evaluation Weight" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Manage</Button> }
          ]}
          data={[
            { subject: "Physics (Unit 3)", skill: "Problem Solving", weight: "20% of Grade", status: "Published" },
            { subject: "History (Unit 1)", skill: "Critical Analysis", weight: "30% of Grade", status: "Published" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "activity-integration") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Embedded Skill Activities"
          description="Skill-building rubrics embedded inside everyday classroom tasks."
          searchPlaceholder="Search activities..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "activity", label: "Activity Name" },
            { key: "subject", label: "Subject Context" },
            { key: "skill", label: "Target Skill" },
            { key: "teacher", label: "Teacher" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Task</Button> }
          ]}
          data={[
            { activity: "Group Debate: Climate Policy", subject: "Science / Social Studies", skill: "Communication & Collaboration", teacher: "Dr. Sharma" },
            { activity: "Data Analysis Project", subject: "Math", skill: "Critical Thinking", teacher: "Ms. Johnson" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "skill-progress") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Student Skill Portfolios"
          description="Student competency portfolios, spider charts, and skill badge achievements."
          searchPlaceholder="Search students..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button variant="outline" size="sm"><BarChart3 className="mr-2 size-4" /> Export Analytics</Button>}
          columns={[
            { key: "student", label: "Student" },
            { key: "grade", label: "Grade" },
            { key: "topSkill", label: "Strongest Skill" },
            { key: "badges", label: "Badges Earned" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Portfolio</Button> }
          ]}
          data={[
            { student: "Alex Mercer", grade: "Grade 10", topSkill: "Digital Literacy", badges: "4" },
            { student: "Sarah Jenkins", grade: "Grade 11", topSkill: "Critical Thinking", badges: "7" },
          ]}
        />
      </div>
    );
  }

  return null;
}
