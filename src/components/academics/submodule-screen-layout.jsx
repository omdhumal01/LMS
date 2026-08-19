"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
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
  BarChart3,
  TrendingUp,
  Award,
  Brain,
  Lightbulb,
  FileEdit,
  Laptop,
  UserCheck,
  Microscope,
  Activity,
  BookmarkCheck,
  FlaskConical,
  Presentation,
  MoreVertical,
  Archive,
  History,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ICON_MAP } from "@/lib/academics-learning-config";

import { CurriculumPlanningScreen } from "./screens/curriculum-planning";
import { AcademicCalendarScreen } from "./screens/academic-calendar";
import { CurriculumEnrichmentScreen } from "./screens/curriculum-enrichment";
import { LessonDeliveryScreen } from "./screens/lesson-delivery";
import { SubjectSpecificActivitiesScreen } from "./screens/subject-specific-activities";
import { AcademicContentCreationScreen } from "./screens/academic-content-creation";
import { AcademicInnovationScreen } from "./screens/academic-innovation";
import { DigitalSmartLearningScreen } from "./screens/digital-smart-learning";
import { PersonalizedLearningScreen } from "./screens/personalized-learning";
import { SkillIntegrationScreen } from "./screens/skill-integration";
import { ResearchKnowledgeScreen } from "./screens/research-knowledge";
import { MonitoringLearningProgressScreen } from "./screens/monitoring-learning-progress";

export function SubmoduleScreenLayout({ submodule }) {
  return (
    <React.Suspense fallback={<div className="flex-1 p-6 flex items-center justify-center text-sm text-muted-foreground">Loading...</div>}>
      <SubmoduleScreenContent submodule={submodule} />
    </React.Suspense>
  );
}

function SubmoduleScreenContent({ submodule }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const tabParam = searchParams.get("tab");
  const defaultTab = submodule.screens[0]?.id || "overview";
  const activeScreenId = submodule.screens.some(s => s.id === tabParam) ? tabParam : defaultTab;

  const handleTabChange = (val) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", val);
    router.push(`${pathname}?${params.toString()}`);
  };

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

        {/* Contextual Action Buttons */}
        {submodule.slug === "curriculum-planning-structuring" && (
          <div className="flex items-center gap-2">
            <Button size="sm" className="h-8 text-xs bg-amber-100 text-amber-700 hover:bg-amber-200 hover:text-amber-800 border border-amber-200">
              <CheckCircle2 className="mr-1.5 size-3.5" />
              Review Queue
              <Badge className="ml-1.5 rounded-full bg-amber-500 text-[9px] text-white px-1.5 py-0 h-4 min-w-4 flex items-center justify-center">3</Badge>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="h-8 w-8"><MoreVertical className="size-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem><Archive className="mr-2 size-3.5" /> View Archived</DropdownMenuItem>
                <DropdownMenuItem><History className="mr-2 size-3.5" /> View Version History</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      {/* Screen Navigation Tabs */}
      <Tabs
        value={activeScreenId}
        onValueChange={handleTabChange}
        className="w-full space-y-5"
      >
        <div className="border-b">
          <TabsList className="h-9 bg-transparent p-0 gap-1">
            {submodule.screens.map((screen) => (
              <TabsTrigger
                key={screen.id}
                value={screen.id}
                className="h-9 rounded-none border-b-2 border-transparent px-3 text-xs font-medium data-[active]:border-primary data-[active]:bg-transparent data-[active]:text-primary data-[active]:shadow-none hover:text-primary transition-colors"
              >
                {screen.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {submodule.screens.map((screen) => (
          <TabsContent key={screen.id} value={screen.id} className="m-0 focus-visible:outline-none">
            {getScreenContent(submodule, screen)}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function getScreenContent(submodule, screen) {
  if (submodule.slug === "curriculum-planning-structuring") {
    return <CurriculumPlanningScreen screen={screen} />;
  }
  if (submodule.slug === "academic-calendar-execution") {
    return <AcademicCalendarScreen screen={screen} />;
  }
  if (submodule.slug === "curriculum-enrichment-reading") {
    return <CurriculumEnrichmentScreen screen={screen} />;
  }
  if (submodule.slug === "lesson-delivery-classroom-teaching") {
    return <LessonDeliveryScreen screen={screen} />;
  }
  if (submodule.slug === "subject-specific-academic-activities") {
    return <SubjectSpecificActivitiesScreen screen={screen} />;
  }
  if (submodule.slug === "academic-content-creation") {
    return <AcademicContentCreationScreen screen={screen} />;
  }
  if (submodule.slug === "academic-innovation-experimentation" || submodule.slug === "academic-innovation-pedagogy") {
    return <AcademicInnovationScreen screen={screen} />;
  }
  if (submodule.slug === "digital-smart-learning") {
    return <DigitalSmartLearningScreen screen={screen} />;
  }
  if (submodule.slug === "personalized-differentiated-learning") {
    return <PersonalizedLearningScreen screen={screen} />;
  }
  if (submodule.slug === "skill-integration-academics") {
    return <SkillIntegrationScreen screen={screen} />;
  }
  if (submodule.slug === "research-knowledge-building" || submodule.slug === "research-knowledge-creation") {
    return <ResearchKnowledgeScreen screen={screen} />;
  }
  if (submodule.slug === "monitoring-learning-progress") {
    return <MonitoringLearningProgressScreen screen={screen} />;
  }

  // Fallback for submodules not yet individually extracted
  return <GenericScreenContent submodule={submodule} screen={screen} />;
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

// ─── Academic Calendar Execution ──────────────────────────────────────────────
function AcademicCalendarContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Total Events</span>
              <Calendar className="size-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold">48</div>
            <p className="mt-1 text-[11px] text-muted-foreground">This academic year</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Completed</span>
              <CheckCircle2 className="size-4 text-emerald-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">32</div>
            <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">66.7% completion</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Upcoming</span>
              <Clock className="size-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">12</div>
            <p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">Next 30 days</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Working Days</span>
              <Layers className="size-4 text-blue-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">184</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Scheduled out of 200</p>
          </Card>
        </div>

        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Calendar Milestone Tracker</CardTitle>
            <CardDescription className="text-xs">Scheduled vs completed academic milestones.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Milestone</TableHead>
                  <TableHead className="text-xs">Planned Date</TableHead>
                  <TableHead className="text-xs">Actual Date</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs">Department</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { milestone: "Term 1 Start", planned: "01 Sep 2025", actual: "01 Sep 2025", status: "Completed", dept: "All" },
                  { milestone: "Mid-Term Exams", planned: "15 Oct 2025", actual: "18 Oct 2025", status: "Delayed", dept: "All" },
                  { milestone: "Term 2 Start", planned: "02 Nov 2025", actual: "03 Nov 2025", status: "Delayed", dept: "All" },
                  { milestone: "Science Fair", planned: "20 Jan 2026", actual: "22 Jan 2026", status: "Completed", dept: "Science" },
                  { milestone: "Annual Day", planned: "15 Feb 2026", actual: "—", status: "Upcoming", dept: "All" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.milestone}</TableCell>
                    <TableCell className="text-xs">{row.planned}</TableCell>
                    <TableCell className="text-xs">{row.actual}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.status === "Completed" ? "default" : row.status === "Delayed" ? "secondary" : "outline"} className="text-[10px]">{row.status}</Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{row.dept}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "academic-calendar") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Total Working Days</span>
            <div className="mt-1.5 text-2xl font-bold">184</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Out of 220 calendar days</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Holidays</span>
            <div className="mt-1.5 text-2xl font-bold">24</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Including weekends</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Exam Days</span>
            <div className="mt-1.5 text-2xl font-bold">12</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Mid-term and final</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Academic Session Calendar</CardTitle>
            <CardDescription className="text-xs">Term-wise working days and break schedule.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {[
              { term: "Term 1 (Autumn)", start: "01 Sep 2025", end: "15 Dec 2025", days: 78, breaks: "2" },
              { term: "Term 2 (Winter)", start: "02 Jan 2026", end: "15 Apr 2026", days: 82, breaks: "1" },
              { term: "Term 3 (Spring)", start: "20 Apr 2026", end: "30 Jun 2026", days: 24, breaks: "0" },
            ].map((t, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-lg border p-3.5">
                <div>
                  <h4 className="text-xs font-semibold">{t.term}</h4>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{t.start} — {t.end}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-medium">{t.days} days</span>
                  <Badge variant="outline" className="text-[10px]">{t.breaks} breaks</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "schedule-activities") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Weekly Periods</span>
            <div className="mt-1.5 text-2xl font-bold">36</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Per class section</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Activity Slots</span>
            <div className="mt-1.5 text-2xl font-bold">8</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Sports, arts, clubs</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Free Slots</span>
            <div className="mt-1.5 text-2xl font-bold">4</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Per weekly timetable</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Weekly Timetable Overview</CardTitle>
            <CardDescription className="text-xs">Academic sessions and extracurricular slots.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Day</TableHead>
                  <TableHead className="text-xs">Periods</TableHead>
                  <TableHead className="text-xs">Activities</TableHead>
                  <TableHead className="text-xs">Free Slots</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { day: "Monday", periods: 6, activities: "2 sports, 1 club", free: 1, status: "Active" },
                  { day: "Tuesday", periods: 7, activities: "1 music, 1 art", free: 0, status: "Active" },
                  { day: "Wednesday", periods: 6, activities: "2 labs", free: 2, status: "Active" },
                  { day: "Thursday", periods: 7, activities: "1 debate, 1 drama", free: 0, status: "Active" },
                  { day: "Friday", periods: 5, activities: "1 assembly", free: 1, status: "Active" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.day}</TableCell>
                    <TableCell className="text-xs">{row.periods}</TableCell>
                    <TableCell className="text-xs">{row.activities}</TableCell>
                    <TableCell className="text-xs">{row.free}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant="default" className="text-[10px]">{row.status}</Badge>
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

  if (screen.id === "calendar-events") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Exams</span>
            <div className="mt-1.5 text-2xl font-bold">8</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Scheduled</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Holidays</span>
            <div className="mt-1.5 text-2xl font-bold">12</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Public & regional</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Workshops</span>
            <div className="mt-1.5 text-2xl font-bold">6</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Faculty development</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Review Milestones</span>
            <div className="mt-1.5 text-2xl font-bold">4</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Curriculum reviews</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Upcoming Events</CardTitle>
            <CardDescription className="text-xs">Key exams, holidays, workshops, and milestones.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Event</TableHead>
                  <TableHead className="text-xs">Type</TableHead>
                  <TableHead className="text-xs">Date</TableHead>
                  <TableHead className="text-xs">Venue</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { event: "Mid-Term Examinations", type: "Exam", date: "15 Oct 2025", venue: "All Classrooms", status: "Completed" },
                  { event: "Diwali Break", type: "Holiday", date: "20 Oct 2025", venue: "—", status: "Completed" },
                  { event: "Science Workshop", type: "Workshop", date: "05 Nov 2025", venue: "Lab Block A", status: "Completed" },
                  { event: "Annual Sports Day", type: "Event", date: "20 Jan 2026", venue: "Sports Complex", status: "Upcoming" },
                  { event: "Curriculum Review", type: "Milestone", date: "15 Feb 2026", venue: "Conference Hall", status: "Upcoming" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.event}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.date}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{row.venue}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.status === "Completed" ? "default" : "outline"} className="text-[10px]">{row.status}</Badge>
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

  if (screen.id === "execution-tracking") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Syllabus Progress</span>
            <div className="mt-1.5 text-2xl font-bold">78%</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Against planned pace</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Behind Schedule</span>
            <div className="mt-1.5 text-2xl font-bold text-amber-600">3</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Subjects need catch-up</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">On Track</span>
            <div className="mt-1.5 text-2xl font-bold text-emerald-600">9</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Subjects pacing well</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Pacing vs Planned Dates</CardTitle>
            <CardDescription className="text-xs">Subject-wise syllabus progress against calendar dates.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Subject</TableHead>
                  <TableHead className="text-xs">Planned %</TableHead>
                  <TableHead className="text-xs">Actual %</TableHead>
                  <TableHead className="text-xs">Variance</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { subject: "Mathematics", planned: 80, actual: 85, variance: "+5%", status: "Ahead" },
                  { subject: "Physics", planned: 75, actual: 70, variance: "-5%", status: "Behind" },
                  { subject: "Computer Science", planned: 80, actual: 82, variance: "+2%", status: "Ahead" },
                  { subject: "English", planned: 70, actual: 65, variance: "-5%", status: "Behind" },
                  { subject: "History", planned: 60, actual: 62, variance: "+2%", status: "Ahead" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.planned}%</TableCell>
                    <TableCell className="text-xs">{row.actual}%</TableCell>
                    <TableCell className="text-xs">{row.variance}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.status === "Ahead" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge>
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

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Curriculum Enrichment & Reading ──────────────────────────────────────────
function CurriculumEnrichmentContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Reading Programs</span>
              <BookmarkCheck className="size-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold">6</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Active initiatives</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Participation</span>
              <Users className="size-4 text-emerald-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">84%</div>
            <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Student engagement</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Books Read</span>
              <BookOpen className="size-4 text-blue-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">1,245</div>
            <p className="mt-1 text-[11px] text-muted-foreground">This semester</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Enrichment Hours</span>
              <Clock className="size-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">320</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Club & activity hours</p>
          </Card>
        </div>

        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Reading & Enrichment Participation</CardTitle>
            <CardDescription className="text-xs">Student participation across reading programs and enrichment activities.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Program / Activity</TableHead>
                  <TableHead className="text-xs">Type</TableHead>
                  <TableHead className="text-xs">Participants</TableHead>
                  <TableHead className="text-xs">Completion</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { name: "Summer Reading Challenge", type: "Reading", participants: 320, completion: "92%", status: "Active" },
                  { name: "Debate Circle", type: "Enrichment", participants: 45, completion: "88%", status: "Active" },
                  { name: "Creative Writing Workshop", type: "Enrichment", participants: 68, completion: "75%", status: "Active" },
                  { name: "Book Club - Grade 9", type: "Reading", participants: 28, completion: "100%", status: "Completed" },
                  { name: "Science Literature Review", type: "Reading", participants: 52, completion: "60%", status: "In Progress" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.name}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.participants}</TableCell>
                    <TableCell className="text-xs">{row.completion}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.status === "Active" || row.status === "Completed" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge>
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

  if (screen.id === "reading-programs") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Active Programs</span>
            <div className="mt-1.5 text-2xl font-bold">6</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Across all grades</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Books in Library</span>
            <div className="mt-1.5 text-2xl font-bold">12,400</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Digital + physical</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Reading Level</span>
            <div className="mt-1.5 text-2xl font-bold">B2</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Average grade level</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Reading Programs & Levels</CardTitle>
            <CardDescription className="text-xs">Curated reading lists and leveled reading programs.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Program</TableHead>
                  <TableHead className="text-xs">Grade</TableHead>
                  <TableHead className="text-xs">Level</TableHead>
                  <TableHead className="text-xs">Books</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { program: "Summer Reading Challenge", grade: "6-8", level: "B1-B2", books: 24, status: "Active" },
                  { program: "Classic Literature Circle", grade: "9-10", level: "B2-C1", books: 18, status: "Active" },
                  { program: "STEM Reading Path", grade: "11-12", level: "C1", books: 12, status: "Upcoming" },
                  { program: "Beginner Readers", grade: "1-2", level: "A1-A2", books: 30, status: "Active" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.program}</TableCell>
                    <TableCell className="text-xs">{row.grade}</TableCell>
                    <TableCell className="text-xs">{row.level}</TableCell>
                    <TableCell className="text-xs">{row.books}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.status === "Active" ? "default" : "outline"} className="text-[10px]">{row.status}</Badge>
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

  if (screen.id === "enrichment-activities") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Clubs Active</span>
            <div className="mt-1.5 text-2xl font-bold">12</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Academic & co-curricular</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Workshops Held</span>
            <div className="mt-1.5 text-2xl font-bold">8</div>
            <p className="mt-1 text-[11px] text-muted-foreground">This semester</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Student Involvement</span>
            <div className="mt-1.5 text-2xl font-bold">76%</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Participation rate</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Enrichment Activities</CardTitle>
            <CardDescription className="text-xs">Academic clubs, debate circles, and supplemental workshops.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Activity</TableHead>
                  <TableHead className="text-xs">Category</TableHead>
                  <TableHead className="text-xs">Mentor</TableHead>
                  <TableHead className="text-xs">Schedule</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { activity: "Debate Circle", category: "Club", mentor: "Ms. Rivera", schedule: "Mon & Wed", status: "Active" },
                  { activity: "Robotics Workshop", category: "Workshop", mentor: "Mr. Khan", schedule: "Sat", status: "Active" },
                  { activity: "Literary Society", category: "Club", mentor: "Dr. Lee", schedule: "Tue & Thu", status: "Active" },
                  { activity: "Art Integration", category: "Workshop", mentor: "Ms. Gomez", schedule: "Fri", status: "Upcoming" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.activity}</TableCell>
                    <TableCell className="text-xs">{row.category}</TableCell>
                    <TableCell className="text-xs">{row.mentor}</TableCell>
                    <TableCell className="text-xs">{row.schedule}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.status === "Active" ? "default" : "outline"} className="text-[10px]">{row.status}</Badge>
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

  if (screen.id === "resources") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Digital Assets</span>
            <div className="mt-1.5 text-2xl font-bold">3,200</div>
            <p className="mt-1 text-[11px] text-muted-foreground">eBooks, guides, prompts</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Reading Guides</span>
            <div className="mt-1.5 text-2xl font-bold">48</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Grade-specific</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Discussion Pools</span>
            <div className="mt-1.5 text-2xl font-bold">24</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Active topics</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Digital Library Assets</CardTitle>
            <CardDescription className="text-xs">Reading guides, discussion prompts, and digital library resources.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Resource</TableHead>
                  <TableHead className="text-xs">Type</TableHead>
                  <TableHead className="text-xs">Grade</TableHead>
                  <TableHead className="text-xs">Size</TableHead>
                  <TableHead className="text-xs">Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { resource: "Reading Guide - Grade 6", type: "PDF", grade: "6", size: "2.1 MB", updated: "Today" },
                  { resource: "Discussion Prompts Set A", type: "Document", grade: "7-8", size: "1.4 MB", updated: "Yesterday" },
                  { resource: "eBook Collection Q3", type: "ePub", grade: "9-10", size: "45 MB", updated: "3 days ago" },
                  { resource: "Literary Analysis Template", type: "Spreadsheet", grade: "11-12", size: "860 KB", updated: "Last week" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.resource}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.grade}</TableCell>
                    <TableCell className="text-xs">{row.size}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{row.updated}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "participation-tracking") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Reading Logs</span>
            <div className="mt-1.5 text-2xl font-bold">892</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Submitted this term</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Badges Earned</span>
            <div className="mt-1.5 text-2xl font-bold">156</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Recognition awards</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Avg. Completion</span>
            <div className="mt-1.5 text-2xl font-bold">81%</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Activity completion</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Student Participation Logs</CardTitle>
            <CardDescription className="text-xs">Reading logs, activity completion, and recognition badges.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Student</TableHead>
                  <TableHead className="text-xs">Program</TableHead>
                  <TableHead className="text-xs">Logs</TableHead>
                  <TableHead className="text-xs">Badges</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { student: "Aarav Sharma", program: "Summer Reading", logs: 24, badges: 3, status: "Gold" },
                  { student: "Diya Patel", program: "Debate Circle", logs: 18, badges: 2, status: "Silver" },
                  { student: "Rohan Verma", program: "Creative Writing", logs: 12, badges: 1, status: "Bronze" },
                  { student: "Ananya Iyer", program: "Book Club", logs: 30, badges: 4, status: "Gold" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.student}</TableCell>
                    <TableCell className="text-xs">{row.program}</TableCell>
                    <TableCell className="text-xs">{row.logs}</TableCell>
                    <TableCell className="text-xs">{row.badges}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.status === "Gold" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge>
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

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Lesson Delivery & Classroom Teaching ─────────────────────────────────────
function LessonDeliveryContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Planned Lessons</span>
              <Presentation className="size-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold">128</div>
            <p className="mt-1 text-[11px] text-muted-foreground">This term</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Delivered</span>
              <CheckCircle2 className="size-4 text-emerald-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">112</div>
            <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">87.5% delivery rate</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Avg. Engagement</span>
              <Activity className="size-4 text-blue-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">82%</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Classroom participation</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Sessions Today</span>
              <Clock className="size-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">16</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Across all grades</p>
          </Card>
        </div>

        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Lesson Delivery Progress</CardTitle>
            <CardDescription className="text-xs">Planned vs delivered lessons by subject and teacher.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Teacher</TableHead>
                  <TableHead className="text-xs">Subject</TableHead>
                  <TableHead className="text-xs">Planned</TableHead>
                  <TableHead className="text-xs">Delivered</TableHead>
                  <TableHead className="text-xs">Completion</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { teacher: "Ms. Johnson", subject: "Mathematics", planned: 24, delivered: 22, completion: "92%" },
                  { teacher: "Mr. Davis", subject: "Physics", planned: 20, delivered: 18, completion: "90%" },
                  { teacher: "Dr. Lee", subject: "English", planned: 22, delivered: 20, completion: "91%" },
                  { teacher: "Ms. Garcia", subject: "Computer Science", planned: 18, delivered: 16, completion: "89%" },
                  { teacher: "Mr. Brown", subject: "History", planned: 16, delivered: 14, completion: "88%" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.teacher}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.planned}</TableCell>
                    <TableCell className="text-xs">{row.delivered}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant="default" className="text-[10px]">{row.completion}</Badge>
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

  if (screen.id === "lesson-planning") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
            <Input placeholder="Search lesson plans..." className="h-8 pl-8 text-xs" />
          </div>
          <Button size="sm" className="h-8 gap-1 text-xs">
            <Plus className="size-3" />
            Create Lesson Plan
          </Button>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Weekly Lesson Plans</CardTitle>
            <CardDescription className="text-xs">Structured daily/weekly lesson plans with learning goals.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Plan ID</TableHead>
                  <TableHead className="text-xs">Subject</TableHead>
                  <TableHead className="text-xs">Week</TableHead>
                  <TableHead className="text-xs">Teacher</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { id: "LP-MATH-001", subject: "Mathematics", week: "Week 12", teacher: "Ms. Johnson", status: "Published" },
                  { id: "LP-PHY-001", subject: "Physics", week: "Week 12", teacher: "Mr. Davis", status: "Draft" },
                  { id: "LP-ENG-001", subject: "English", week: "Week 12", teacher: "Dr. Lee", status: "Published" },
                  { id: "LP-CS-001", subject: "Computer Science", week: "Week 12", teacher: "Ms. Garcia", status: "Under Review" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-mono text-muted-foreground">{row.id}</TableCell>
                    <TableCell className="text-xs font-medium">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.week}</TableCell>
                    <TableCell className="text-xs">{row.teacher}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.status === "Published" ? "default" : row.status === "Draft" ? "secondary" : "outline"} className="text-[10px]">{row.status}</Badge>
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

  if (screen.id === "classroom-sessions") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Live Sessions Today</span>
            <div className="mt-1.5 text-2xl font-bold">16</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Across all grades</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Avg. Attendance</span>
            <div className="mt-1.5 text-2xl font-bold">91%</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Per session</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Engagement Score</span>
            <div className="mt-1.5 text-2xl font-bold">4.2/5</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Student feedback</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Classroom Session Logs</CardTitle>
            <CardDescription className="text-xs">Live session agenda, student engagement, and attendance log.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Session</TableHead>
                  <TableHead className="text-xs">Teacher</TableHead>
                  <TableHead className="text-xs">Time</TableHead>
                  <TableHead className="text-xs">Attendance</TableHead>
                  <TableHead className="text-xs">Engagement</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { session: "Math - Grade 10A", teacher: "Ms. Johnson", time: "09:00 AM", attendance: "95%", engagement: "High" },
                  { session: "Physics Lab - Grade 11B", teacher: "Mr. Davis", time: "10:30 AM", attendance: "88%", engagement: "Medium" },
                  { session: "English - Grade 9C", teacher: "Dr. Lee", time: "11:45 AM", attendance: "92%", engagement: "High" },
                  { session: "CS - Grade 12A", teacher: "Ms. Garcia", time: "02:00 PM", attendance: "90%", engagement: "High" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.session}</TableCell>
                    <TableCell className="text-xs">{row.teacher}</TableCell>
                    <TableCell className="text-xs">{row.time}</TableCell>
                    <TableCell className="text-xs">{row.attendance}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.engagement === "High" ? "default" : "secondary"} className="text-[10px]">{row.engagement}</Badge>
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

  if (screen.id === "teaching-resources") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Slide Decks</span>
            <div className="mt-1.5 text-2xl font-bold">340</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Uploaded this term</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Worksheets</span>
            <div className="mt-1.5 text-2xl font-bold">185</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Printable & digital</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Interactive Aids</span>
            <div className="mt-1.5 text-2xl font-bold">72</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Simulations & models</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Teaching Resources</CardTitle>
            <CardDescription className="text-xs">Slide decks, worksheets, interactive aids, and references.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Resource</TableHead>
                  <TableHead className="text-xs">Type</TableHead>
                  <TableHead className="text-xs">Subject</TableHead>
                  <TableHead className="text-xs">Size</TableHead>
                  <TableHead className="text-xs">Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { resource: "Intro to Algebra Slides", type: "Slides", subject: "Mathematics", size: "12 MB", updated: "Today" },
                  { resource: "Lab Safety Worksheet", type: "Worksheet", subject: "Physics", size: "1.2 MB", updated: "Yesterday" },
                  { resource: "Interactive Periodic Table", type: "Interactive", subject: "Chemistry", size: "8 MB", updated: "3 days ago" },
                  { resource: "Essay Structure Guide", type: "Document", subject: "English", size: "860 KB", updated: "Last week" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.resource}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.size}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{row.updated}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "delivery-tracking") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Overall Completion</span>
            <div className="mt-1.5 text-2xl font-bold">87.5%</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Lessons delivered</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Top Performer</span>
            <div className="mt-1.5 text-2xl font-bold">Ms. Johnson</div>
            <p className="mt-1 text-[11px] text-muted-foreground">96% completion</p>
          </Card>
          <Card className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Pending Lessons</span>
            <div className="mt-1.5 text-2xl font-bold text-amber-600">16</div>
            <p className="mt-1 text-[11px] text-muted-foreground">To be delivered</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Instructor Lesson Completion Rates</CardTitle>
            <CardDescription className="text-xs">Teacher-wise syllabus pacing and delivery progress.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Teacher</TableHead>
                  <TableHead className="text-xs">Subject</TableHead>
                  <TableHead className="text-xs">Lessons</TableHead>
                  <TableHead className="text-xs">Completion</TableHead>
                  <TableHead className="text-xs">Rating</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { teacher: "Ms. Johnson", subject: "Mathematics", lessons: 24, completion: "96%", rating: "4.8" },
                  { teacher: "Mr. Davis", subject: "Physics", lessons: 20, completion: "90%", rating: "4.5" },
                  { teacher: "Dr. Lee", subject: "English", lessons: 22, completion: "91%", rating: "4.6" },
                  { teacher: "Ms. Garcia", subject: "Computer Science", lessons: 18, completion: "89%", rating: "4.4" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.teacher}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.lessons}</TableCell>
                    <TableCell className="text-xs">{row.completion}</TableCell>
                    <TableCell className="text-xs">{row.rating}/5</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Subject-Specific Academic Activities ─────────────────────────────────────
function SubjectSpecificContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Active Activities</span>
              <FlaskConical className="size-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold">42</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Across disciplines</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Participation</span>
              <Users className="size-4 text-emerald-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">79%</div>
            <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Avg. enrollment</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Completion</span>
              <CheckCircle2 className="size-4 text-blue-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">68%</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Submitted work</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Field Projects</span>
              <Layers className="size-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl font-bold">11</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Ongoing this term</p>
          </Card>
        </div>

        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Subject Activity Outcomes</CardTitle>
            <CardDescription className="text-xs">Participation, completion and outcome status per subject activity.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Activity</TableHead>
                  <TableHead className="text-xs">Subject</TableHead>
                  <TableHead className="text-xs">Participants</TableHead>
                  <TableHead className="text-xs">Completion</TableHead>
                  <TableHead className="text-xs">Outcome</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { activity: "Chemistry Titration Lab", subject: "Chemistry", participants: 38, completion: "92%", outcome: "Strong" },
                  { activity: "French Conversation Circle", subject: "French", participants: 24, completion: "80%", outcome: "Good" },
                  { activity: "Geometry Model Build", subject: "Mathematics", participants: 30, completion: "74%", outcome: "Good" },
                  { activity: "History Documentary Excursion", subject: "History", participants: 45, completion: "60%", outcome: "Needs Review" },
                  { activity: "Robotics Design Sprint", subject: "CS", participants: 18, completion: "88%", outcome: "Strong" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.activity}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.participants}</TableCell>
                    <TableCell className="text-xs">{row.completion}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant={row.outcome === "Strong" ? "default" : row.outcome === "Needs Review" ? "secondary" : "outline"} className="text-[10px]">{row.outcome}</Badge>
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

  if (screen.id === "activity-planning") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Planned Labs</span><div className="mt-1.5 text-2xl font-bold">18</div><p className="mt-1 text-[11px] text-muted-foreground">Science & language</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Math Projects</span><div className="mt-1.5 text-2xl font-bold">9</div><p className="mt-1 text-[11px] text-muted-foreground">This term</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Field Excursions</span><div className="mt-1.5 text-2xl font-bold">5</div><p className="mt-1 text-[11px] text-muted-foreground">Approved</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Activity Planning Calendar</CardTitle><CardDescription className="text-xs">Discipline-specific practicals and projects.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Plan</TableHead><TableHead className="text-xs">Discipline</TableHead><TableHead className="text-xs">Grade</TableHead><TableHead className="text-xs">Lead</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { plan: "Spring Biology Practicals", discipline: "Biology", grade: "10", lead: "Dr. Rao", status: "Scheduled" },
                  { plan: "Spanish Oral Assessments", discipline: "Spanish", grade: "9", lead: "Ms. Cruz", status: "Scheduled" },
                  { plan: "Algebra Olympiad Prep", discipline: "Mathematics", grade: "11", lead: "Mr. Iyer", status: "Draft" },
                  { plan: "Heritage Walk Excursion", discipline: "History", grade: "8", lead: "Ms. Sen", status: "Pending" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.plan}</TableCell>
                    <TableCell className="text-xs">{row.discipline}</TableCell>
                    <TableCell className="text-xs">{row.grade}</TableCell>
                    <TableCell className="text-xs">{row.lead}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Scheduled" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "subject-activities") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Live Sessions</span><div className="mt-1.5 text-2xl font-bold">14</div><p className="mt-1 text-[11px] text-muted-foreground">This week</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Pending Submissions</span><div className="mt-1.5 text-2xl font-bold">86</div><p className="mt-1 text-[11px] text-muted-foreground">Practical reports</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Graded</span><div className="mt-1.5 text-2xl font-bold">212</div><p className="mt-1 text-[11px] text-muted-foreground">This month</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Scheduled Subject Activities</CardTitle><CardDescription className="text-xs">Practical sessions and assignment guidelines.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Activity</TableHead><TableHead className="text-xs">Subject</TableHead><TableHead className="text-xs">Date</TableHead><TableHead className="text-xs">Venue</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { activity: "Physics Mock Experiment", subject: "Physics", date: "22 Aug 2026", venue: "Lab B", status: "Upcoming" },
                  { activity: "Poetry Recitation", subject: "English", date: "18 Aug 2026", venue: "Room 12", status: "Completed" },
                  { activity: "Data Viz Sprint", subject: "CS", date: "25 Aug 2026", venue: "Lab A", status: "Upcoming" },
                  { activity: "Map Reading Drill", subject: "Geography", date: "15 Aug 2026", venue: "Grounds", status: "Completed" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.activity}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.date}</TableCell>
                    <TableCell className="text-xs">{row.venue}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Completed" ? "default" : "outline"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "resources") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Lab Manuals</span><div className="mt-1.5 text-2xl font-bold">54</div><p className="mt-1 text-[11px] text-muted-foreground">Uploaded</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Safety Protocols</span><div className="mt-1.5 text-2xl font-bold">22</div><p className="mt-1 text-[11px] text-muted-foreground">Verified</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Experiment Guides</span><div className="mt-1.5 text-2xl font-bold">38</div><p className="mt-1 text-[11px] text-muted-foreground">Shared</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Subject Resource Library</CardTitle><CardDescription className="text-xs">Lab manuals, experiment guides and safety protocols.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Resource</TableHead><TableHead className="text-xs">Type</TableHead><TableHead className="text-xs">Subject</TableHead><TableHead className="text-xs">Size</TableHead><TableHead className="text-xs">Updated</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { resource: "Mechanics Lab Manual", type: "Manual", subject: "Physics", size: "4.2 MB", updated: "Today" },
                  { resource: "Titration Safety Protocol", type: "Protocol", subject: "Chemistry", size: "1.1 MB", updated: "Yesterday" },
                  { resource: "Essay Rubric Pack", type: "Guide", subject: "English", size: "880 KB", updated: "3 days ago" },
                  { resource: "Geometry Toolkit", type: "Guide", subject: "Mathematics", size: "2.0 MB", updated: "Last week" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.resource}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.size}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{row.updated}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "activity-tracking") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Experiments Logged</span><div className="mt-1.5 text-2xl font-bold">298</div><p className="mt-1 text-[11px] text-muted-foreground">This term</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Avg. Score</span><div className="mt-1.5 text-2xl font-bold">81%</div><p className="mt-1 text-[11px] text-muted-foreground">Practical marks</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Resubmissions</span><div className="mt-1.5 text-2xl font-bold text-amber-600">17</div><p className="mt-1 text-[11px] text-muted-foreground">Needs attention</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Student Practical Submissions</CardTitle><CardDescription className="text-xs">Experiment submissions and practical assessments.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Student</TableHead><TableHead className="text-xs">Subject</TableHead><TableHead className="text-xs">Experiment</TableHead><TableHead className="text-xs">Score</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { student: "Kabir Nair", subject: "Chemistry", experiment: "Titration", score: "92%", status: "Graded" },
                  { student: "Sara Thomas", subject: "Physics", experiment: "Pendulum", score: "78%", status: "Graded" },
                  { student: "Dev Mehta", subject: "Biology", experiment: "Microscopy", score: "—", status: "Pending" },
                  { student: "Nia Kapoor", subject: "CS", experiment: "Sorting", score: "85%", status: "Graded" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.student}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.experiment}</TableCell>
                    <TableCell className="text-xs">{row.score}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Graded" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Academic Innovation & Pedagogy ───────────────────────────────────────────
function AcademicInnovationContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Active Initiatives</span><Lightbulb className="size-4 text-primary" /></div>
            <div className="mt-2 text-2xl font-bold">9</div><p className="mt-1 text-[11px] text-muted-foreground">Pilot programs</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Adoption Rate</span><TrendingUp className="size-4 text-emerald-500" /></div>
            <div className="mt-2 text-2xl font-bold">63%</div><p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Depts using new methods</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Methods Trialled</span><Presentation className="size-4 text-blue-500" /></div>
            <div className="mt-2 text-2xl font-bold">14</div><p className="mt-1 text-[11px] text-muted-foreground">Pedagogies</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Case Studies</span><FileText className="size-4 text-amber-500" /></div>
            <div className="mt-2 text-2xl font-bold">21</div><p className="mt-1 text-[11px] text-muted-foreground">Published best practices</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Pedagogical Innovation Adoption</CardTitle><CardDescription className="text-xs">Active initiatives and department-wise adoption.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Initiative</TableHead><TableHead className="text-xs">Method</TableHead><TableHead className="text-xs">Dept</TableHead><TableHead className="text-xs">Adoption</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { initiative: "Flipped Classroom Math", method: "Flipped", dept: "Mathematics", adoption: "72%", status: "Scaling" },
                  { initiative: "Project-Based Science", method: "PBL", dept: "Science", adoption: "58%", status: "Pilot" },
                  { initiative: "Peer Instruction English", method: "Peer", dept: "English", adoption: "64%", status: "Scaling" },
                  { initiative: "Gamified Revision", method: "Gamified", dept: "CS", adoption: "41%", status: "Pilot" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.initiative}</TableCell>
                    <TableCell className="text-xs">{row.method}</TableCell>
                    <TableCell className="text-xs">{row.dept}</TableCell>
                    <TableCell className="text-xs">{row.adoption}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Scaling" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "teaching-methods") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Flipped Classrooms</span><div className="mt-1.5 text-2xl font-bold">12</div><p className="mt-1 text-[11px] text-muted-foreground">Cohorts</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Project-Based</span><div className="mt-1.5 text-2xl font-bold">8</div><p className="mt-1 text-[11px] text-muted-foreground">Cohorts</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Peer Instruction</span><div className="mt-1.5 text-2xl font-bold">15</div><p className="mt-1 text-[11px] text-muted-foreground">Cohorts</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Teaching Method Catalogue</CardTitle><CardDescription className="text-xs">Flipped classrooms, project-based learning and peer instruction.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Method</TableHead><TableHead className="text-xs">Description</TableHead><TableHead className="text-xs">Cohorts</TableHead><TableHead className="text-xs">Impact</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { method: "Flipped Classroom", desc: "Pre-class videos, in-class practice", cohorts: 12, impact: "+9%", status: "Active" },
                  { method: "Project-Based Learning", desc: "Long-form applied projects", cohorts: 8, impact: "+7%", status: "Active" },
                  { method: "Peer Instruction", desc: "Think-pair-share questioning", cohorts: 15, impact: "+11%", status: "Active" },
                  { method: "Station Rotation", desc: "Grouped learning stations", cohorts: 6, impact: "+5%", status: "Trial" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.method}</TableCell>
                    <TableCell className="text-xs">{row.desc}</TableCell>
                    <TableCell className="text-xs">{row.cohorts}</TableCell>
                    <TableCell className="text-xs text-emerald-600">{row.impact}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Active" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "innovation-programs") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Pilot Cohorts</span><div className="mt-1.5 text-2xl font-bold">7</div><p className="mt-1 text-[11px] text-muted-foreground">Running</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Learning Labs</span><div className="mt-1.5 text-2xl font-bold">3</div><p className="mt-1 text-[11px] text-muted-foreground">Experimental</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Faculty Trained</span><div className="mt-1.5 text-2xl font-bold">46</div><p className="mt-1 text-[11px] text-muted-foreground">This year</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Innovation Programs</CardTitle><CardDescription className="text-xs">Experimental pedagogy cohorts and pilot learning labs.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Program</TableHead><TableHead className="text-xs">Focus</TableHead><TableHead className="text-xs">Cohort</TableHead><TableHead className="text-xs">Lead</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { program: "AI Tutor Pilot", focus: "Adaptive practice", cohort: "Grade 9", lead: "Dr. Rao", status: "Active" },
                  { program: "Maker Lab", focus: "Hands-on build", cohort: "Grade 7", lead: "Mr. Khan", status: "Active" },
                  { program: "Story Studio", focus: "Narrative writing", cohort: "Grade 5", lead: "Ms. Lee", status: "Trial" },
                  { program: "Debate Academy", focus: "Oracy", cohort: "Grade 10", lead: "Ms. Rivera", status: "Active" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.program}</TableCell>
                    <TableCell className="text-xs">{row.focus}</TableCell>
                    <TableCell className="text-xs">{row.cohort}</TableCell>
                    <TableCell className="text-xs">{row.lead}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Active" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "best-practices") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Strategies</span><div className="mt-1.5 text-2xl font-bold">34</div><p className="mt-1 text-[11px] text-muted-foreground">Curated</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Peer-Reviewed</span><div className="mt-1.5 text-2xl font-bold">21</div><p className="mt-1 text-[11px] text-muted-foreground">Validated</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Success Stories</span><div className="mt-1.5 text-2xl font-bold">12</div><p className="mt-1 text-[11px] text-muted-foreground">Documented</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Best Practice Library</CardTitle><CardDescription className="text-xs">Peer-reviewed teaching strategies and success case studies.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Strategy</TableHead><TableHead className="text-xs">Area</TableHead><TableHead className="text-xs">Author</TableHead><TableHead className="text-xs">Rating</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { strategy: "Exit Tickets for Formative Check", area: "Assessment", author: "Ms. Johnson", rating: "4.7", status: "Approved" },
                  { strategy: "Visual Scaffolding in Algebra", area: "Maths", author: "Mr. Iyer", rating: "4.5", status: "Approved" },
                  { strategy: "Socratic Seminars", area: "English", author: "Dr. Lee", rating: "4.8", status: "Approved" },
                  { strategy: "Lab Notebook Rubric", area: "Science", author: "Dr. Rao", rating: "4.3", status: "Draft" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.strategy}</TableCell>
                    <TableCell className="text-xs">{row.area}</TableCell>
                    <TableCell className="text-xs">{row.author}</TableCell>
                    <TableCell className="text-xs">{row.rating}/5</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Approved" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "implementation-tracking") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Depts Onboarded</span><div className="mt-1.5 text-2xl font-bold">5/8</div><p className="mt-1 text-[11px] text-muted-foreground">Rolled out</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Avg. Fidelity</span><div className="mt-1.5 text-2xl font-bold">78%</div><p className="mt-1 text-[11px] text-muted-foreground">Implementation quality</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Training Sessions</span><div className="mt-1.5 text-2xl font-bold">19</div><p className="mt-1 text-[11px] text-muted-foreground">Delivered</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Pedagogy Adoption by Department</CardTitle><CardDescription className="text-xs">Implementation metrics across departments and grades.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Department</TableHead><TableHead className="text-xs">Methods</TableHead><TableHead className="text-xs">Fidelity</TableHead><TableHead className="text-xs">Faculty</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { dept: "Mathematics", methods: 4, fidelity: "82%", faculty: 14, status: "On Track" },
                  { dept: "Science", methods: 5, fidelity: "76%", faculty: 18, status: "On Track" },
                  { dept: "English", methods: 3, fidelity: "71%", faculty: 11, status: "At Risk" },
                  { dept: "CS", methods: 4, fidelity: "80%", faculty: 9, status: "On Track" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.dept}</TableCell>
                    <TableCell className="text-xs">{row.methods}</TableCell>
                    <TableCell className="text-xs">{row.fidelity}</TableCell>
                    <TableCell className="text-xs">{row.faculty}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "On Track" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Academic Content Creation ────────────────────────────────────────────────
function AcademicContentCreationContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Content Created</span><FileEdit className="size-4 text-primary" /></div>
            <div className="mt-2 text-2xl font-bold">312</div><p className="mt-1 text-[11px] text-muted-foreground">Modules & lessons</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">In Review</span><Clock className="size-4 text-amber-500" /></div>
            <div className="mt-2 text-2xl font-bold">28</div><p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">Awaiting approval</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Published</span><CheckCircle2 className="size-4 text-emerald-500" /></div>
            <div className="mt-2 text-2xl font-bold">256</div><p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Live to students</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Usage</span><TrendingUp className="size-4 text-blue-500" /></div>
            <div className="mt-2 text-2xl font-bold">8.4k</div><p className="mt-1 text-[11px] text-muted-foreground">Views this week</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Content Pipeline Status</CardTitle><CardDescription className="text-xs">Authoring, review and publishing queue overview.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Content ID</TableHead><TableHead className="text-xs">Title</TableHead><TableHead className="text-xs">Type</TableHead><TableHead className="text-xs">Stage</TableHead><TableHead className="text-xs">Updated</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { id: "CNT-1024", title: "Quadratic Equations Module", type: "Lesson", stage: "Published", updated: "Today" },
                  { id: "CNT-1031", title: "Photosynthesis Video", type: "Video", stage: "In Review", updated: "Yesterday" },
                  { id: "CNT-1042", title: "Essay Structure Worksheet", type: "Worksheet", stage: "Draft", updated: "2 days ago" },
                  { id: "CNT-1050", title: "Data Types Quiz", type: "Quiz", stage: "Published", updated: "3 days ago" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-mono text-muted-foreground">{row.id}</TableCell>
                    <TableCell className="text-xs font-medium">{row.title}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.stage === "Published" ? "default" : row.stage === "Draft" ? "secondary" : "outline"} className="text-[10px]">{row.stage}</Badge></TableCell>
                    <TableCell className="text-xs text-muted-foreground">{row.updated}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "content-library") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Modules</span><div className="mt-1.5 text-2xl font-bold">148</div><p className="mt-1 text-[11px] text-muted-foreground">Digital</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Videos</span><div className="mt-1.5 text-2xl font-bold">94</div><p className="mt-1 text-[11px] text-muted-foreground">Lessons</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Worksheets</span><div className="mt-1.5 text-2xl font-bold">70</div><p className="mt-1 text-[11px] text-muted-foreground">Printable</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Content Library</CardTitle><CardDescription className="text-xs">Central repository of digital modules, videos and worksheets.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Title</TableHead><TableHead className="text-xs">Type</TableHead><TableHead className="text-xs">Subject</TableHead><TableHead className="text-xs">Size</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { title: "Linear Equations Set", type: "Worksheet", subject: "Mathematics", size: "1.4 MB", status: "Published" },
                  { title: "Cell Biology Walkthrough", type: "Video", subject: "Biology", size: "120 MB", status: "Published" },
                  { title: "Grammar Basics Module", type: "Module", subject: "English", size: "3.2 MB", status: "Draft" },
                  { title: "Loops in Python", type: "Module", subject: "CS", size: "2.8 MB", status: "Published" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.title}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.size}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Published" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "create-content") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Button size="sm" className="h-8 gap-1 text-xs"><Plus className="size-3" />New Module</Button>
          <Button size="sm" variant="outline" className="h-8 gap-1 text-xs"><FileEdit className="size-3" />Draft</Button>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Authoring Queue</CardTitle><CardDescription className="text-xs">New course material with rich multimedia and quiz blocks.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Draft</TableHead><TableHead className="text-xs">Author</TableHead><TableHead className="text-xs">Blocks</TableHead><TableHead className="text-xs">Words</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { draft: "Thermodynamics Intro", author: "Mr. Davis", blocks: 12, words: 2400, status: "Writing" },
                  { draft: "Poetry Forms", author: "Dr. Lee", blocks: 8, words: 1500, status: "Writing" },
                  { draft: "Sorting Visual", author: "Ms. Garcia", blocks: 6, words: 900, status: "Review" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.draft}</TableCell>
                    <TableCell className="text-xs">{row.author}</TableCell>
                    <TableCell className="text-xs">{row.blocks}</TableCell>
                    <TableCell className="text-xs">{row.words}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Review" ? "outline" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "content-review") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Pending Review</span><div className="mt-1.5 text-2xl font-bold">28</div><p className="mt-1 text-[11px] text-muted-foreground">In queue</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Reviewed (7d)</span><div className="mt-1.5 text-2xl font-bold">54</div><p className="mt-1 text-[11px] text-muted-foreground">Approved</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Avg. Turnaround</span><div className="mt-1.5 text-2xl font-bold">2.3d</div><p className="mt-1 text-[11px] text-muted-foreground">Per item</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Content Review Board</CardTitle><CardDescription className="text-xs">Peer review, editorial scrutiny and quality approval workflows.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Content</TableHead><TableHead className="text-xs">Reviewer</TableHead><TableHead className="text-xs">Submitted</TableHead><TableHead className="text-xs">Quality</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { content: "Acids & Bases Module", reviewer: "Dr. Rao", submitted: "2 days ago", quality: "92%", status: "Approved" },
                  { content: "Narrative Writing Guide", reviewer: "Dr. Lee", submitted: "1 day ago", quality: "88%", status: "Changes" },
                  { content: "Functions Quiz", reviewer: "Mr. Iyer", submitted: "3 days ago", quality: "95%", status: "Approved" },
                  { content: "Networks Lab", reviewer: "Ms. Garcia", submitted: "Today", quality: "—", status: "Queued" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.content}</TableCell>
                    <TableCell className="text-xs">{row.reviewer}</TableCell>
                    <TableCell className="text-xs">{row.submitted}</TableCell>
                    <TableCell className="text-xs">{row.quality}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Approved" ? "default" : row.status === "Queued" ? "secondary" : "outline"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "content-publishing") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Releases</span><div className="mt-1.5 text-2xl font-bold">17</div><p className="mt-1 text-[11px] text-muted-foreground">This month</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Versions Tracked</span><div className="mt-1.5 text-2xl font-bold">64</div><p className="mt-1 text-[11px] text-muted-foreground">With history</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Distribution</span><div className="mt-1.5 text-2xl font-bold">8</div><p className="mt-1 text-[11px] text-muted-foreground">Grades reached</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Publishing Releases</CardTitle><CardDescription className="text-xs">Publishing releases, version control and syllabus distribution.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Release</TableHead><TableHead className="text-xs">Items</TableHead><TableHead className="text-xs">Version</TableHead><TableHead className="text-xs">Audience</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { release: "Term 2 Science Pack", items: 24, version: "v2.1", audience: "Grades 9-10", status: "Live" },
                  { release: "Maths Remedial Set", items: 12, version: "v1.4", audience: "Grade 8", status: "Live" },
                  { release: "English Electives", items: 9, version: "v1.0", audience: "Grade 11", status: "Scheduled" },
                  { release: "CS Bootcamp", items: 7, version: "v0.9", audience: "Grade 12", status: "Draft" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.release}</TableCell>
                    <TableCell className="text-xs">{row.items}</TableCell>
                    <TableCell className="text-xs">{row.version}</TableCell>
                    <TableCell className="text-xs">{row.audience}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Live" ? "default" : row.status === "Draft" ? "secondary" : "outline"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Digital & Smart Learning ─────────────────────────────────────────────────
function DigitalSmartLearningContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Digital Resources</span><Laptop className="size-4 text-primary" /></div>
            <div className="mt-2 text-2xl font-bold">1,240</div><p className="mt-1 text-[11px] text-muted-foreground">In library</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Active Users</span><Users className="size-4 text-emerald-500" /></div>
            <div className="mt-2 text-2xl font-bold">1,860</div><p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">This week</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Avg. Session</span><Clock className="size-4 text-blue-500" /></div>
            <div className="mt-2 text-2xl font-bold">27m</div><p className="mt-1 text-[11px] text-muted-foreground">Per login</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Completion</span><Activity className="size-4 text-amber-500" /></div>
            <div className="mt-2 text-2xl font-bold">74%</div><p className="mt-1 text-[11px] text-muted-foreground">E-learning tasks</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Digital Engagement Summary</CardTitle><CardDescription className="text-xs">Digital tool adoption and interactive usage overview.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Resource Type</TableHead><TableHead className="text-xs">Count</TableHead><TableHead className="text-xs">Active Users</TableHead><TableHead className="text-xs">Avg. Time</TableHead><TableHead className="text-xs">Trend</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { type: "Interactive Simulations", count: 86, users: 640, time: "18m", trend: "+12%" },
                  { type: "eBooks", count: 420, users: 910, time: "22m", trend: "+5%" },
                  { type: "Video Lessons", count: 240, users: 1120, time: "31m", trend: "+9%" },
                  { type: "3D Models", count: 64, users: 380, time: "14m", trend: "+18%" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.count}</TableCell>
                    <TableCell className="text-xs">{row.users}</TableCell>
                    <TableCell className="text-xs">{row.time}</TableCell>
                    <TableCell className="text-xs text-emerald-600">{row.trend}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "digital-resources") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Simulations</span><div className="mt-1.5 text-2xl font-bold">86</div><p className="mt-1 text-[11px] text-muted-foreground">Interactive</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">eBooks</span><div className="mt-1.5 text-2xl font-bold">420</div><p className="mt-1 text-[11px] text-muted-foreground">Titles</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">3D Models</span><div className="mt-1.5 text-2xl font-bold">64</div><p className="mt-1 text-[11px] text-muted-foreground">Visual aids</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Digital Resource Catalogue</CardTitle><CardDescription className="text-xs">Interactive simulations, eBooks, 3D models and video lessons.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Resource</TableHead><TableHead className="text-xs">Type</TableHead><TableHead className="text-xs">Subject</TableHead><TableHead className="text-xs">Size</TableHead><TableHead className="text-xs">Updated</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { resource: "Circuit Simulator", type: "Simulation", subject: "Physics", size: "6 MB", updated: "Today" },
                  { resource: "World History eBook", type: "eBook", subject: "History", size: "24 MB", updated: "Yesterday" },
                  { resource: "Cell 3D Model", type: "3D Model", subject: "Biology", size: "18 MB", updated: "3 days ago" },
                  { resource: "Algebra Lectures", type: "Video", subject: "Mathematics", size: "210 MB", updated: "Last week" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.resource}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.size}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{row.updated}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "smart-classroom") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Interactive Panels</span><div className="mt-1.5 text-2xl font-bold">42</div><p className="mt-1 text-[11px] text-muted-foreground">Installed</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">IoT Devices</span><div className="mt-1.5 text-2xl font-bold">86</div><p className="mt-1 text-[11px] text-muted-foreground">Connected</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Uptime</span><div className="mt-1.5 text-2xl font-bold">99.1%</div><p className="mt-1 text-[11px] text-muted-foreground">Last 30 days</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Smart Classroom Hardware</CardTitle><CardDescription className="text-xs">Hardware integration, interactive panels and IoT devices.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Room</TableHead><TableHead className="text-xs">Panel</TableHead><TableHead className="text-xs">IoT</TableHead><TableHead className="text-xs">Status</TableHead><TableHead className="text-xs">Last Check</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { room: "Room 101", panel: "Yes", iot: "4", status: "Online", check: "Today" },
                  { room: "Lab A", panel: "Yes", iot: "8", status: "Online", check: "Today" },
                  { room: "Room 204", panel: "No", iot: "2", status: "Offline", check: "2 days ago" },
                  { room: "Hall 1", panel: "Yes", iot: "6", status: "Online", check: "Today" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.room}</TableCell>
                    <TableCell className="text-xs">{row.panel}</TableCell>
                    <TableCell className="text-xs">{row.iot}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Online" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                    <TableCell className="text-xs text-muted-foreground">{row.check}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "e-learning-activities") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Self-Paced Quizzes</span><div className="mt-1.5 text-2xl font-bold">210</div><p className="mt-1 text-[11px] text-muted-foreground">Available</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Gamified Tasks</span><div className="mt-1.5 text-2xl font-bold">64</div><p className="mt-1 text-[11px] text-muted-foreground">Live</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Avg. Score</span><div className="mt-1.5 text-2xl font-bold">76%</div><p className="mt-1 text-[11px] text-muted-foreground">Across modules</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">E-Learning Activities</CardTitle><CardDescription className="text-xs">Self-paced quizzes, interactive modules and gamified tasks.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Activity</TableHead><TableHead className="text-xs">Type</TableHead><TableHead className="text-xs">Participants</TableHead><TableHead className="text-xs">Avg. Score</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { activity: "Periodic Table Quiz", type: "Quiz", participants: 320, score: "81%", status: "Active" },
                  { activity: "Grammar Quest", type: "Gamified", participants: 210, score: "74%", status: "Active" },
                  { activity: "Geometry Builder", type: "Interactive", participants: 180, score: "70%", status: "Active" },
                  { activity: "Coding Challenge", type: "Gamified", participants: 95, score: "68%", status: "Beta" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.activity}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.participants}</TableCell>
                    <TableCell className="text-xs">{row.score}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Active" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "usage-analytics") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Total Time (7d)</span><div className="mt-1.5 text-2xl font-bold">14.2k h</div><p className="mt-1 text-[11px] text-muted-foreground">Engagement</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Most Used</span><div className="mt-1.5 text-2xl font-bold">Video</div><p className="mt-1 text-[11px] text-muted-foreground">Resource type</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Daily Active</span><div className="mt-1.5 text-2xl font-bold">1,240</div><p className="mt-1 text-[11px] text-muted-foreground">Avg. users</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Usage & Engagement Telemetry</CardTitle><CardDescription className="text-xs">Student engagement and time spent on digital aids.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Week</TableHead><TableHead className="text-xs">Active Users</TableHead><TableHead className="text-xs">Sessions</TableHead><TableHead className="text-xs">Avg. Time</TableHead><TableHead className="text-xs">Completion</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { week: "W1 Aug", users: 1180, sessions: 4200, time: "25m", completion: "71%" },
                  { week: "W2 Aug", users: 1240, sessions: 4610, time: "27m", completion: "74%" },
                  { week: "W3 Aug", users: 1310, sessions: 4980, time: "29m", completion: "76%" },
                  { week: "W4 Aug", users: 1290, sessions: 4720, time: "28m", completion: "75%" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.week}</TableCell>
                    <TableCell className="text-xs">{row.users}</TableCell>
                    <TableCell className="text-xs">{row.sessions}</TableCell>
                    <TableCell className="text-xs">{row.time}</TableCell>
                    <TableCell className="text-xs">{row.completion}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Personalized & Differentiated Learning ───────────────────────────────────
function PersonalizedLearningContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Active Plans</span><UserCheck className="size-4 text-primary" /></div>
            <div className="mt-2 text-2xl font-bold">420</div><p className="mt-1 text-[11px] text-muted-foreground">Individual plans</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Differentiated</span><Layers className="size-4 text-emerald-500" /></div>
            <div className="mt-2 text-2xl font-bold">68%</div><p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Cohorts with tiers</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">On Track</span><CheckCircle2 className="size-4 text-blue-500" /></div>
            <div className="mt-2 text-2xl font-bold">79%</div><p className="mt-1 text-[11px] text-muted-foreground">Meeting goals</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Needs Support</span><Clock className="size-4 text-amber-500" /></div>
            <div className="mt-2 text-2xl font-bold">88</div><p className="mt-1 text-[11px] text-muted-foreground">Flagged students</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Differentiated Learning Cohorts</CardTitle><CardDescription className="text-xs">Personalized plan metrics and differentiation status.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Cohort</TableHead><TableHead className="text-xs">Strategy</TableHead><TableHead className="text-xs">Students</TableHead><TableHead className="text-xs">Progress</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { cohort: "Grade 6 Advanced Readers", strategy: "Accelerated", students: 24, progress: "82%", status: "On Track" },
                  { cohort: "Grade 7 Remedial Math", strategy: "Remedial", students: 31, progress: "64%", status: "Support" },
                  { cohort: "Grade 9 ESL", strategy: "Tiered", students: 18, progress: "71%", status: "On Track" },
                  { cohort: "Grade 10 Gifted", strategy: "Enrichment", students: 12, progress: "88%", status: "On Track" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.cohort}</TableCell>
                    <TableCell className="text-xs">{row.strategy}</TableCell>
                    <TableCell className="text-xs">{row.students}</TableCell>
                    <TableCell className="text-xs">{row.progress}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "On Track" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "student-learning-profiles") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Profiles Built</span><div className="mt-1.5 text-2xl font-bold">640</div><p className="mt-1 text-[11px] text-muted-foreground">Students</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Learning Styles</span><div className="mt-1.5 text-2xl font-bold">5</div><p className="mt-1 text-[11px] text-muted-foreground">Identified</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Updated (7d)</span><div className="mt-1.5 text-2xl font-bold">312</div><p className="mt-1 text-[11px] text-muted-foreground">Refreshed</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Student Learning Profiles</CardTitle><CardDescription className="text-xs">Individual learning styles, strengths and areas for growth.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Student</TableHead><TableHead className="text-xs">Style</TableHead><TableHead className="text-xs">Strength</TableHead><TableHead className="text-xs">Growth Area</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { student: "Aarav S.", style: "Visual", strength: "Geometry", growth: "Writing", status: "Active" },
                  { student: "Diya P.", style: "Kinesthetic", strength: "Lab Work", growth: "Theory", status: "Active" },
                  { student: "Rohan V.", style: "Auditory", strength: "Languages", growth: "Maths", status: "Active" },
                  { student: "Ananya I.", style: "Reading/Writing", strength: "Analysis", growth: "Speaking", status: "Review" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.student}</TableCell>
                    <TableCell className="text-xs">{row.style}</TableCell>
                    <TableCell className="text-xs">{row.strength}</TableCell>
                    <TableCell className="text-xs">{row.growthArea || row.growth}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Active" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "learning-plans") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">IEPs</span><div className="mt-1.5 text-2xl font-bold">56</div><p className="mt-1 text-[11px] text-muted-foreground">Individual plans</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Accelerated</span><div className="mt-1.5 text-2xl font-bold">120</div><p className="mt-1 text-[11px] text-muted-foreground">Tracks</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Remedial</span><div className="mt-1.5 text-2xl font-bold">244</div><p className="mt-1 text-[11px] text-muted-foreground">Blueprints</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Customized Learning Plans</CardTitle><CardDescription className="text-xs">Customized IEPs, accelerated tracks and remedial blueprints.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Plan</TableHead><TableHead className="text-xs">Type</TableHead><TableHead className="text-xs">Student</TableHead><TableHead className="text-xs">Progress</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { plan: "IEP-Math-09", type: "IEP", student: "Kabir N.", progress: "72%", status: "Active" },
                  { plan: "Accel-CS-12", type: "Accelerated", student: "Sara T.", progress: "85%", status: "Active" },
                  { plan: "Remedial-Eng-07", type: "Remedial", student: "Dev M.", progress: "54%", status: "Review" },
                  { plan: "IEP-Sci-08", type: "IEP", student: "Nia K.", progress: "68%", status: "Active" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.plan}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.student}</TableCell>
                    <TableCell className="text-xs">{row.progress}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Active" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "differentiation-strategies") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Tiered Assignments</span><div className="mt-1.5 text-2xl font-bold">38</div><p className="mt-1 text-[11px] text-muted-foreground">In use</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Flexible Groups</span><div className="mt-1.5 text-2xl font-bold">52</div><p className="mt-1 text-[11px] text-muted-foreground">Active</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Adaptive Resources</span><div className="mt-1.5 text-2xl font-bold">96</div><p className="mt-1 text-[11px] text-muted-foreground">Linked</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Differentiation Strategies</CardTitle><CardDescription className="text-xs">Tiered assignments, flexible grouping and adaptive resources.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Strategy</TableHead><TableHead className="text-xs">Subject</TableHead><TableHead className="text-xs">Cohorts</TableHead><TableHead className="text-xs">Effect</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { strategy: "Tiered Problem Sets", subject: "Mathematics", cohorts: 14, effect: "+8%", status: "Active" },
                  { strategy: "Leveled Reading", subject: "English", cohorts: 16, effect: "+6%", status: "Active" },
                  { strategy: "Station Rotation", subject: "Science", cohorts: 10, effect: "+5%", status: "Active" },
                  { strategy: "Choice Boards", subject: "History", cohorts: 8, effect: "+4%", status: "Trial" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.strategy}</TableCell>
                    <TableCell className="text-xs">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.cohorts}</TableCell>
                    <TableCell className="text-xs text-emerald-600">{row.effect}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Active" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "progress-tracking") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Milestones Hit</span><div className="mt-1.5 text-2xl font-bold">1,180</div><p className="mt-1 text-[11px] text-muted-foreground">This term</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Avg. Velocity</span><div className="mt-1.5 text-2xl font-bold">3.4/wk</div><p className="mt-1 text-[11px] text-muted-foreground">Per student</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Off Pace</span><div className="mt-1.5 text-2xl font-bold text-amber-600">88</div><p className="mt-1 text-[11px] text-muted-foreground">Need intervention</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Individual Milestone Progress</CardTitle><CardDescription className="text-xs">Individual milestone velocity and attainment curves.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Student</TableHead><TableHead className="text-xs">Plan</TableHead><TableHead className="text-xs">Milestones</TableHead><TableHead className="text-xs">Velocity</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { student: "Aarav S.", plan: "Accel-Reading", milestones: "12/15", velocity: "4.0/wk", status: "On Track" },
                  { student: "Diya P.", plan: "IEP-Lab", milestones: "9/14", velocity: "3.0/wk", status: "On Track" },
                  { student: "Rohan V.", plan: "Remedial-Math", milestones: "6/14", velocity: "2.0/wk", status: "Off Pace" },
                  { student: "Ananya I.", plan: "Enrich-Hist", milestones: "13/15", velocity: "4.5/wk", status: "On Track" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.student}</TableCell>
                    <TableCell className="text-xs">{row.plan}</TableCell>
                    <TableCell className="text-xs">{row.milestones}</TableCell>
                    <TableCell className="text-xs">{row.velocity}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "On Track" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Skill Integration Within Academics ───────────────────────────────────────
function SkillIntegrationContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Skills Mapped</span><Award className="size-4 text-primary" /></div>
            <div className="mt-2 text-2xl font-bold">36</div><p className="mt-1 text-[11px] text-muted-foreground">Across subjects</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Avg. Attainment</span><Target className="size-4 text-emerald-500" /></div>
            <div className="mt-2 text-2xl font-bold">74%</div><p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Competency</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Rubrics</span><FileText className="size-4 text-blue-500" /></div>
            <div className="mt-2 text-2xl font-bold">22</div><p className="mt-1 text-[11px] text-muted-foreground">Cross-curricular</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Badges Earned</span><Award className="size-4 text-amber-500" /></div>
            <div className="mt-2 text-2xl font-bold">540</div><p className="mt-1 text-[11px] text-muted-foreground">Student awards</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Skill Matrix Attainment</CardTitle><CardDescription className="text-xs">Skill matrix integration and competency score distribution.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Skill</TableHead><TableHead className="text-xs">Category</TableHead><TableHead className="text-xs">Mapped Subjects</TableHead><TableHead className="text-xs">Attainment</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { skill: "Critical Thinking", category: "Cognitive", subjects: 6, attainment: "78%", status: "Strong" },
                  { skill: "Communication", category: "Soft", subjects: 8, attainment: "71%", status: "Developing" },
                  { skill: "Collaboration", category: "Soft", subjects: 5, attainment: "69%", status: "Developing" },
                  { skill: "Creativity", category: "Cognitive", subjects: 4, attainment: "64%", status: "Needs Focus" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.skill}</TableCell>
                    <TableCell className="text-xs">{row.category}</TableCell>
                    <TableCell className="text-xs">{row.subjects}</TableCell>
                    <TableCell className="text-xs">{row.attainment}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Strong" ? "default" : row.status === "Needs Focus" ? "secondary" : "outline"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "skill-framework") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Competencies</span><div className="mt-1.5 text-2xl font-bold">21</div><p className="mt-1 text-[11px] text-muted-foreground">Defined</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Framework Tiers</span><div className="mt-1.5 text-2xl font-bold">4</div><p className="mt-1 text-[11px] text-muted-foreground">Levels</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Cross-Curricular</span><div className="mt-1.5 text-2xl font-bold">9</div><p className="mt-1 text-[11px] text-muted-foreground">Skills</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Skill Framework</CardTitle><CardDescription className="text-xs">Critical thinking, communication, collaboration and creativity.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Competency</TableHead><TableHead className="text-xs">Tier</TableHead><TableHead className="text-xs">Description</TableHead><TableHead className="text-xs">Weight</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { comp: "Critical Thinking", tier: "T3", desc: "Analyse & evaluate", weight: "25%", status: "Active" },
                  { comp: "Communication", tier: "T2", desc: "Express clearly", weight: "20%", status: "Active" },
                  { comp: "Collaboration", tier: "T2", desc: "Work in teams", weight: "20%", status: "Active" },
                  { comp: "Creativity", tier: "T1", desc: "Generate ideas", weight: "15%", status: "Active" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.comp}</TableCell>
                    <TableCell className="text-xs">{row.tier}</TableCell>
                    <TableCell className="text-xs">{row.desc}</TableCell>
                    <TableCell className="text-xs">{row.weight}</TableCell>
                    <TableCell className="text-xs"><Badge variant="default" className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "skill-mapping") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Mapped Lessons</span><div className="mt-1.5 text-2xl font-bold">186</div><p className="mt-1 text-[11px] text-muted-foreground">Tagged</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Rubrics</span><div className="mt-1.5 text-2xl font-bold">22</div><p className="mt-1 text-[11px] text-muted-foreground">Built</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Coverage</span><div className="mt-1.5 text-2xl font-bold">83%</div><p className="mt-1 text-[11px] text-muted-foreground">Of subjects</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Cross-Curricular Skill Mapping</CardTitle><CardDescription className="text-xs">Cross-curricular competency rubrics mapped to subject lessons.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Subject</TableHead><TableHead className="text-xs">Skill</TableHead><TableHead className="text-xs">Lessons</TableHead><TableHead className="text-xs">Rubric</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { subject: "Mathematics", skill: "Critical Thinking", lessons: 32, rubric: "CT-Math", status: "Mapped" },
                  { subject: "English", skill: "Communication", lessons: 28, rubric: "COM-Eng", status: "Mapped" },
                  { subject: "Science", skill: "Collaboration", lessons: 24, rubric: "COL-Sci", status: "Mapped" },
                  { subject: "Art", skill: "Creativity", lessons: 16, rubric: "CRE-Art", status: "Draft" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.subject}</TableCell>
                    <TableCell className="text-xs">{row.skill}</TableCell>
                    <TableCell className="text-xs">{row.lessons}</TableCell>
                    <TableCell className="text-xs font-mono text-muted-foreground">{row.rubric}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Mapped" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "activity-integration") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Embedded Tasks</span><div className="mt-1.5 text-2xl font-bold">94</div><p className="mt-1 text-[11px] text-muted-foreground">This term</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Classrooms</span><div className="mt-1.5 text-2xl font-bold">38</div><p className="mt-1 text-[11px] text-muted-foreground">Using rubrics</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Feedback Rate</span><div className="mt-1.5 text-2xl font-bold">81%</div><p className="mt-1 text-[11px] text-muted-foreground">Timely</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Activity Skill Integration</CardTitle><CardDescription className="text-xs">Skill-building rubrics embedded inside everyday classroom tasks.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Activity</TableHead><TableHead className="text-xs">Skill</TableHead><TableHead className="text-xs">Class</TableHead><TableHead className="text-xs">Assessed</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { activity: "Group Lab Report", skill: "Collaboration", cls: "Grade 9 Sci", assessed: "Yes", status: "Active" },
                  { activity: "Debate Prep", skill: "Communication", cls: "Grade 10 Eng", assessed: "Yes", status: "Active" },
                  { activity: "Design Sprint", skill: "Creativity", cls: "Grade 8 Art", assessed: "No", status: "Trial" },
                  { activity: "Problem Set", skill: "Critical Thinking", cls: "Grade 11 Math", assessed: "Yes", status: "Active" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.activity}</TableCell>
                    <TableCell className="text-xs">{row.skill}</TableCell>
                    <TableCell className="text-xs">{row.cls}</TableCell>
                    <TableCell className="text-xs">{row.assessed}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Active" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "skill-progress") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Portfolios</span><div className="mt-1.5 text-2xl font-bold">640</div><p className="mt-1 text-[11px] text-muted-foreground">Tracked</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Avg. Growth</span><div className="mt-1.5 text-2xl font-bold">+9%</div><p className="mt-1 text-[11px] text-muted-foreground">Term over term</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Mastery Reached</span><div className="mt-1.5 text-2xl font-bold">312</div><p className="mt-1 text-[11px] text-muted-foreground">Students</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Student Competency Portfolio</CardTitle><CardDescription className="text-xs">Student competency portfolio and skill badge achievements.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Student</TableHead><TableHead className="text-xs">Top Skill</TableHead><TableHead className="text-xs">Badges</TableHead><TableHead className="text-xs">Growth</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { student: "Aarav S.", top: "Critical Thinking", badges: 5, growth: "+12%", status: "Mastery" },
                  { student: "Diya P.", top: "Collaboration", badges: 4, growth: "+8%", status: "Developing" },
                  { student: "Rohan V.", top: "Creativity", badges: 3, growth: "+6%", status: "Developing" },
                  { student: "Ananya I.", top: "Communication", badges: 6, growth: "+14%", status: "Mastery" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.student}</TableCell>
                    <TableCell className="text-xs">{row.top}</TableCell>
                    <TableCell className="text-xs">{row.badges}</TableCell>
                    <TableCell className="text-xs text-emerald-600">{row.growth}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Mastery" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Research & Knowledge Building ────────────────────────────────────────────
function ResearchKnowledgeContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Active Projects</span><Microscope className="size-4 text-primary" /></div>
            <div className="mt-2 text-2xl font-bold">47</div><p className="mt-1 text-[11px] text-muted-foreground">Ongoing</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Theses</span><FileText className="size-4 text-emerald-500" /></div>
            <div className="mt-2 text-2xl font-bold">23</div><p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Submitted</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Grants</span><Award className="size-4 text-blue-500" /></div>
            <div className="mt-2 text-2xl font-bold">12</div><p className="mt-1 text-[11px] text-muted-foreground">Funded</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Publications</span><BookOpen className="size-4 text-amber-500" /></div>
            <div className="mt-2 text-2xl font-bold">58</div><p className="mt-1 text-[11px] text-muted-foreground">Published</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Research Initiatives</CardTitle><CardDescription className="text-xs">Active research initiatives, thesis submissions and grant stats.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Project</TableHead><TableHead className="text-xs">Domain</TableHead><TableHead className="text-xs">Lead</TableHead><TableHead className="text-xs">Progress</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { project: "Renewable Microgrids", domain: "Physics", lead: "Dr. Rao", progress: "72%", status: "Active" },
                  { project: "Language Acquisition AI", domain: "Linguistics", lead: "Dr. Lee", progress: "58%", status: "Active" },
                  { project: "Local History Archive", domain: "History", lead: "Ms. Sen", progress: "40%", status: "Active" },
                  { project: "Biodiversity Survey", domain: "Biology", lead: "Dr. Menon", progress: "85%", status: "Completing" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.project}</TableCell>
                    <TableCell className="text-xs">{row.domain}</TableCell>
                    <TableCell className="text-xs">{row.lead}</TableCell>
                    <TableCell className="text-xs">{row.progress}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Active" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "research-projects") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Student Projects</span><div className="mt-1.5 text-2xl font-bold">31</div><p className="mt-1 text-[11px] text-muted-foreground">Registered</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Faculty Projects</span><div className="mt-1.5 text-2xl font-bold">16</div><p className="mt-1 text-[11px] text-muted-foreground">Mentored</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Science Fair</span><div className="mt-1.5 text-2xl font-bold">28</div><p className="mt-1 text-[11px] text-muted-foreground">Entries</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Research Projects</CardTitle><CardDescription className="text-xs">Student and faculty research investigations and science fair projects.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Project</TableHead><TableHead className="text-xs">Type</TableHead><TableHead className="text-xs">Mentor</TableHead><TableHead className="text-xs">Stage</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { project: "Solar Water Purifier", type: "Science Fair", mentor: "Dr. Rao", stage: "Prototype", status: "Active" },
                  { project: "Sentiment Analysis", type: "Faculty", mentor: "Ms. Garcia", stage: "Analysis", status: "Active" },
                  { project: "Folk Tales Archive", type: "Student", mentor: "Ms. Sen", stage: "Collection", status: "Active" },
                  { project: "Pollinator Study", type: "Science Fair", mentor: "Dr. Menon", stage: "Reporting", status: "Review" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.project}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.mentor}</TableCell>
                    <TableCell className="text-xs">{row.stage}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Active" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "knowledge-resources") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Journals</span><div className="mt-1.5 text-2xl font-bold">120</div><p className="mt-1 text-[11px] text-muted-foreground">Subscribed</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Citation DBs</span><div className="mt-1.5 text-2xl font-bold">8</div><p className="mt-1 text-[11px] text-muted-foreground">Linked</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Methodology Guides</span><div className="mt-1.5 text-2xl font-bold">34</div><p className="mt-1 text-[11px] text-muted-foreground">Curated</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Knowledge Resources</CardTitle><CardDescription className="text-xs">Academic journals, citation databases and research methodology guides.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Resource</TableHead><TableHead className="text-xs">Type</TableHead><TableHead className="text-xs">Access</TableHead><TableHead className="text-xs">Items</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { resource: "Journal of Education", type: "Journal", access: "Open", items: "4.2k", status: "Active" },
                  { resource: "CiteBase", type: "Database", access: "Licensed", items: "1.1M", status: "Active" },
                  { resource: "Research Methods Pack", type: "Guide", access: "Internal", items: "34", status: "Active" },
                  { resource: "Archive Repository", type: "Repository", access: "Open", items: "560", status: "Active" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.resource}</TableCell>
                    <TableCell className="text-xs">{row.type}</TableCell>
                    <TableCell className="text-xs">{row.access}</TableCell>
                    <TableCell className="text-xs">{row.items}</TableCell>
                    <TableCell className="text-xs"><Badge variant="default" className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "publications") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Papers</span><div className="mt-1.5 text-2xl font-bold">42</div><p className="mt-1 text-[11px] text-muted-foreground">Peer-reviewed</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">School Journal</span><div className="mt-1.5 text-2xl font-bold">3</div><p className="mt-1 text-[11px] text-muted-foreground">Issues/yr</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Proceedings</span><div className="mt-1.5 text-2xl font-bold">13</div><p className="mt-1 text-[11px] text-muted-foreground">Annual conf.</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Publications</CardTitle><CardDescription className="text-xs">Published papers, school journals and annual conference proceedings.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Title</TableHead><TableHead className="text-xs">Authors</TableHead><TableHead className="text-xs">Venue</TableHead><TableHead className="text-xs">Year</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { title: "Adaptive Learning at Scale", authors: "Rao, Lee", venue: "EduJ", year: "2026", status: "Published" },
                  { title: "Local Biodiversity Index", authors: "Menon, Sen", venue: "SciConf", year: "2025", status: "Published" },
                  { title: "Oracy in Primary", authors: "Rivera", venue: "SchoolJ", year: "2026", status: "In Press" },
                  { title: "AI Tutoring Ethics", authors: "Garcia", venue: "EduJ", year: "2026", status: "Submitted" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.title}</TableCell>
                    <TableCell className="text-xs">{row.authors}</TableCell>
                    <TableCell className="text-xs">{row.venue}</TableCell>
                    <TableCell className="text-xs">{row.year}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Published" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "research-tracking") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Milestones Met</span><div className="mt-1.5 text-2xl font-bold">128</div><p className="mt-1 text-[11px] text-muted-foreground">This term</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Ethics Approvals</span><div className="mt-1.5 text-2xl font-bold">19</div><p className="mt-1 text-[11px] text-muted-foreground">Cleared</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Mentor Reviews</span><div className="mt-1.5 text-2xl font-bold">64</div><p className="mt-1 text-[11px] text-muted-foreground">Completed</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Research Tracking</CardTitle><CardDescription className="text-xs">Milestone reviews, ethics approvals and mentor evaluations.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Project</TableHead><TableHead className="text-xs">Milestone</TableHead><TableHead className="text-xs">Ethics</TableHead><TableHead className="text-xs">Mentor</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { project: "Microgrids", milestone: "Prototype", ethics: "Approved", mentor: "Dr. Rao", status: "On Track" },
                  { project: "Lang AI", milestone: "Dataset", ethics: "Approved", mentor: "Dr. Lee", status: "On Track" },
                  { project: "History Archive", milestone: "Catalog", ethics: "Pending", mentor: "Ms. Sen", status: "Blocked" },
                  { project: "Bio Survey", milestone: "Publish", ethics: "Approved", mentor: "Dr. Menon", status: "On Track" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.project}</TableCell>
                    <TableCell className="text-xs">{row.milestone}</TableCell>
                    <TableCell className="text-xs">{row.ethics}</TableCell>
                    <TableCell className="text-xs">{row.mentor}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "On Track" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// ─── Monitoring Learning Progress ─────────────────────────────────────────────
function MonitoringProgressContent({ submodule, screen }) {
  if (screen.id === "overview") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Avg. Performance</span><TrendingUp className="size-4 text-primary" /></div>
            <div className="mt-2 text-2xl font-bold">73%</div><p className="mt-1 text-[11px] text-muted-foreground">Cohort mastery</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">At-Risk</span><Clock className="size-4 text-amber-500" /></div>
            <div className="mt-2 text-2xl font-bold">96</div><p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">Need intervention</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Interventions</span><Activity className="size-4 text-blue-500" /></div>
            <div className="mt-2 text-2xl font-bold">54</div><p className="mt-1 text-[11px] text-muted-foreground">Active plans</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">Benchmark Met</span><CheckCircle2 className="size-4 text-emerald-500" /></div>
            <div className="mt-2 text-2xl font-bold">81%</div><p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Of students</p>
          </Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Performance & Early-Warning</CardTitle><CardDescription className="text-xs">Real-time academic performance radar and early-warning alerts.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Grade</TableHead><TableHead className="text-xs">Avg. Score</TableHead><TableHead className="text-xs">Mastery</TableHead><TableHead className="text-xs">At-Risk</TableHead><TableHead className="text-xs">Trend</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { grade: "Grade 6", score: "78%", mastery: "82%", risk: "12", trend: "▲" },
                  { grade: "Grade 7", score: "74%", mastery: "79%", risk: "18", trend: "▲" },
                  { grade: "Grade 8", score: "71%", mastery: "75%", risk: "24", trend: "▼" },
                  { grade: "Grade 9", score: "69%", mastery: "72%", risk: "21", trend: "—" },
                  { grade: "Grade 10", score: "76%", mastery: "80%", risk: "14", trend: "▲" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.grade}</TableCell>
                    <TableCell className="text-xs">{row.score}</TableCell>
                    <TableCell className="text-xs">{row.mastery}</TableCell>
                    <TableCell className="text-xs text-amber-600">{row.risk}</TableCell>
                    <TableCell className="text-xs">{row.trend}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "progress-overview") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Mastery Index</span><div className="mt-1.5 text-2xl font-bold">77%</div><p className="mt-1 text-[11px] text-muted-foreground">Overall</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Grade Levels</span><div className="mt-1.5 text-2xl font-bold">8</div><p className="mt-1 text-[11px] text-muted-foreground">Tracked</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Quarterly Trend</span><div className="mt-1.5 text-2xl font-bold">+4%</div><p className="mt-1 text-[11px] text-muted-foreground">vs Q1</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Progress Overview</CardTitle><CardDescription className="text-xs">Grade-level distribution, mastery index and quarterly trends.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Grade</TableHead><TableHead className="text-xs">Students</TableHead><TableHead className="text-xs">Mastery</TableHead><TableHead className="text-xs">Q1</TableHead><TableHead className="text-xs">Q2</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { grade: "Grade 6", students: 180, mastery: "82%", q1: "76%", q2: "82%" },
                  { grade: "Grade 7", students: 165, mastery: "79%", q1: "73%", q2: "79%" },
                  { grade: "Grade 8", students: 172, mastery: "75%", q1: "74%", q2: "75%" },
                  { grade: "Grade 9", students: 158, mastery: "72%", q1: "70%", q2: "72%" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.grade}</TableCell>
                    <TableCell className="text-xs">{row.students}</TableCell>
                    <TableCell className="text-xs">{row.mastery}</TableCell>
                    <TableCell className="text-xs">{row.q1}</TableCell>
                    <TableCell className="text-xs">{row.q2}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "student-progress") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Report Cards</span><div className="mt-1.5 text-2xl font-bold">820</div><p className="mt-1 text-[11px] text-muted-foreground">Generated</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Subjects Tracked</span><div className="mt-1.5 text-2xl font-bold">12</div><p className="mt-1 text-[11px] text-muted-foreground">Per student</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Improving</span><div className="mt-1.5 text-2xl font-bold">62%</div><p className="mt-1 text-[11px] text-muted-foreground">Of cohort</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Student Progress Report</CardTitle><CardDescription className="text-xs">Granular student report cards, subject grades and trend charts.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Student</TableHead><TableHead className="text-xs">Grade</TableHead><TableHead className="text-xs">Avg</TableHead><TableHead className="text-xs">Trend</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { student: "Aarav S.", grade: "Grade 8", avg: "84%", trend: "▲", status: "On Track" },
                  { student: "Diya P.", grade: "Grade 8", avg: "79%", trend: "▲", status: "On Track" },
                  { student: "Rohan V.", grade: "Grade 7", avg: "58%", trend: "▼", status: "At Risk" },
                  { student: "Ananya I.", grade: "Grade 9", avg: "88%", trend: "▲", status: "On Track" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.student}</TableCell>
                    <TableCell className="text-xs">{row.grade}</TableCell>
                    <TableCell className="text-xs">{row.avg}</TableCell>
                    <TableCell className="text-xs">{row.trend}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "On Track" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "performance-tracking") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Cohort Benchmarks</span><div className="mt-1.5 text-2xl font-bold">12</div><p className="mt-1 text-[11px] text-muted-foreground">Defined</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Exam Percentile</span><div className="mt-1.5 text-2xl font-bold">68th</div><p className="mt-1 text-[11px] text-muted-foreground">Median</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">SLA Met</span><div className="mt-1.5 text-2xl font-bold">91%</div><p className="mt-1 text-[11px] text-muted-foreground">Targets</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Performance Tracking</CardTitle><CardDescription className="text-xs">Cohort benchmarks, exam percentiles and SLA metrics.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Cohort</TableHead><TableHead className="text-xs">Benchmark</TableHead><TableHead className="text-xs">Percentile</TableHead><TableHead className="text-xs">SLA</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { cohort: "Grade 6 A", benchmark: "75%", percentile: "72nd", sla: "94%", status: "Met" },
                  { cohort: "Grade 7 B", benchmark: "70%", percentile: "65th", sla: "88%", status: "Met" },
                  { cohort: "Grade 8 C", benchmark: "72%", percentile: "58th", sla: "79%", status: "Missed" },
                  { cohort: "Grade 9 A", benchmark: "74%", percentile: "70th", sla: "92%", status: "Met" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.cohort}</TableCell>
                    <TableCell className="text-xs">{row.benchmark}</TableCell>
                    <TableCell className="text-xs">{row.percentile}</TableCell>
                    <TableCell className="text-xs">{row.sla}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Met" ? "default" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (screen.id === "intervention-tracking") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Open Plans</span><div className="mt-1.5 text-2xl font-bold">54</div><p className="mt-1 text-[11px] text-muted-foreground">Active</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Remedial Tasks</span><div className="mt-1.5 text-2xl font-bold">210</div><p className="mt-1 text-[11px] text-muted-foreground">Assigned</p></Card>
          <Card className="p-4"><span className="text-xs font-medium text-muted-foreground">Closed (30d)</span><div className="mt-1.5 text-2xl font-bold">38</div><p className="mt-1 text-[11px] text-muted-foreground">Resolved</p></Card>
        </div>
        <Card>
          <CardHeader className="p-4 pb-2"><CardTitle className="text-sm font-semibold">Intervention Tracking</CardTitle><CardDescription className="text-xs">Targeted support plans, remedial assignments and progress logs.</CardDescription></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead className="text-xs">Student</TableHead><TableHead className="text-xs">Focus</TableHead><TableHead className="text-xs">Owner</TableHead><TableHead className="text-xs">Progress</TableHead><TableHead className="text-xs">Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { student: "Rohan V.", focus: "Maths Foundations", owner: "Mr. Iyer", progress: "45%", status: "Active" },
                  { student: "Sara T.", focus: "Reading Fluency", owner: "Dr. Lee", progress: "60%", status: "Active" },
                  { student: "Dev M.", focus: "Lab Skills", owner: "Dr. Rao", progress: "80%", status: "Closing" },
                  { student: "Nia K.", focus: "Writing", owner: "Ms. Rivera", progress: "100%", status: "Closed" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-xs font-medium">{row.student}</TableCell>
                    <TableCell className="text-xs">{row.focus}</TableCell>
                    <TableCell className="text-xs">{row.owner}</TableCell>
                    <TableCell className="text-xs">{row.progress}</TableCell>
                    <TableCell className="text-xs"><Badge variant={row.status === "Closed" ? "default" : row.status === "Active" ? "outline" : "secondary"} className="text-[10px]">{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <GenericScreenContent submodule={submodule} screen={screen} />;
}

// Generic structured screen content — fallback for any unhandled screen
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
