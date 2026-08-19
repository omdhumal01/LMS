import {
  FileText,
  ClipboardList,
  CalendarDays,
  Database,
  GraduationCap,
  Award,
  BarChart3,
} from "lucide-react";

export const ICON_MAP = {
  FileText,
  ClipboardList,
  CalendarDays,
  Database,
  GraduationCap,
  Award,
  BarChart3,
};

export const ASSESSMENTS_EXAMS_CONFIG = {
  title: "Assessments & Exams",
  description: "Comprehensive management of assessment planning, examinations, grading, and reporting.",
  categories: [
    {
      id: "assessments-exams-management",
      name: "MANAGEMENT",
      submodules: [
        {
          slug: "assessment-planning-frameworks",
          name: "Assessment Planning & Frameworks",
          description: "Assessment policies, assessment weightage, assessment plans, and timelines.",
          iconName: "FileText",
          screens: [
            { id: "summary", name: "Summary" },
            { id: "plans", name: "Plans" },
            { id: "rules", name: "Rules" },
            { id: "schedule", name: "Schedule" },
          ],
        },
        {
          slug: "examination-management",
          name: "Examination Management",
          description: "Monitor exam operations, schedules, and administrative information.",
          iconName: "ClipboardList",
          screens: [
            { id: "summary", name: "Summary" },
            { id: "exams", name: "Exams" },
            { id: "types", name: "Types" },
            { id: "operations", name: "Operations" },
          ],
        },
        {
          slug: "exam-scheduling-calendar",
          name: "Exam Scheduling & Calendar",
          description: "Schedule exams, view calendar, and resolve clashes.",
          iconName: "CalendarDays",
          screens: [
            { id: "calendar", name: "Calendar" },
            { id: "schedule", name: "Schedule" },
            { id: "conflicts", name: "Conflicts" },
          ],
        },
        {
          slug: "question-bank-papers",
          name: "Question Bank & Papers",
          description: "Manage questions, compile papers, and define templates.",
          iconName: "Database",
          screens: [
            { id: "summary", name: "Summary" },
            { id: "questions", name: "Questions" },
            { id: "papers", name: "Papers" },
            { id: "templates", name: "Templates" },
          ],
        },
      ],
    },
    {
      id: "evaluation-results",
      name: "EVALUATION & RESULTS",
      submodules: [
        {
          slug: "evaluation-grading",
          name: "Evaluation & Grading",
          description: "Monitor grading rules, evaluation progress, and review workflows.",
          iconName: "GraduationCap",
          screens: [
            { id: "summary", name: "Summary" },
            { id: "grades", name: "Grades" },
            { id: "evaluation", name: "Evaluation" },
            { id: "review", name: "Review" },
            { id: "revaluation", name: "Revaluation" },
          ],
        },
        {
          slug: "results-report-cards",
          name: "Results & Report Cards",
          description: "Process results, generate report cards, and manage publication.",
          iconName: "Award",
          screens: [
            { id: "summary", name: "Summary" },
            { id: "results", name: "Results" },
            { id: "report-cards", name: "Report Cards" },
            { id: "publish", name: "Publish" },
          ],
        },
        {
          slug: "assessment-analytics",
          name: "Assessment Analytics",
          description: "Analyze grades, subjects, departments, and generate reports.",
          iconName: "BarChart3",
          screens: [
            { id: "summary", name: "Summary" },
            { id: "grades", name: "Grades" },
            { id: "subjects", name: "Subjects" },
            { id: "departments", name: "Departments" },
            { id: "reports", name: "Reports" },
          ],
        },
      ],
    },
  ],
};
