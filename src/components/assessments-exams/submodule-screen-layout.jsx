"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, MoreVertical, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ICON_MAP } from "@/lib/assessments-exams-config";

// Screen Components Imports
import { AssessmentPlanningScreen } from "./screens/assessment-planning";
import { ExaminationManagementScreen } from "./screens/examination-management";
import { ExamSchedulingScreen } from "./screens/exam-scheduling";
import { QuestionBankScreen } from "./screens/question-bank";
import { EvaluationGradingScreen } from "./screens/evaluation-grading";
import { ResultsReportCardsScreen } from "./screens/results-report-cards";
import { AssessmentAnalyticsScreen } from "./screens/assessment-analytics";

export function SubmoduleScreenLayout({ submodule, configTitle }) {
  const Icon = ICON_MAP[submodule.iconName] || Settings;

  // Determine which screen component to render based on the slug
  const renderScreen = (screenData) => {
    switch (submodule.slug) {
      case "assessment-planning-frameworks":
        return <AssessmentPlanningScreen screen={screenData} />;
      case "examination-management":
        return <ExaminationManagementScreen screen={screenData} />;
      case "exam-scheduling-calendar":
        return <ExamSchedulingScreen screen={screenData} />;
      case "question-bank-papers":
        return <QuestionBankScreen screen={screenData} />;
      case "evaluation-grading":
        return <EvaluationGradingScreen screen={screenData} />;
      case "results-report-cards":
        return <ResultsReportCardsScreen screen={screenData} />;
      case "assessment-analytics":
        return <AssessmentAnalyticsScreen screen={screenData} />;
      default:
        return (
          <div className="flex h-64 items-center justify-center rounded-lg border border-dashed text-muted-foreground">
            {screenData.name} screen content goes here.
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header section */}
      <div className="flex flex-col gap-4 border-b bg-background px-6 py-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/assessments-exams" className="hover:text-foreground transition-colors">
            ← Back to {configTitle}
          </Link>
        </div>
        
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  {submodule.name}
                </h1>
                <Badge variant="secondary" className="text-[10px] uppercase tracking-wider font-semibold">
                  Assessments
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {submodule.description}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="shrink-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs and Content */}
      <div className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-900/20">
        <div className="p-6">
          <Tabs defaultValue={submodule.screens[0].id} className="w-full">
            <TabsList className="mb-6 bg-transparent p-0 justify-start h-auto border-b w-full rounded-none gap-6">
              {submodule.screens.map((screen) => (
                <TabsTrigger
                  key={screen.id}
                  value={screen.id}
                  className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 py-3 text-sm font-medium text-muted-foreground hover:text-foreground data-[state=active]:text-foreground transition-none"
                >
                  {screen.name}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {submodule.screens.map((screen) => (
              <TabsContent key={screen.id} value={screen.id} className="mt-0 outline-none">
                {renderScreen(screen)}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
}
