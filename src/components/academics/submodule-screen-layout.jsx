"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  Filter,
  Layers,
  Plus,
  Search,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { ICON_MAP } from "@/lib/academics-learning-config";

export function SubmoduleScreenLayout({ submodule }) {
  const [activeScreenId, setActiveScreenId] = React.useState(
    submodule.screens[0]?.id || "overview"
  );

  const Icon = (submodule.iconName && ICON_MAP[submodule.iconName]) || BookOpen;

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Top Breadcrumb / Back Link */}
      <div>
        <Link
          href="/academics-learning"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Academics & Learning</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b pb-5">
        <div className="flex items-start gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold tracking-tight text-foreground">
                {submodule.name}
              </h1>
              <Badge variant="outline" className="text-[10px] font-semibold tracking-wider uppercase">
                {submodule.categoryName}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {submodule.description}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-8 gap-1.5 text-xs">
            <Download className="size-3.5" />
            Export Data
          </Button>
          <Button size="sm" className="h-8 gap-1.5 text-xs">
            <Plus className="size-3.5" />
            New Item
          </Button>
        </div>
      </div>

      {/* Screen Navigation Tabs */}
      <Tabs
        value={activeScreenId}
        onValueChange={setActiveScreenId}
        className="w-full space-y-5"
      >
        <div className="border-b">
          <TabsList className="h-9 bg-transparent p-0 gap-1">
            {submodule.screens.map((screen) => (
              <TabsTrigger
                key={screen.id}
                value={screen.id}
                className="h-9 rounded-none border-b-2 border-transparent px-3 text-xs font-medium data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                {screen.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {/* Screen Contents */}
        {submodule.screens.map((screen) => (
          <TabsContent key={screen.id} value={screen.id} className="m-0 focus-visible:outline-none">
            {submodule.slug === "curriculum-planning-structuring" ? (
              <CurriculumPlanningDemoScreen screen={screen} />
            ) : (
              <GenericScreenContent submodule={submodule} screen={screen} />
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

// Rich screen demo specifically for Curriculum Planning & Structuring
function CurriculumPlanningDemoScreen({ screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Active Curricula</span>
              <BookOpen className="size-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold">14</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Across 8 departments</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Competencies Mapped</span>
              <Target className="size-4 text-emerald-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">94.2%</div>
            <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Aligned to national framework</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Review Cycles Due</span>
              <Clock className="size-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">3</div>
            <p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">Next review in 12 days</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Approved Templates</span>
              <CheckCircle2 className="size-4 text-blue-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">28</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Standardized departmental formats</p>
          </Card>
        </div>

        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Active Curriculum Frameworks</CardTitle>
            <CardDescription className="text-xs">Current academic session curriculum blueprints and revision statuses.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Framework Code</TableHead>
                  <TableHead className="text-xs">Grade / Level</TableHead>
                  <TableHead className="text-xs">Department</TableHead>
                  <TableHead className="text-xs">Total Units</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs">Last Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { code: "CUR-STEM-101", level: "Grade 10", dept: "Science & Math", units: 12, status: "Active", updated: "2 days ago" },
                  { code: "CUR-HUM-202", level: "Grade 11", dept: "Humanities", units: 8, status: "Under Review", updated: "Yesterday" },
                  { code: "CUR-CS-301", level: "Grade 12", dept: "Computer Science", units: 15, status: "Active", updated: "Last week" },
                  { code: "CUR-LANG-104", level: "Grade 9", dept: "Languages", units: 10, status: "Approved", updated: "3 days ago" },
                ].map((item) => (
                  <TableRow key={item.code}>
                    <TableCell className="text-xs font-semibold">{item.code}</TableCell>
                    <TableCell className="text-xs">{item.level}</TableCell>
                    <TableCell className="text-xs">{item.dept}</TableCell>
                    <TableCell className="text-xs">{item.units} Units</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={item.status === "Active" ? "default" : "secondary"} className="text-[10px]">
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.updated}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "curriculum-planning") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
              <Input placeholder="Search planning roadmaps..." className="h-8 pl-8 text-xs" />
            </div>
            <Button variant="outline" size="sm" className="h-8 gap-1 text-xs">
              <Filter className="size-3" />
              Filter
            </Button>
          </div>
          <Button size="sm" className="h-8 gap-1 text-xs">
            <Plus className="size-3" />
            Create Academic Plan
          </Button>
        </div>

        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Annual Curriculum Roadmaps (2026-2027)</CardTitle>
            <CardDescription className="text-xs">Pacing calendars and timeline distribution for all academic tiers.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {[
              { term: "Term 1 (Autumn)", target: "Foundational Concepts & Diagnostic Assessments", progress: 85, lead: "Dr. Sarah Chen" },
              { term: "Term 2 (Winter)", target: "Core Competency Mastery & Mid-term Evaluations", progress: 40, lead: "Prof. Alan Vance" },
              { term: "Term 3 (Spring)", target: "Applied Projects & Capstone Submissions", progress: 10, lead: "Dr. Maya Patel" },
            ].map((p, idx) => (
              <div key={idx} className="flex flex-col gap-2 rounded-lg border p-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-foreground">{p.term}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{p.target}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-xs font-medium">{p.progress}% Complete</span>
                    <p className="text-[10px] text-muted-foreground">Lead: {p.lead}</p>
                  </div>
                  <Badge variant="outline" className="text-[10px]">On Track</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "curriculum-structure") {
    return (
      <div className="space-y-4">
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Curriculum Structure & Module Tree</CardTitle>
            <CardDescription className="text-xs">Hierarchical arrangement of courses, core units, learning modules, and credit allotments.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {[
              { module: "Module 1: Mathematical Foundations & Algorithms", units: 4, hours: "36 Hours", credits: "4.0 Credits" },
              { module: "Module 2: Experimental Physics & Laboratory Safety", units: 6, hours: "48 Hours", credits: "5.0 Credits" },
              { module: "Module 3: Advanced Rhetoric & Academic Writing", units: 3, hours: "24 Hours", credits: "3.0 Credits" },
              { module: "Module 4: Computational Thinking & Data Structures", units: 5, hours: "40 Hours", credits: "4.5 Credits" },
            ].map((m, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-lg border bg-card p-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-7 items-center justify-center rounded bg-primary/10 text-primary text-xs font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold">{m.module}</h4>
                    <p className="text-[11px] text-muted-foreground">{m.units} Units • {m.hours}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="text-[10px] font-medium">{m.credits}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "curriculum-mapping") {
    return (
      <div className="space-y-4">
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Standard & Outcome Competency Matrix</CardTitle>
            <CardDescription className="text-xs">Mapping of syllabus learning outcomes against institutional accreditation standards.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Competency Area</TableHead>
                  <TableHead className="text-xs">Target Standard</TableHead>
                  <TableHead className="text-xs">Mapped Modules</TableHead>
                  <TableHead className="text-xs">Taxonomy Level</TableHead>
                  <TableHead className="text-xs">Compliance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { area: "Quantitative Reasoning", standard: "STD-MATH-01", modules: "3 Modules", level: "Application & Analysis", compliance: "100%" },
                  { area: "Critical Inquiry", standard: "STD-HUM-04", modules: "4 Modules", level: "Evaluation", compliance: "95%" },
                  { area: "Digital Literacy", standard: "STD-TECH-02", modules: "5 Modules", level: "Creation", compliance: "100%" },
                  { area: "Ethical Leadership", standard: "STD-GOV-03", modules: "2 Modules", level: "Comprehension", compliance: "90%" },
                ].map((c, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{c.area}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{c.standard}</TableCell>
                    <TableCell className="text-xs">{c.modules}</TableCell>
                    <TableCell className="text-xs">{c.level}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant="outline" className="text-[10px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30">
                        {c.compliance} Mapped
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "templates") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Standard Syllabus Master Template", type: "Document", size: "124 KB", desc: "Standardized course syllabus layout with grading criteria." },
            { title: "Unit Plan & Pacing Rubric", type: "Spreadsheet", size: "86 KB", desc: "Week-by-week lesson timeline and outcome milestone matrix." },
            { title: "Competency Mapping Framework", type: "Matrix", size: "210 KB", desc: "Cross-disciplinary standard alignment sheet." },
            { title: "Laboratory Practical Blueprint", type: "Document", size: "95 KB", desc: "Safety checklist and experiment pacing format." },
            { title: "Interdisciplinary Project Rubric", type: "Template", size: "140 KB", desc: "Integrated grading schema for multi-subject initiatives." },
          ].map((tmpl, idx) => (
            <Card key={idx} className="p-4 flex flex-col justify-between hover:border-primary/40 transition-colors">
              <div>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-[10px]">{tmpl.type}</Badge>
                  <span className="text-[11px] text-muted-foreground">{tmpl.size}</span>
                </div>
                <h4 className="mt-2 text-xs font-semibold">{tmpl.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{tmpl.desc}</p>
              </div>
              <div className="mt-4 flex items-center justify-end">
                <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5">
                  <Download className="size-3" />
                  Download
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return <GenericScreenContent submodule={{ name: "Curriculum Planning & Structuring", categoryName: "CURRICULUM" }} screen={screen} />;
}

// Generic structured screen content for other submodules
function GenericScreenContent({ submodule, screen }) {
  return (
    <div className="space-y-6">
      {/* Top Banner / Description */}
      <div className="rounded-lg border bg-muted/20 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-foreground">{screen.name}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {screen.description || `Manage and view ${screen.name.toLowerCase()} operations for ${submodule.name}.`}
            </p>
          </div>
          <Badge variant="outline" className="text-[10px]">
            {submodule.categoryName}
          </Badge>
        </div>
      </div>

      {/* Screen Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <span className="text-xs font-medium text-muted-foreground">Total Records</span>
          <div className="mt-1.5 text-2xl font-bold">24</div>
          <p className="mt-1 text-[11px] text-muted-foreground">Active in current term</p>
        </Card>
        <Card className="p-4">
          <span className="text-xs font-medium text-muted-foreground">Operational Status</span>
          <div className="mt-1.5 text-2xl font-bold text-emerald-600 dark:text-emerald-400">Healthy</div>
          <p className="mt-1 text-[11px] text-muted-foreground">All systems synced</p>
        </Card>
        <Card className="p-4">
          <span className="text-xs font-medium text-muted-foreground">Pending Actions</span>
          <div className="mt-1.5 text-2xl font-bold">0</div>
          <p className="mt-1 text-[11px] text-muted-foreground">Up to date</p>
        </Card>
      </div>

      {/* Screen Data Table / Details */}
      <Card>
        <CardHeader className="p-4 pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-sm font-semibold">{screen.name} Overview</CardTitle>
              <CardDescription className="text-xs">Configured records and activity logs for {screen.name.toLowerCase()}.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" className="h-7 text-xs gap-1">
                <Filter className="size-3" />
                Filter
              </Button>
              <Button size="sm" className="h-7 text-xs gap-1">
                <Plus className="size-3" />
                Add Record
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">ID / Reference</TableHead>
                <TableHead className="text-xs">Title / Item</TableHead>
                <TableHead className="text-xs">Category</TableHead>
                <TableHead className="text-xs">Status</TableHead>
                <TableHead className="text-xs">Last Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { ref: `REC-${screen.id.slice(0, 4).toUpperCase()}-01`, title: `${screen.name} Initial Configuration`, cat: submodule.categoryName, status: "Active", time: "Today" },
                { ref: `REC-${screen.id.slice(0, 4).toUpperCase()}-02`, title: `Term Master Data Sync`, cat: submodule.categoryName, status: "Synchronized", time: "Yesterday" },
                { ref: `REC-${screen.id.slice(0, 4).toUpperCase()}-03`, title: `Quality & Compliance Validation`, cat: submodule.categoryName, status: "Verified", time: "3 days ago" },
              ].map((row, idx) => (
                <TableRow key={idx}>
                  <TableCell className="text-xs font-mono text-muted-foreground">{row.ref}</TableCell>
                  <TableCell className="text-xs font-medium">{row.title}</TableCell>
                  <TableCell className="text-xs">{row.cat}</TableCell>
                  <TableCell className="text-xs">
                    <Badge variant="outline" className="text-[10px]">
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{row.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
