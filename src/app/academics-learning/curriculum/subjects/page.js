"use client";

export default function SubjectsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold">
          Subjects
        </h2>

        <p className="text-sm text-muted-foreground">
          Subjects included in your current curriculum.
        </p>
      </div>

      <div className="rounded-xl border bg-card p-6">
        <p className="text-sm">
          Mathematics
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          MAT101
        </p>
      </div>
    </div>
  );
}