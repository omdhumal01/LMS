"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ChevronRight, BookOpen, Clock, Users, BookCheck, ClipboardList } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardTitle, CardDescription, CardContent, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ACADEMICS_CONFIG, ICON_MAP } from "@/lib/academics-learning-config";

export default function AcademicsLearningPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [academicYear, setAcademicYear] = React.useState("2026-2027");
  const [campus, setCampus] = React.useState("all");

  const filteredCategories = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return ACADEMICS_CONFIG.categories;

    return ACADEMICS_CONFIG.categories
      .map((cat) => {
        const matchingSubs = cat.submodules.filter((sub) => {
          return (
            sub.name.toLowerCase().includes(query) ||
            sub.description.toLowerCase().includes(query)
          );
        });

        return {
          ...cat,
          submodules: matchingSubs,
        };
      })
      .filter((cat) => cat.submodules.length > 0);
  }, [searchQuery]);

  const kpis = [
    {
      title: "Active Curricula",
      value: "42",
      description: "Across all grades",
      icon: BookOpen,
      trend: "+3 from last year",
      trendUp: true,
    },
    {
      title: "Classes / Sections",
      value: "156",
      description: "Total active sections",
      icon: Users,
      trend: "Fully staffed",
      trendUp: true,
    },
    {
      title: "Curriculum Coverage",
      value: "68%",
      description: "Average across subjects",
      icon: BookCheck,
      trend: "+4% vs schedule",
      trendUp: true,
    },
    {
      title: "Lessons Delivered",
      value: "12,450",
      description: "Of 18,200 planned",
      icon: Clock,
      trend: "On track",
      trendUp: true,
    },
    {
      title: "Pending Approvals",
      value: "14",
      description: "Require attention",
      icon: ClipboardList,
      trend: "Action needed",
      trendUp: false,
    },
  ];

  return (
    <div className="flex-1 space-y-8 p-6">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <BookOpen className="size-6 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {ACADEMICS_CONFIG.title}
            </h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl">
            {ACADEMICS_CONFIG.description}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Select value={academicYear} onValueChange={setAcademicYear}>
            <SelectTrigger className="w-[160px] h-9 text-sm">
              <SelectValue placeholder="Academic Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025-2026">AY 2025-2026</SelectItem>
              <SelectItem value="2026-2027">AY 2026-2027 (Current)</SelectItem>
              <SelectItem value="2027-2028">AY 2027-2028 (Plan)</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={campus} onValueChange={setCampus}>
            <SelectTrigger className="w-[180px] h-9 text-sm">
              <SelectValue placeholder="Select Campus" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Campuses</SelectItem>
              <SelectItem value="main">Main Campus</SelectItem>
              <SelectItem value="north">North Branch</SelectItem>
              <SelectItem value="south">South Branch</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index} className="flex flex-col justify-between hover:border-primary/20 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {kpi.title}
                </CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <div className="flex flex-col mt-1">
                  <span className="text-xs text-muted-foreground">{kpi.description}</span>
                  <span className={`text-xs font-medium mt-1 ${kpi.trendUp ? "text-emerald-600" : "text-amber-600"}`}>
                    {kpi.trend}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <hr className="border-border" />

      {/* Submodule Section Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Management Submodules</h2>
          <p className="text-sm text-muted-foreground">Navigate to specific academic operations</p>
        </div>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search submodules..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 pl-9 text-sm w-full"
          />
        </div>
      </div>

      {/* Submodule Categories & Cards */}
      {filteredCategories.length > 0 ? (
        <div className="space-y-8">
          {filteredCategories.map((category) => (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center gap-2 border-b pb-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  {category.name}
                </h3>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                  {category.submodules.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.submodules.map((submodule) => {
                  const Icon = ICON_MAP[submodule.iconName] || BookOpen;
                  return (
                    <Link
                      key={submodule.slug}
                      href={`/academics-learning/${submodule.slug}`}
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
                    >
                      <Card className="h-full transition-all duration-200 hover:border-primary/50 hover:bg-muted/30 hover:shadow-md p-5 flex flex-col justify-between">
                        <div className="flex items-start gap-4">
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <Icon className="size-5" />
                          </div>

                          <div className="min-w-0 flex-1 space-y-1.5">
                            <CardTitle className="text-sm font-bold leading-snug tracking-tight text-foreground line-clamp-1">
                              {submodule.name}
                            </CardTitle>
                            <CardDescription className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                              {submodule.description}
                            </CardDescription>
                          </div>

                          <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground mt-1" />
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed bg-muted/10 p-8 text-center">
          <BookOpen className="size-10 text-muted-foreground/30 mb-4" />
          <p className="text-sm font-medium text-foreground">No submodules found</p>
          <p className="mt-1 text-xs text-muted-foreground">
            No submodules match &ldquo;{searchQuery}&rdquo;. Try a different search term.
          </p>
        </div>
      )}
    </div>
  );
}