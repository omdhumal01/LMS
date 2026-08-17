"use client";

import Link from "next/link";

import {
  ArrowRight,
  BookOpen,
  Brain,
  ClipboardList,
  GraduationCap,
  Library,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

const quickAccess = [
  {
    title: "My Classes",
    description: "View your classes and subjects",
    href: "/academics-learning/classes",
    icon: Users,
  },
  {
    title: "Today's Lessons",
    description: "See today's learning schedule",
    href: "/academics-learning/lessons",
    icon: GraduationCap,
  },
  {
    title: "Assignments",
    description: "View pending and completed work",
    href: "/academics-learning/assignments",
    icon: ClipboardList,
  },
  {
    title: "My Progress",
    description: "Track your academic progress",
    href: "/academics-learning/progress",
    icon: TrendingUp,
  },
];

const sections = [
  {
    title: "Learning",
    items: [
      {
        title: "Curriculum",
        description: "Explore subjects, topics and learning outcomes",
        href: "/academics-learning/curriculum",
        icon: BookOpen,
      },
      {
        title: "Learning Materials",
        description: "Access notes, videos and study resources",
        href:"/academics-learning/learning-materials",
        icon: Library,
      },
    ],
  },
  {
    title: "Development",
    items: [
      {
        title: "Skills & Competencies",
        description: "Track your skills and competencies",
        href: "/academics-learning/skills",
        icon: Target,
      },
      {
        title: "Personalized Learning",
        description: "View your personalized learning plan",
        href: "/academics-learning/personalized",
        icon: Brain,
      },
    ],
  },
  {
    title: "Progress",
    items: [
      {
        title: "Academic Progress",
        description: "Monitor your academic performance",
        href: "/academics-learning/progress",
        icon: TrendingUp,
      },
      {
        title: "Attendance & Engagement",
        description: "Track attendance and participation",
        href: "/academics-learning/attendance",
        icon: Users,
      },
    ],
  },
];

export default function AcademicsLearningPage() {
  return (
    <main className="space-y-8 p-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Academics & Learning
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Everything you need to manage and track your learning.
        </p>
      </div>

      {/* Quick Access */}
      <section>
        <div className="mb-4">
          <h2 className="text-sm font-semibold">
            Quick Access
          </h2>

          <p className="text-sm text-muted-foreground">
            Frequently used areas
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickAccess.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
              >
                <div className="flex items-center justify-between">

                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>

                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />

                </div>

                <h3 className="mt-4 font-medium">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Sections */}
      <div className="grid gap-6 lg:grid-cols-2">

        {sections.map((section) => (
          <section
            key={section.title}
            className="rounded-xl border bg-card p-5"
          >

            <h2 className="mb-2 font-semibold">
              {section.title}
            </h2>

            <div className="divide-y">

              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex items-center gap-4 py-4"
                  >

                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <Icon className="size-5" />
                    </div>

                    <div className="min-w-0 flex-1">

                      <p className="font-medium">
                        {item.title}
                      </p>

                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {item.description}
                      </p>

                    </div>

                    <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />

                  </Link>
                );
              })}

            </div>

          </section>
        ))}

      </div>

    </main>
  );
}