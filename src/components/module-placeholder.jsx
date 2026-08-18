import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function ModulePlaceholder({ title, description, category }) {
  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      <div className="flex flex-col gap-2 border-b pb-5">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {title}
          </h1>
          {category && (
            <Badge variant="outline" className="text-[10px] uppercase">
              {category}
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {description || "Module configuration and submodule workflows."}
        </p>
      </div>

      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center bg-muted/10">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground mb-3">
          <Clock className="size-6" />
        </div>
        <h3 className="text-base font-semibold text-foreground">
          {title} Module
        </h3>
        <p className="mt-1 text-xs text-muted-foreground max-w-sm">
          This module is part of Phase 2 development. Only Academics & Learning is active in Phase 1.
        </p>
      </div>
    </div>
  );
}
