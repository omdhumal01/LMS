import {
  BookOpen,
  CheckCircle2,
  Layers3,
  Target,
} from "lucide-react";

const stats = [
  {
    title: "Subjects",
    value: "8",
    description: "Active subjects",
    icon: BookOpen,
  },
  {
    title: "Topics",
    value: "64",
    description: "Across all subjects",
    icon: Layers3,
  },
  {
    title: "Learning Outcomes",
    value: "42",
    description: "Defined outcomes",
    icon: Target,
  },
  {
    title: "Coverage",
    value: "72%",
    description: "Curriculum completed",
    icon: CheckCircle2,
  },
];

export default function CurriculumOverviewPage() {
  return (
    <div className="space-y-6">

      {/* Stats */}

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border bg-card p-5"
            >

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-muted-foreground">
                    {stat.title}
                  </p>

                  <p className="mt-1 text-2xl font-semibold">
                    {stat.value}
                  </p>
                </div>

                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>

              </div>

              <p className="mt-2 text-xs text-muted-foreground">
                {stat.description}
              </p>

            </div>
          );
        })}

      </section>


      {/* Curriculum Overview */}

      <section className="grid gap-6 lg:grid-cols-3">

        <div className="rounded-xl border bg-card p-6 lg:col-span-2">

          <h2 className="font-semibold">
            Curriculum Overview
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Your current academic curriculum at a glance.
          </p>

          <div className="mt-6 space-y-5">

            <div>

              <div className="mb-2 flex justify-between text-sm">
                <span>Curriculum Coverage</span>

                <span className="font-medium">
                  72%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-muted">

                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: "72%" }}
                />

              </div>

            </div>


            <div>

              <div className="mb-2 flex justify-between text-sm">
                <span>Topics Completed</span>

                <span className="font-medium">
                  46 / 64
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-muted">

                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: "72%" }}
                />

              </div>

            </div>

          </div>

        </div>


        {/* Current Focus */}

        <div className="rounded-xl border bg-card p-6">

          <h2 className="font-semibold">
            Current Focus
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            What you're currently studying.
          </p>


          <div className="mt-6 space-y-4">

            <div>

              <p className="text-xs text-muted-foreground">
                Subject
              </p>

              <p className="mt-1 font-medium">
                Mathematics
              </p>

            </div>


            <div>

              <p className="text-xs text-muted-foreground">
                Current Topic
              </p>

              <p className="mt-1 font-medium">
                Differential Equations
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}