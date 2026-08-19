"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ChevronRight, FileSpreadsheet } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { ASSESSMENTS_EXAMS_CONFIG, ICON_MAP } from "@/lib/assessments-exams-config";

export default function AssessmentsExamsPage() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredCategories = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return ASSESSMENTS_EXAMS_CONFIG.categories;

    return ASSESSMENTS_EXAMS_CONFIG.categories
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

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="size-6 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {ASSESSMENTS_EXAMS_CONFIG.title}
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {ASSESSMENTS_EXAMS_CONFIG.description}
        </p>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search submodules..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-9 pl-9 text-sm"
        />
      </div>

      {/* Submodule Categories & Cards */}
      {filteredCategories.length > 0 ? (
        <div className="space-y-6">
          {filteredCategories.map((category) => (
            <div key={category.id} className="space-y-3">
              <div className="flex items-center gap-2 border-b pb-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {category.name}
                </h2>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                  {category.submodules.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {category.submodules.map((submodule) => {
                  const Icon = ICON_MAP[submodule.iconName] || FileSpreadsheet;
                  return (
                    <Link
                      key={submodule.slug}
                      href={`/assessments-exams/${submodule.slug}`}
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
                    >
                      <Card className="h-full transition-all duration-150 hover:border-primary/50 hover:bg-muted/30 hover:shadow-xs p-4 flex flex-col justify-between">
                        <div className="flex items-start gap-3">
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <Icon className="size-4" />
                          </div>

                          <div className="min-w-0 flex-1 space-y-1">
                            <CardTitle className="text-sm font-semibold leading-snug tracking-tight text-foreground line-clamp-1">
                              {submodule.name}
                            </CardTitle>
                            <CardDescription className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                              {submodule.description}
                            </CardDescription>
                          </div>

                          <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground mt-0.5" />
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
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
          <p className="text-sm font-medium text-foreground">No submodules found</p>
          <p className="mt-1 text-xs text-muted-foreground">
            No submodules match &ldquo;{searchQuery}&rdquo;. Try a different search term.
          </p>
        </div>
      )}
    </div>
  );
}
