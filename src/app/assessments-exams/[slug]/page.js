import { notFound } from "next/navigation";
import { ASSESSMENTS_EXAMS_CONFIG } from "@/lib/assessments-exams-config";
import { SubmoduleScreenLayout } from "@/components/assessments-exams/submodule-screen-layout";

export default async function AssessmentsExamsSubmodulePage({ params }) {
  const { slug } = await params;

  // Find the submodule based on the slug
  let activeSubmodule = null;
  for (const category of ASSESSMENTS_EXAMS_CONFIG.categories) {
    const submodule = category.submodules.find((s) => s.slug === slug);
    if (submodule) {
      activeSubmodule = submodule;
      break;
    }
  }

  if (!activeSubmodule) {
    notFound();
  }

  return (
    <SubmoduleScreenLayout
      submodule={activeSubmodule}
      configTitle={ASSESSMENTS_EXAMS_CONFIG.title}
    />
  );
}
