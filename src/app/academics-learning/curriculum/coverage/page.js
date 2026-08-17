export default function CoveragePage() {
  return (
    <div className="space-y-5">

      <div>
        <h2 className="text-lg font-semibold">
          Curriculum Coverage
        </h2>

        <p className="text-sm text-muted-foreground">
          Track how much of the curriculum has been completed.
        </p>
      </div>

      <div className="rounded-xl border bg-card p-6">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-sm text-muted-foreground">
              Overall Coverage
            </p>

            <p className="mt-1 text-3xl font-semibold">
              72%
            </p>
          </div>

          <div className="text-sm text-muted-foreground">
            46 of 64 topics completed
          </div>

        </div>

        <div className="mt-6 h-3 overflow-hidden rounded-full bg-muted">

          <div
            className="h-full rounded-full bg-primary"
            style={{ width: "72%" }}
          />

        </div>

      </div>

    </div>
  );
}