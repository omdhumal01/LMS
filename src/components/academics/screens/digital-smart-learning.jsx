"use client";

import * as React from "react";
import {
  Laptop, Video, Activity, Users, FileText, MonitorPlay, Wifi, BarChart3, Plus
} from "lucide-react";
import { AcademicsKPICard } from "../ui/academics-kpi-card";
import { AcademicsDataTable } from "../ui/academics-data-table";
import { StatusBadge } from "../ui/status-badge";
import { Button } from "@/components/ui/button";

export function DigitalSmartLearningScreen({ screen }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState({});
  
  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AcademicsKPICard title="Digital Classrooms" value="42" description="Fully equipped rooms" icon={MonitorPlay} trend="95% online" trendUp={true} />
          <AcademicsKPICard title="Active Resources" value="1,240" description="Videos, simulations, docs" icon={FileText} trend="+120 this month" trendUp={true} />
          <AcademicsKPICard title="Daily E-Learning" value="85%" description="Student participation" icon={Activity} />
          <AcademicsKPICard title="Teacher Usage" value="92%" description="Adoption rate" icon={Users} trend="Target reached" trendUp={true} />
        </div>

        <AcademicsDataTable 
          title="Digital Learning Usage by Grade"
          description="Aggregated statistics of digital tool adoption across the institution."
          searchPlaceholder="Search grades..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "grade", label: "Grade / Section" },
            { key: "resources", label: "Resources Accessed" },
            { key: "hours", label: "Avg E-Learning Hours" },
            { key: "status", label: "Adoption Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Analytics</Button> }
          ]}
          data={[
            { grade: "Grade 10", resources: "8,450", hours: "12 hrs/week", status: "Active" },
            { grade: "Grade 11", resources: "6,200", hours: "14 hrs/week", status: "Active" },
            { grade: "Grade 12", resources: "9,100", hours: "16 hrs/week", status: "Active" },
            { grade: "Grade 9", resources: "3,100", hours: "6 hrs/week", status: "Under Review" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "digital-resources") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Digital Resource Library"
          description="Interactive simulations, eBooks, 3D models, and video lessons."
          searchPlaceholder="Search resources..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "type", placeholder: "Format", options: [{value: "video", label: "Video"}, {value: "sim", label: "Simulation"}] },
            { key: "status", placeholder: "Status", options: [{value: "pub", label: "Published"}, {value: "draft", label: "Draft"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          actionButton={<Button size="sm"><Plus className="mr-2 size-4" /> Upload Resource</Button>}
          columns={[
            { key: "name", label: "Resource Name" },
            { key: "format", label: "Format", render: (r) => (
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                {r.format === 'Video' ? <Video className="size-3" /> : <Laptop className="size-3" />}
                {r.format}
              </span>
            )},
            { key: "subject", label: "Subject" },
            { key: "views", label: "Total Views" },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Manage</Button> }
          ]}
          data={[
            { name: "Cellular Respiration 3D", format: "Simulation", subject: "Biology", views: "1,245", status: "Published" },
            { name: "Algebra Basics Part 1", format: "Video", subject: "Mathematics", views: "3,400", status: "Published" },
            { name: "World War II Timeline", format: "Interactive", subject: "History", views: "0", status: "Draft" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "smart-classroom") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Smart Classroom Hardware Integration"
          description="Monitor interactive panels, IoT devices, and connectivity."
          searchPlaceholder="Search classrooms..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          filters={[
            { key: "status", placeholder: "Status", options: [{value: "online", label: "Online"}, {value: "offline", label: "Offline"}] },
          ]}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          columns={[
            { key: "room", label: "Classroom" },
            { key: "panel", label: "Smart Panel" },
            { key: "network", label: "Network", render: (r) => (
              <span className={`flex items-center gap-1.5 text-xs font-semibold ${r.network === 'Online' ? 'text-emerald-600' : 'text-red-600'}`}>
                <Wifi className="size-3" /> {r.network}
              </span>
            )},
            { key: "usage", label: "Today's Usage" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Diagnostics</Button> }
          ]}
          data={[
            { room: "Room 101 (Physics Lab)", panel: "Promethean v6", network: "Online", usage: "4 hrs 15 mins" },
            { room: "Room 102 (Math)", panel: "Promethean v6", network: "Offline", usage: "0 hrs 0 mins" },
            { room: "Room 103 (English)", panel: "Samsung Flip", network: "Online", usage: "2 hrs 30 mins" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "e-learning-activities") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="E-Learning Activities"
          description="Self-paced quizzes, interactive modules, and gamified tasks."
          searchPlaceholder="Search activities..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          columns={[
            { key: "activity", label: "Activity Name" },
            { key: "subject", label: "Subject" },
            { key: "assignedTo", label: "Assigned To" },
            { key: "completion", label: "Completion Rate", render: (r) => <span className="font-semibold text-blue-600">{r.completion}</span> },
            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">View Report</Button> }
          ]}
          data={[
            { activity: "Weekly Math Challenge", subject: "Mathematics", assignedTo: "Grade 10", completion: "92%", status: "Active" },
            { activity: "Grammar Quiz 4", subject: "English", assignedTo: "Grade 9", completion: "45%", status: "Active" },
            { activity: "Science Virtual Lab", subject: "Physics", assignedTo: "Grade 11", completion: "100%", status: "Archived" },
          ]}
        />
      </div>
    );
  }

  if (screen.id === "usage-analytics") {
    return (
      <div className="space-y-4">
        <AcademicsDataTable
          title="Telemetry & Engagement Analytics"
          description="Telemetry on student engagement and time spent on digital aids."
          searchPlaceholder="Search students or cohorts..."
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          actionButton={<Button variant="outline" size="sm"><BarChart3 className="mr-2 size-4" /> Generate Report</Button>}
          columns={[
            { key: "cohort", label: "Cohort / Student" },
            { key: "logins", label: "Weekly Logins" },
            { key: "time", label: "Time Spent" },
            { key: "engagement", label: "Engagement Score" },
            { key: "actions", label: "Actions", align: "right", render: () => <Button variant="ghost" size="sm">Details</Button> }
          ]}
          data={[
            { cohort: "Grade 10-A", logins: "245", time: "120 hrs", engagement: "High (88%)" },
            { cohort: "Grade 11-B", logins: "180", time: "95 hrs", engagement: "Medium (72%)" },
            { cohort: "Grade 12-A", logins: "310", time: "150 hrs", engagement: "Very High (94%)" },
          ]}
        />
      </div>
    );
  }

  return null;
}
