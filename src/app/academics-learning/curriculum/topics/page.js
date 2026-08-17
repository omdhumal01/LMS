const topics = [
  {
    name: "Differential Equations",
    subject: "Mathematics",
    status: "In Progress",
  },
  {
    name: "Electromagnetic Waves",
    subject: "Physics",
    status: "Completed",
  },
  {
    name: "Data Structures",
    subject: "Computer Science",
    status: "In Progress",
  },
  {
    name: "Normalization",
    subject: "Database Management",
    status: "Not Started",
  },
];

export default function TopicsPage() {
  return (
    <div className="space-y-5">

      <div>
        <h2 className="text-lg font-semibold">
          Topics
        </h2>

        <p className="text-sm text-muted-foreground">
          Browse topics across your subjects.
        </p>
      </div>

      <div className="rounded-xl border bg-card">

        {topics.map((topic, index) => (
          <div
            key={topic.name}
            className={`flex items-center justify-between p-5 ${
              index !== topics.length - 1 ? "border-b" : ""
            }`}
          >

            <div>
              <p className="font-medium">
                {topic.name}
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {topic.subject}
              </p>
            </div>

            <span className="rounded-full bg-muted px-3 py-1 text-xs">
              {topic.status}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}