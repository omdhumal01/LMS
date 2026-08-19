import * as React from "react";
import { BookOpen } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function AcademicsHeader({ 
  title, 
  description, 
  icon: Icon = BookOpen,
  showFilters = false,
  academicYear,
  onAcademicYearChange,
  campus,
  onCampusChange 
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Icon className="size-6 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {title}
          </h1>
        </div>
        {description && (
          <p className="text-sm text-muted-foreground max-w-2xl">
            {description}
          </p>
        )}
      </div>
      
      {showFilters && (
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Select value={academicYear} onValueChange={onAcademicYearChange}>
            <SelectTrigger className="w-[160px] h-9 text-sm">
              <SelectValue placeholder="Academic Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025-2026">AY 2025-2026</SelectItem>
              <SelectItem value="2026-2027">AY 2026-2027 (Current)</SelectItem>
              <SelectItem value="2027-2028">AY 2027-2028 (Plan)</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={campus} onValueChange={onCampusChange}>
            <SelectTrigger className="w-[180px] h-9 text-sm">
              <SelectValue placeholder="Select Campus" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Campuses</SelectItem>
              <SelectItem value="main">Main Campus</SelectItem>
              <SelectItem value="north">North Branch</SelectItem>
              <SelectItem value="south">South Branch</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  );
}
