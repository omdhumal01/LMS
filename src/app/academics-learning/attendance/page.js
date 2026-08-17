"use client";

import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const attendanceData = [
  {
    month: "Jan",
    attendance: 88,
  },
  {
    month: "Feb",
    attendance: 91,
  },
  {
    month: "Mar",
    attendance: 86,
  },
  {
    month: "Apr",
    attendance: 94,
  },
  {
    month: "May",
    attendance: 92,
  },
  {
    month: "Jun",
    attendance: 96,
  },
];

const subjectData = [
  {
    subject: "Mathematics",
    attendance: 96,
  },
  {
    subject: "Computer Science",
    attendance: 92,
  },
  {
    subject: "Database",
    attendance: 88,
  },
  {
    subject: "Web Development",
    attendance: 95,
  },
  {
    subject: "Communication",
    attendance: 84,
  },
];

const engagementData = [
  {
    name: "Highly Engaged",
    value: 45,
  },
  {
    name: "Engaged",
    value: 35,
  },
  {
    name: "Needs Attention",
    value: 20,
  },
];

const engagementColors = [
  "#6366F1", // Highly Engaged - Indigo
  "#22C55E", // Engaged - Green
  "#F59E0B", // Needs Attention - Amber
];

const chartConfig = {
  attendance: {
    label: "Attendance",
    color: "hsl(var(--chart-1))",
  },
};

const activities = [
  {
    title: "Attended Mathematics class",
    date: "Today, 10:30 AM",
    status: "Present",
  },
  {
    title: "Submitted Web Development assignment",
    date: "Yesterday, 4:15 PM",
    status: "Completed",
  },
  {
    title: "Participated in Computer Science discussion",
    date: "Yesterday, 11:20 AM",
    status: "Active",
  },
  {
    title: "Missed Communication lecture",
    date: "12 Aug 2026",
    status: "Absent",
  },
];

export default function AttendancePage() {
  return (
    <main className="space-y-8 p-6">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <p className="text-sm text-muted-foreground">
            Academics & Learning / Progress
          </p>

          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Attendance & Engagement
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Monitor your attendance, participation and learning engagement.
          </p>
        </div>

        <button className="inline-flex items-center justify-center gap-2 rounded-lg border bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-muted">
          <CalendarDays className="size-4" />
          This Semester
        </button>

      </div>

      {/* Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <Card>
          <CardContent className="p-5">

            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <CalendarDays className="size-5" />
              </div>

              <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                <ArrowUpRight className="size-3.5" />
                4.2%
              </span>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Overall Attendance
            </p>

            <p className="mt-1 text-3xl font-bold">
              92%
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Above required 75%
            </p>

          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">

            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="size-5" />
              </div>

              <span className="text-xs text-muted-foreground">
                5 months
              </span>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Present Days
            </p>

            <p className="mt-1 text-3xl font-bold">
              118
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Out of 128 working days
            </p>

          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">

            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                <Activity className="size-5" />
              </div>

              <TrendingUp className="size-4 text-emerald-500" />
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Engagement Score
            </p>

            <p className="mt-1 text-3xl font-bold">
              87%
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Excellent engagement
            </p>

          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">

            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                <Users className="size-5" />
              </div>

              <span className="text-xs font-medium text-orange-600">
                Good
              </span>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Participation
            </p>

            <p className="mt-1 text-3xl font-bold">
              84%
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              32 activities completed
            </p>

          </CardContent>
        </Card>

      </section>

      {/* Charts */}
      <section className="grid gap-6 lg:grid-cols-3">

        {/* Attendance Trend */}
        <Card className="lg:col-span-2">

          <CardHeader>
            <CardTitle>
              Attendance Trend
            </CardTitle>

            <p className="text-sm text-muted-foreground">
              Your attendance percentage over the semester
            </p>
          </CardHeader>

          <CardContent>

            <ChartContainer
              config={chartConfig}
              className="h-[300px] w-full"
            >

              <LineChart
                data={attendanceData}
                margin={{
                  left: 10,
                  right: 10,
                  top: 10,
                  bottom: 10,
                }}
              >

                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  domain={[70, 100]}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}%`}
                />

                <ChartTooltip
                  content={<ChartTooltipContent />}
                />

                <Line
  type="monotone"
  dataKey="attendance"
  stroke="#6366f1"
  strokeWidth={3}
  dot={{ r: 5 }}
  activeDot={{ r: 7 }}
/>

              </LineChart>

            </ChartContainer>

          </CardContent>

        </Card>

        {/* Engagement */}
        <Card>

          <CardHeader>
            <CardTitle>
              Engagement
            </CardTitle>

            <p className="text-sm text-muted-foreground">
              Current engagement distribution
            </p>
          </CardHeader>

          <CardContent>

            <div className="h-[250px]">

              <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                  <Pie
                    data={engagementData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={4}
                  >

                    {engagementData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={engagementColors[index]}
                      />
                    ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

            <div className="space-y-3">

              {engagementData.map((item, index) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-sm"
                >

                  <div className="flex items-center gap-2">

                    <span
                      className="size-2.5 rounded-full"
                      style={{
                        backgroundColor: engagementColors[index],
                      }}
                    />

                    <span>
                      {item.name}
                    </span>

                  </div>

                  <span className="font-medium">
                    {item.value}%
                  </span>

                </div>
              ))}

            </div>

          </CardContent>

        </Card>

      </section>

      {/* Subject Attendance */}
      <Card>

        <CardHeader>
          <CardTitle>
            Attendance by Subject
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Compare attendance across your subjects.
          </p>
        </CardHeader>

        <CardContent>

          <ChartContainer
            config={{
              attendance: {
                label: "Attendance",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[320px] w-full"
          >

            <BarChart
              data={subjectData}
              margin={{
                left: 10,
                right: 10,
                top: 10,
                bottom: 10,
              }}
            >

              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="subject"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
              />

              <YAxis
                domain={[0, 100]}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}%`}
              />

              <ChartTooltip
                content={<ChartTooltipContent />}
              />

              <Bar
  dataKey="attendance"
  radius={[8, 8, 0, 0]}
  fill="#22c55e"
/>

            </BarChart>

          </ChartContainer>

        </CardContent>

      </Card>

      {/* Bottom Section */}
      <section className="grid gap-6 lg:grid-cols-2">

        {/* Attendance Status */}
        <Card>

          <CardHeader>
            <CardTitle>
              Attendance Status
            </CardTitle>

            <p className="text-sm text-muted-foreground">
              Your current attendance standing
            </p>
          </CardHeader>

          <CardContent className="space-y-5">

            <div className="flex items-center gap-4 rounded-xl bg-emerald-50 p-4">

              <div className="flex size-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="size-5" />
              </div>

              <div className="flex-1">
                <p className="font-medium">
                  Attendance is healthy
                </p>

                <p className="text-sm text-muted-foreground">
                  You are comfortably above the required percentage.
                </p>
              </div>

              <span className="font-semibold text-emerald-600">
                92%
              </span>

            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-xl border p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald-500" />
                  <span className="text-sm text-muted-foreground">
                    Present
                  </span>
                </div>

                <p className="mt-2 text-2xl font-semibold">
                  118
                </p>
              </div>

              <div className="rounded-xl border p-4">
                <div className="flex items-center gap-2">
                  <XCircle className="size-4 text-red-500" />
                  <span className="text-sm text-muted-foreground">
                    Absent
                  </span>
                </div>

                <p className="mt-2 text-2xl font-semibold">
                  10
                </p>
              </div>

            </div>

          </CardContent>

        </Card>

        {/* Recent Activity */}
        <Card>

          <CardHeader>
            <CardTitle>
              Recent Activity
            </CardTitle>

            <p className="text-sm text-muted-foreground">
              Your latest academic engagement
            </p>
          </CardHeader>

          <CardContent>

            <div className="space-y-5">

              {activities.map((activity) => (
                <div
                  key={activity.title}
                  className="flex gap-3"
                >

                  <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    <Clock3 className="size-4 text-muted-foreground" />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-sm font-medium">
                      {activity.title}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {activity.date}
                    </p>

                  </div>

                  <span className="text-xs font-medium">
                    {activity.status}
                  </span>

                </div>
              ))}

            </div>

          </CardContent>

        </Card>

      </section>

    </main>
  );
}