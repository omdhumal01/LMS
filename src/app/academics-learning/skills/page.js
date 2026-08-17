"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Brain,
  CheckCircle2,
  ChevronRight,
  Code2,
  MessageSquare,
  Target,
  Users,
} from "lucide-react";

const skills = [
  {
    name: "Problem Solving",
    category: "Technical",
    level: "Advanced",
    progress: 85,
    icon: Brain,
  },
  {
    name: "JavaScript",
    category: "Technical",
    level: "Intermediate",
    progress: 72,
    icon: Code2,
  },
  {
    name: "Communication",
    category: "Soft Skill",
    level: "Intermediate",
    progress: 68,
    icon: MessageSquare,
  },
  {
    name: "Teamwork",
    category: "Soft Skill",
    level: "Advanced",
    progress: 82,
    icon: Users,
  },
];

const developmentAreas = [
  "Leadership",
  "Presentation Skills",
  "Time Management",
];

export default function SkillsPage() {
  return (
    <main className="space-y-8 p-6">

      {/* Header */}
      <div>
        <p className="text-sm text-muted-foreground">
          Academics & Learning / Development
        </p>

        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
          Skills & Competencies
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Understand your strengths and track the skills you are developing.
        </p>
      </div>

      {/* Overview */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Total Skills
            </p>

            <Target className="size-5 text-muted-foreground" />
          </div>

          <p className="mt-3 text-3xl font-semibold">
            12
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Skills being tracked
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Advanced
            </p>

            <Award className="size-5 text-muted-foreground" />
          </div>

          <p className="mt-3 text-3xl font-semibold">
            4
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Strong competencies
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Developing
            </p>

            <Brain className="size-5 text-muted-foreground" />
          </div>

          <p className="mt-3 text-3xl font-semibold">
            5
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Skills currently improving
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Overall Level
            </p>

            <CheckCircle2 className="size-5 text-muted-foreground" />
          </div>

          <p className="mt-3 text-3xl font-semibold">
            76%
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Overall competency
          </p>
        </div>

      </section>

      {/* Skills */}
      <section className="rounded-xl border bg-card">

        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="font-semibold">
              Your Skills
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Your current skill levels
            </p>
          </div>

          <Link
            href="/academics-learning/skills/all"
            className="text-sm font-medium text-primary hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="divide-y">

          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <Link
                key={skill.name}
                href={`/academics-learning/skills/${skill.name
                  .toLowerCase()
                  .replaceAll(" ", "-")}`}
                className="group flex items-center gap-4 p-5 transition-colors hover:bg-muted/40"
              >

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-5" />
                </div>

                <div className="min-w-0 flex-1">

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium">
                        {skill.name}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {skill.category} · {skill.level}
                      </p>
                    </div>

                    <span className="text-sm font-medium">
                      {skill.progress}%
                    </span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${skill.progress}%` }}
                    />
                  </div>

                </div>

                <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />

              </Link>
            );
          })}

        </div>

      </section>

      {/* Development */}
      <section className="grid gap-6 lg:grid-cols-2">

        <div className="rounded-xl border bg-card p-5">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">
                Skills I'm Developing
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Focus areas for your development
              </p>
            </div>

            <Brain className="size-5 text-muted-foreground" />
          </div>

          <div className="mt-5 space-y-3">

            {developmentAreas.map((skill) => (
              <div
                key={skill}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <span className="text-sm font-medium">
                  {skill}
                </span>

                <span className="text-xs text-muted-foreground">
                  In progress
                </span>
              </div>
            ))}

          </div>

          <Link
            href="/academics-learning/skills/development"
            className="mt-5 flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            View development plan
            <ArrowRight className="size-4" />
          </Link>

        </div>

        {/* Assessment */}
        <div className="rounded-xl border bg-card p-5">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">
                Skill Assessments
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Evaluate and improve your competencies
              </p>
            </div>

            <CheckCircle2 className="size-5 text-muted-foreground" />
          </div>

          <div className="mt-5 rounded-lg bg-muted/50 p-4">

            <p className="text-sm font-medium">
              JavaScript Assessment
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Assessment available
            </p>

            <Link
              href="/academics-learning/skills/assessments"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View assessments
              <ArrowRight className="size-4" />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}