"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  {
    title: "Overview",
    href: "/academics-learning/curriculum",
  },
  {
    title: "Subjects",
    href: "/academics-learning/curriculum/subjects",
  },
  {
    title: "Topics",
    href: "/academics-learning/curriculum/topics",
  },
  {
    title: "Learning Outcomes",
    href: "/academics-learning/curriculum/outcomes",
  },
  {
    title: "Coverage",
    href: "/academics-learning/curriculum/coverage",
  },
];

export default function CurriculumLayout({ children }) {
  const pathname = usePathname();

  return (
    <main className="space-y-6 p-6">

      {/* Breadcrumb */}

      <div className="text-sm text-muted-foreground">

        <Link
          href="/academics-learning"
          className="hover:text-foreground"
        >
          Academics & Learning
        </Link>

        <span className="mx-2">/</span>

        <span className="text-foreground">
          Curriculum
        </span>

      </div>


      {/* Header */}

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Curriculum
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Explore your subjects, topics and learning outcomes.
        </p>
      </div>


      {/* Curriculum Navigation */}

      <div className="border-b">

        <nav className="flex gap-6 overflow-x-auto">

          {tabs.map((tab) => {

            const isActive =
              tab.href === "/academics-learning/curriculum"
                ? pathname === tab.href
                : pathname.startsWith(tab.href);

            return (
              <Link
                key={tab.title}
                href={tab.href}
                className={`
                  whitespace-nowrap
                  border-b-2
                  px-1
                  pb-3
                  text-sm
                  font-medium
                  transition-colors
                  ${
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
                  }
                `}
              >
                {tab.title}
              </Link>
            );
          })}

        </nav>

      </div>


      {/* Current Screen */}

      {children}

    </main>
  );
}