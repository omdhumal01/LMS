const outcomes = [
  "Understand fundamental mathematical concepts",
  "Apply physics principles to real-world problems",
  "Design and implement efficient algorithms",
  "Understand relational database concepts",
];

export default function LearningOutcomesPage() {
  return (
    <div className="space-y-5">

      <div>
        <h2 className="text-lg font-semibold">
          Learning Outcomes
        </h2>

        <p className="text-sm text-muted-foreground">
          Learning outcomes defined for your curriculum.
        </p>
      </div>

      <div className="rounded-xl border bg-card">

        {outcomes.map((outcome, index) => (
          <div
            key={index}
            className="flex gap-4 border-b p-5 last:border-b-0"
          >

            <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
              {index + 1}
            </div>

            <p className="text-sm">
              {outcome}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}