import { notFound } from "next/navigation";
import { getLessonBySlug } from "@/data/curriculum";
import { FocusGuard } from "@/components/FocusGuard";
import { LabWorkspace } from "@/components/workspace/LabWorkspace";

export default async function LearnLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    notFound();
  }

  return (
    <FocusGuard>
      <LabWorkspace lesson={lesson} />
    </FocusGuard>
  );
}
