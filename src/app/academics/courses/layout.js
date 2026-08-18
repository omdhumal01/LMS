import { SecondaryNav } from "@/components/secondary-nav";

const courseSections = [
  {
    title: "COURSE MANAGEMENT",
    items: [
      { title: "Overview", url: "/academics/courses" },
      { title: "All Courses", url: "/academics/courses/all" },
      { title: "Categories", url: "/academics/courses/categories" },
      { title: "Course Structure", url: "/academics/courses/structure" },
    ],
  },
  {
    title: "CONTENT",
    items: [
      { title: "Learning Content", url: "/academics/courses/learning-content" },
      { title: "Modules", url: "/academics/courses/modules" },
      { title: "Lessons", url: "/academics/courses/lessons" },
    ],
  },
  {
    title: "CONFIGURATION",
    items: [
      { title: "Course Settings", url: "/academics/courses/settings" },
      { title: "Approval Workflow", url: "/academics/courses/workflows" },
    ],
  },
];

export default function CoursesLayout({ children }) {
  return (
    <div className="flex flex-1 flex-col">
      <SecondaryNav title="Courses" sections={courseSections} />
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
