"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock3,
  PlayCircle,
  Target,
  TrendingUp,
} from "lucide-react";

const recommendations = [
  {
    title: "Advanced JavaScript",
    description: "Improve your JavaScript programming skills",
    type: "Course",
    duration: "6 hours",
    icon: CodeIcon,
  },
  {
    title: "Problem Solving Techniques",
    description: "Strengthen your analytical thinking",
    type: "Learning Path",
    duration: "4 hours",
    icon: Brain,
  },
  {
    title: "Effective Communication",
    description: "Improve communication and presentation skills",
    type: "Skill",
    duration: "2 hours",
    icon: Target,
  },
];

const goals = [
  {
    title: "Improve JavaScript",
    progress: 72,
    target: "Complete advanced topics",
  },
  {
    title: "Improve Communication",
    progress: 55,
    target: "Complete communication modules",
  },
  {
    title: "Strengthen Problem Solving",
    progress: 80,
    target: "Complete 20 practice problems",
  },
];

function CodeIcon({ className }) {
  return <BookOpen className={className} />;
}

export default function PersonalizedLearningPage() {
  return (
    <main className="space-y-8 p-6">

      {/* Header */}
      <div>
        <p className="text-sm text-muted-foreground">
          Academics & Learning / Development
        </p>

        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
          Personalized Learning
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Learning recommendations and goals based on your progress.
        </p>
      </div>

      {/* Learning Overview */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Current Plan
            </p>

            <BookOpen className="size-5 text-muted-foreground" />
          </div>

          <p className="mt-3 text-xl font-semibold">
            Frontend Development
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            8 modules remaining
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Completed
            </p>

            <CheckCircle2 className="size-5 text-muted-foreground" />
          </div>

          <p className="mt-3 text-3xl font-semibold">
            18
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Learning activities
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Learning Time
            </p>

            <Clock3 className="size-5 text-muted-foreground" />
          </div>

          <p className="mt-3 text-3xl font-semibold">
            14h
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            This month
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Overall Progress
            </p>

            <TrendingUp className="size-5 text-muted-foreground" />
          </div>

          <p className="mt-3 text-3xl font-semibold">
            68%
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Current learning plan
          </p>
        </div>

      </section>

      {/* Current Learning Plan */}
      <section className="rounded-xl border bg-card p-5">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="font-semibold">
              My Learning Plan
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Continue where you left off
            </p>
          </div>

          <Link
            href="/academics-learning/personalized/plan"
            className="text-sm font-medium text-primary hover:underline"
          >
            View plan
          </Link>

        </div>

        <div className="mt-5 rounded-xl border bg-muted/30 p-5">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <PlayCircle className="size-6" />
            </div>

            <div className="min-w-0 flex-1">

              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="font-medium">
                    React Hooks & State Management
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Module 4 of 8
                  </p>
                </div>

                <span className="text-sm font-medium">
                  64%
                </span>

              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: "64%" }}
                />
              </div>

            </div>

            <Link
              href="/academics-learning/personalized/continue"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Continue
              <ArrowRight className="size-4" />
            </Link>

          </div>

        </div>

      </section>

      {/* Recommendations */}
      <section>

        <div className="mb-4">
          <h2 className="font-semibold">
            Recommended for You
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Learning resources selected based on your progress and goals.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">

          {recommendations.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href="/academics-learning/personalized/recommendations"
                className="group rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
              >

                <div className="flex items-center justify-between">

                  <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                    <Icon className="size-5" />
                  </div>

                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />

                </div>

                <p className="mt-4 text-xs font-medium text-muted-foreground">
                  {item.type}
                </p>

                <h3 className="mt-1 font-medium">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock3 className="size-3.5" />
                  {item.duration}
                </div>

              </Link>
            );
          })}

        </div>

      </section>

      {/* Goals */}
      <section className="rounded-xl border bg-card p-5">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="font-semibold">
              Learning Goals
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Track the goals you are currently working toward.
            </p>
          </div>

          <Link
            href="/academics-learning/personalized/goals"
            className="text-sm font-medium text-primary hover:underline"
          >
            Manage goals
          </Link>

        </div>

        <div className="mt-5 divide-y">

          {goals.map((goal) => (
            <div
              key={goal.title}
              className="py-4 first:pt-0 last:pb-0"
            >

              <div className="flex items-center justify-between gap-4">

                <div>
                  <p className="font-medium">
                    {goal.title}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {goal.target}
                  </p>
                </div>

                <span className="text-sm font-medium">
                  {goal.progress}%
                </span>

              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${goal.progress}%` }}
                />
              </div>

            </div>
          ))}

        </div>

      </section>

    </main>
  );
}