import * as React from "react";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function FilterBar({ 
  searchPlaceholder = "Search...", 
  searchValue, 
  onSearchChange,
  filters = [], // Array of { key, placeholder, options: [{value, label}] }
  onFilterChange,
  activeFilters = {},
  actionButton
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
        <div className="relative w-full sm:w-[250px]">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>
        
        {filters.length > 0 && (
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <Filter className="size-4 text-muted-foreground hidden sm:block shrink-0" />
            {filters.map((filter) => (
              <Select 
                key={filter.key} 
                value={activeFilters[filter.key] || "all"} 
                onValueChange={(val) => onFilterChange(filter.key, val)}
              >
                <SelectTrigger className="w-[140px] h-9 text-xs">
                  <SelectValue placeholder={filter.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All {filter.placeholder}</SelectItem>
                  {filter.options.map(opt => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ))}
          </div>
        )}
      </div>
      
      {actionButton && (
        <div className="shrink-0 w-full sm:w-auto">
          {actionButton}
        </div>
      )}
    </div>
  );
}
