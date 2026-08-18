import { notFound } from "next/navigation";
import {
  getAcademicsSubmoduleBySlug,
  getAllAcademicsSubmodules,
} from "@/lib/academics-learning-config";
import { SubmoduleScreenLayout } from "@/components/academics/submodule-screen-layout";

export async function generateStaticParams() {
  const submodules = getAllAcademicsSubmodules();
  return submodules.map((sub) => ({
    slug: sub.slug,
  }));
}

export default async function SubmodulePage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const submodule = getAcademicsSubmoduleBySlug(slug);

  if (!submodule) {
    notFound();
  }

  return <SubmoduleScreenLayout submodule={submodule} />;
}
