import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ArrowRight, Layers, Sparkles } from "lucide-react";

export function DemoPagePlaceholder({
  category = "Module",
  title = "Page Title",
  description = "Manage module features and configuration.",
  stats = [
    { title: "Total Records", value: "128", status: "Active" },
    { title: "Last Updated", value: "Today", status: "Synced" },
  ],
  quickLink = "/academics/courses/all",
  quickLinkText = "View Course Catalog",
}) {
  return (
    <div className="space-y-6 p-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">{category}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {title}
            </h1>
            <Badge variant="default">Demo Module</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>

       <Button size="sm" className="p-4" asChild>
  <Link href={quickLink} className="inline-flex items-center gap-2 whitespace-nowrap">
    {quickLinkText}
    <ArrowRight className="size-4 shrink-0" />
  </Link>
</Button>
      </div>

      {/* Quick Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <Badge variant="outline">{stat.status}</Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Module Workspace Container */}
      <Card className="p-8 text-center space-y-4">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Layers className="size-6" />
        </div>
        <div className="max-w-md mx-auto space-y-1">
          <h2 className="text-lg font-bold text-foreground">{title} Management Console</h2>
          <p className="text-sm text-muted-foreground">
            This module route is fully connected to the LMS Super Admin navigation architecture.
          </p>
        </div>
        <div className="pt-2">
          <Button variant="outline" asChild>
            <Link href="/academics/courses/details">Explore Interactive Course Details</Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
