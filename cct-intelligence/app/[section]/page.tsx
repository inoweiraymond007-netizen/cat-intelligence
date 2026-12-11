import { notFound } from "next/navigation";
import { sections } from "@/lib/sections";

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.slug }));
}

export default function SectionPage({ params }: { params: { section: string } }) {
  const section = sections.find((s) => s.slug === params.section);
  if (!section) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{section.title}</h1>
        <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-muted">{section.blurb}</p>
      </div>
      <div className="rounded-lg border border-dashed border-line p-6 text-sm text-muted">
        Not built yet. This section is planned for Phase {section.phase}.
      </div>
    </div>
  );
}
