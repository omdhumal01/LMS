"use client";

import {
  Bookmark,
  BookOpen,
  FileText,
  Search,
  Video,
} from "lucide-react";

import { useState } from "react";

const materials = [
  {
    id: 1,
    title: "Mathematics Unit 1 Notes",
    subject: "Mathematics",
    type: "PDF",
    icon: FileText,
    size: "2.4 MB",
    updated: "2 days ago",
    bookmarked: true,
  },
  {
    id: 2,
    title: "Electromagnetic Waves",
    subject: "Physics",
    type: "Video",
    icon: Video,
    size: "42 min",
    updated: "Yesterday",
    bookmarked: false,
  },
  {
    id: 3,
    title: "Data Structures Notes",
    subject: "Computer Science",
    type: "PDF",
    icon: FileText,
    size: "3.1 MB",
    updated: "3 days ago",
    bookmarked: true,
  },
  {
    id: 4,
    title: "Database Normalization",
    subject: "Database Management",
    type: "PDF",
    icon: FileText,
    size: "1.8 MB",
    updated: "5 days ago",
    bookmarked: false,
  },
  {
    id: 5,
    title: "Programming Fundamentals",
    subject: "Computer Science",
    type: "Video",
    icon: Video,
    size: "35 min",
    updated: "1 week ago",
    bookmarked: false,
  },
];

export default function LearningMaterialsPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch =
      material.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      material.subject
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Recent" &&
        ["Yesterday", "2 days ago", "3 days ago"].includes(
          material.updated
        )) ||
      (activeFilter === "Bookmarked" && material.bookmarked);

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="space-y-6 p-6">

      {/* Header */}

      <div>

        <div className="text-sm text-muted-foreground">
          Academics & Learning
          <span className="mx-2">/</span>
          <span className="text-foreground">
            Learning Materials
          </span>
        </div>

        <div className="mt-4">

          <h1 className="text-2xl font-semibold tracking-tight">
            Learning Materials
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Access notes, videos, documents and other learning resources.
          </p>

        </div>

      </div>


      {/* Search */}

      <div className="flex flex-col gap-3 sm:flex-row">

        <div className="relative flex-1">

          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search materials or subjects..."
            className="h-11 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary"
          />

        </div>

      </div>


      {/* Filters */}

      <div className="flex gap-2">

        {["All", "Recent", "Bookmarked"].map((filter) => (

          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter
                ? "bg-primary text-primary-foreground"
                : "border bg-background text-muted-foreground hover:bg-muted"
            }`}
          >
            {filter}
          </button>

        ))}

      </div>


      {/* Materials */}

      <div className="rounded-xl border bg-card">

        {filteredMaterials.length === 0 ? (

          <div className="flex flex-col items-center justify-center py-16">

            <BookOpen className="size-10 text-muted-foreground" />

            <p className="mt-3 font-medium">
              No materials found
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Try a different search or filter.
            </p>

          </div>

        ) : (

          filteredMaterials.map((material, index) => {

            const Icon = material.icon;

            return (
              <div
                key={material.id}
                className={`flex items-center gap-4 p-5 transition hover:bg-muted/50 ${
                  index !== filteredMaterials.length - 1
                    ? "border-b"
                    : ""
                }`}
              >

                {/* File Icon */}

                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

                  <Icon className="size-5" />

                </div>


                {/* Information */}

                <div className="min-w-0 flex-1">

                  <h3 className="truncate font-medium">
                    {material.title}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">

                    <span>
                      {material.subject}
                    </span>

                    <span>•</span>

                    <span>
                      {material.type}
                    </span>

                    <span>•</span>

                    <span>
                      {material.size}
                    </span>

                  </div>

                </div>


                {/* Updated */}

                <div className="hidden text-right sm:block">

                  <p className="text-xs text-muted-foreground">
                    Updated
                  </p>

                  <p className="mt-1 text-sm">
                    {material.updated}
                  </p>

                </div>


                {/* Bookmark */}

                <button
                  type="button"
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition ${
                    material.bookmarked
                      ? "text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >

                  <Bookmark
                    className="size-4"
                    fill={
                      material.bookmarked
                        ? "currentColor"
                        : "none"
                    }
                  />

                </button>

              </div>
            );
          })

        )}

      </div>

    </main>
  );
}