"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

import { useAccessControl } from "@/context/access-control-context";

export function SecondaryNav({ title = "Courses", sections = [] }) {
  const pathname = usePathname();
  const { canAccessRoute, isHydrated } = useAccessControl();

  // Filter sections by accessible item routes
  const visibleSections = React.useMemo(() => {
    if (!isHydrated) return sections;
    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => canAccessRoute(item.url)),
      }))
      .filter((section) => section.items.length > 0);
  }, [sections, isHydrated, canAccessRoute]);

  return (
    <div className="border-b bg-muted/20 px-4 py-3 sm:px-6">
      {/* Module Title */}
      <div className="mb-2 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Module
          </span>
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
            {title}
          </h2>
        </div>
      </div>

      {/* Secondary Navigation Groups - Horizontal Scrollable Wrapper */}
      <div className="no-scrollbar flex overflow-x-auto py-1 text-sm">
        <div className="flex flex-nowrap items-center gap-4 sm:gap-6 min-w-max">
          {visibleSections.map((section, idx) => (
            <div key={section.title} className="flex items-center gap-3 sm:gap-4">
              {idx > 0 && <Separator orientation="vertical" className="h-6" />}
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
                  {section.title}
                </p>

                <div className="flex items-center gap-1">
                  {section.items.map((item) => {
                    const isActive = pathname === item.url;

                    return (
                      <Link
                        key={item.title}
                        href={item.url}
                        className={cn(
                          "whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                          isActive
                            ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground font-semibold shadow-xs"
                            : "text-muted-foreground"
                        )}
                      >
                        {item.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
