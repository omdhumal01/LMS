import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function AcademicsKPICard({ title, value, description, icon: Icon, trend, trendUp }) {
  return (
    <Card className="flex flex-col justify-between hover:border-primary/20 transition-colors">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {Icon && <Icon className="size-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex flex-col mt-1">
          {description && <span className="text-xs text-muted-foreground">{description}</span>}
          {trend && (
            <span className={`text-xs font-medium mt-1 ${trendUp ? "text-emerald-600" : "text-amber-600"}`}>
              {trend}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
