import {
  BookOpen,
  Calendar,
  BookmarkCheck,
  Presentation,
  FlaskConical,
  Lightbulb,
  FileEdit,
  Laptop,
  UserCheck,
  Award,
  Microscope,
  TrendingUp,
} from "lucide-react";

export const ICON_MAP = {
  BookOpen,
  Calendar,
  BookmarkCheck,
  Presentation,
  FlaskConical,
  Lightbulb,
  FileEdit,
  Laptop,
  UserCheck,
  Award,
  Microscope,
  TrendingUp,
};

export const ACADEMICS_CONFIG = {
  title: "Academics & Learning",
  description: "Comprehensive management of curriculum, teaching pedagogy, smart learning, research, and learning progress monitoring.",
  categories: [
    {
      id: "curriculum",
      name: "CURRICULUM",
      submodules: [
        {
          slug: "curriculum-planning-structuring",
          name: "Curriculum Planning & Structuring",
          description: "Design curriculum frameworks, structure syllabi, and map course competencies.",
          iconName: "BookOpen",
          screens: [
            { id: "overview", name: "Overview", description: "Comprehensive summary of curriculum plans and active structures." },
            { id: "curriculum-frameworks", name: "Curriculum Frameworks", description: "Manage and review institutional curriculum frameworks." },
            { id: "planning", name: "Planning", description: "Monitor curriculum planning progress across departments." },
            { id: "structure", name: "Structure", description: "Hierarchical course outlines, units, modules, and credit weights." },
            { id: "mapping", name: "Mapping", description: "Alignment matrix linking course outcomes to national standards." },
            { id: "templates", name: "Templates", description: "Standard syllabus, lesson framework, and curriculum templates." },
          ],
        },
        {
          slug: "academic-calendar-execution",
          name: "Academic Calendar Execution",
          description: "Schedule, coordinate, and execute term timelines and academic milestones.",
          iconName: "Calendar",
          screens: [
            { id: "overview", name: "Overview", description: "Academic calendar milestones and timeline overview." },
            { id: "academic-calendar", name: "Academic Calendar", description: "Master academic session calendar and working days schedule." },
            { id: "schedule-activities", name: "Schedule & Activities", description: "Coordinated timetable of academic sessions and extracurricular slots." },
            { id: "calendar-events", name: "Calendar Events", description: "Key exams, holidays, workshops, and review milestones." },
            { id: "execution-tracking", name: "Execution Tracking", description: "Pacing and syllabus progress against planned calendar dates." },
          ],
        },
        {
          slug: "curriculum-enrichment-reading",
          name: "Curriculum Enrichment & Reading",
          description: "Facilitate reading programs, literature clubs, and enrichment initiatives.",
          iconName: "BookmarkCheck",
          screens: [
            { id: "overview", name: "Overview", description: "Reading program initiatives and enrichment metrics." },
            { id: "reading-programs", name: "Reading Programs", description: "Curated reading lists, leveled reading levels, and book challenges." },
            { id: "enrichment-activities", name: "Enrichment Activities", description: "Academic clubs, debate circles, and supplemental workshops." },
            { id: "resources", name: "Resources", description: "Digital library assets, reading guides, and discussion prompts." },
            { id: "participation-tracking", name: "Participation Tracking", description: "Student reading logs, activity completion, and recognition badges." },
          ],
        },
      ],
    },
    {
      id: "teaching",
      name: "TEACHING",
      submodules: [
        {
          slug: "lesson-delivery-classroom-teaching",
          name: "Lesson Delivery & Classroom Teaching",
          description: "Plan daily lessons, manage classroom sessions, and deliver instruction.",
          iconName: "Presentation",
          screens: [
            { id: "overview", name: "Overview", description: "Daily lesson plan statuses and classroom delivery telemetry." },
            { id: "lesson-planning", name: "Lesson Planning", description: "Structured daily/weekly lesson plans with learning goals." },
            { id: "classroom-sessions", name: "Classroom Sessions", description: "Live session agenda, student engagement, and attendance log." },
            { id: "teaching-resources", name: "Teaching Resources", description: "Slide decks, worksheets, interactive aids, and references." },
            { id: "delivery-tracking", name: "Delivery Tracking", description: "Instructor lesson completion rates and syllabus pacing." },
          ],
        },
        {
          slug: "subject-specific-academic-activities",
          name: "Subject-Specific Academic Activities",
          description: "Conduct lab work, practicals, simulations, and discipline-specific activities.",
          iconName: "FlaskConical",
          screens: [
            { id: "overview", name: "Overview", description: "Overview of subject-specific lab experiments and field projects." },
            { id: "activity-planning", name: "Activity Planning", description: "Science labs, language labs, math projects, and history excursions." },
            { id: "subject-activities", name: "Subject Activities", description: "Scheduled practical sessions and assignment guidelines." },
            { id: "resources", name: "Resources", description: "Lab manuals, experiment guides, and safety protocols." },
            { id: "activity-tracking", name: "Activity Tracking", description: "Student experiment submission and practical assessments." },
          ],
        },
        {
          slug: "academic-innovation-pedagogy",
          name: "Academic Innovation & Pedagogy",
          description: "Adopt cutting-edge pedagogical methods and innovative teaching practices.",
          iconName: "Lightbulb",
          screens: [
            { id: "overview", name: "Overview", description: "Pedagogical innovation metrics and active initiatives." },
            { id: "teaching-methods", name: "Teaching Methods", description: "Flipped classrooms, project-based learning, and peer instruction." },
            { id: "innovation-programs", name: "Innovation Programs", description: "Experimental pedagogy cohorts and pilot learning labs." },
            { id: "best-practices", name: "Best Practices", description: "Peer-reviewed teaching strategies and success case studies." },
            { id: "implementation-tracking", name: "Implementation Tracking", description: "Pedagogy adoption metrics across departments and grades." },
          ],
        },
        {
          slug: "academic-content-creation",
          name: "Academic Content Creation",
          description: "Author, review, and publish standardized curriculum courseware.",
          iconName: "FileEdit",
          screens: [
            { id: "overview", name: "Overview", description: "Content authoring pipeline and publishing queue overview." },
            { id: "content-library", name: "Content Library", description: "Central repository of digital modules, videos, and worksheets." },
            { id: "create-content", name: "Create Content", description: "Author new course material with rich multimedia and quiz blocks." },
            { id: "content-review", name: "Content Review", description: "Peer review, editorial scrutiny, and quality approval workflows." },
            { id: "content-publishing", name: "Content Publishing", description: "Publishing releases, version control, and syllabus distribution." },
          ],
        },
      ],
    },
    {
      id: "learning",
      name: "LEARNING",
      submodules: [
        {
          slug: "digital-smart-learning",
          name: "Digital & Smart Learning",
          description: "Integrate smart classroom tools, multimedia content, and digital learning.",
          iconName: "Laptop",
          screens: [
            { id: "overview", name: "Overview", description: "Digital tool adoption and interactive whiteboard usage overview." },
            { id: "digital-resources", name: "Digital Resources", description: "Interactive simulations, eBooks, 3D models, and video lessons." },
            { id: "smart-classroom", name: "Smart Classroom", description: "Hardware integration, interactive panels, and IoT devices." },
            { id: "e-learning-activities", name: "E-Learning Activities", description: "Self-paced quizzes, interactive modules, and gamified tasks." },
            { id: "usage-analytics", name: "Usage & Analytics", description: "Telemetry on student engagement and time spent on digital aids." },
          ],
        },
        {
          slug: "personalized-differentiated-learning",
          name: "Personalized & Differentiated Learning",
          description: "Tailor learning pathways and support diverse student learning paces.",
          iconName: "UserCheck",
          screens: [
            { id: "overview", name: "Overview", description: "Differentiated learning cohorts and personalized plan metrics." },
            { id: "student-learning-profiles", name: "Student Learning Profiles", description: "Individual learning styles, strengths, and areas for growth." },
            { id: "learning-plans", name: "Learning Plans", description: "Customized IEPs, accelerated tracks, and remedial blueprints." },
            { id: "differentiation-strategies", name: "Differentiation Strategies", description: "Tiered assignments, flexible grouping, and adaptive resources." },
            { id: "progress-tracking", name: "Progress Tracking", description: "Individual milestone velocity and milestone attainment curves." },
          ],
        },
        {
          slug: "skill-integration-academics",
          name: "Skill Integration Within Academics",
          description: "Embed 21st-century skills and competency frameworks into core subjects.",
          iconName: "Award",
          screens: [
            { id: "overview", name: "Overview", description: "Skill matrix integration and competency score distribution." },
            { id: "skill-framework", name: "Skill Framework", description: "Critical thinking, communication, collaboration, and creativity." },
            { id: "skill-mapping", name: "Skill Mapping", description: "Cross-curricular competency rubrics mapped to subject lessons." },
            { id: "activity-integration", name: "Activity Integration", description: "Skill-building rubrics embedded inside everyday classroom tasks." },
            { id: "skill-progress", name: "Skill Progress", description: "Student competency portfolio and skill badge achievements." },
          ],
        },
      ],
    },
    {
      id: "research",
      name: "RESEARCH",
      submodules: [
        {
          slug: "research-knowledge-building",
          name: "Research & Knowledge Building",
          description: "Foster student research projects, academic inquiry, and knowledge repositories.",
          iconName: "Microscope",
          screens: [
            { id: "overview", name: "Overview", description: "Active research initiatives, thesis submissions, and project grant stats." },
            { id: "research-projects", name: "Research Projects", description: "Student and faculty research investigations and science fair projects." },
            { id: "knowledge-resources", name: "Knowledge Resources", description: "Academic journals, citation databases, and research methodology guides." },
            { id: "publications", name: "Publications", description: "Published papers, school journals, and annual conference proceedings." },
            { id: "research-tracking", name: "Research Tracking", description: "Milestone reviews, ethics approvals, and mentor evaluations." },
          ],
        },
      ],
    },
    {
      id: "monitoring",
      name: "MONITORING",
      submodules: [
        {
          slug: "monitoring-learning-progress",
          name: "Monitoring Learning Progress",
          description: "Monitor real-time student outcomes, benchmarks, and intervention alerts.",
          iconName: "TrendingUp",
          screens: [
            { id: "overview", name: "Overview", description: "Real-time academic performance radar and early-warning alerts." },
            { id: "progress-overview", name: "Progress Overview", description: "Grade-level distribution, mastery index, and quarterly trends." },
            { id: "student-progress", name: "Student Progress", description: "Granular student report cards, subject grades, and trend charts." },
            { id: "performance-tracking", name: "Performance Tracking", description: "Cohort benchmarks, exam percentiles, and SLA metrics." },
            { id: "intervention-tracking", name: "Intervention Tracking", description: "Targeted support plans, remedial assignments, and progress logs." },
          ],
        },
      ],
    },
  ],
};

export function getAllAcademicsSubmodules() {
  return ACADEMICS_CONFIG.categories.flatMap((cat) =>
    cat.submodules.map((sub) => ({
      ...sub,
      categoryName: cat.name,
      categoryId: cat.id,
    }))
  );
}

export function getAcademicsSubmoduleBySlug(slug) {
  for (const cat of ACADEMICS_CONFIG.categories) {
    for (const sub of cat.submodules) {
      if (sub.slug === slug) {
        return {
          ...sub,
          categoryName: cat.name,
          categoryId: cat.id,
        };
      }
    }
  }
  return null;
}
