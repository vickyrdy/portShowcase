import type { Project } from "@/data/projects";
import { BorderBeam } from "@/components/ui/border-beam";

export function ProjectSlot({ p }: { p: Project }) {
  if (!p.title) {
    return (
      <div className="relative flex min-h-72 flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-neutral-700 bg-neutral-900/30 p-6 text-center">
  <BorderBeam size={120} duration={10} />
  <span className="font-mono text-sm text-neutral-500">SLOT {p.slot}</span>
  <span className="mt-2 text-neutral-400">Project coming soon</span>

        <span className="font-mono text-sm text-neutral-500">SLOT {p.slot}</span>
        <span className="mt-2 text-neutral-400">Project coming soon</span>
      </div>
    );
  }
  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 transition hover:-translate-y-1 hover:border-neutral-600">
      {p.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt={p.title} className="h-48 w-full object-cover" />
      )}
      <div className="space-y-3 p-6">
        <h3 className="text-xl font-semibold">{p.title}</h3>
        {p.problem && <p className="text-neutral-400">{p.problem}</p>}
        {p.result && <p className="text-emerald-400">{p.result}</p>}
        <div className="flex flex-wrap gap-2">
          {p.stack?.map((s) => (
            <span key={s} className="rounded-full bg-neutral-800 px-3 py-1 text-xs">
              {s}
            </span>
          ))}
        </div>
        <div className="flex gap-4 pt-2 text-sm">
          {p.demo && <a href={p.demo} className="underline">Live demo</a>}
          {p.repo && <a href={p.repo} className="underline">GitHub</a>}
        </div>
      </div>
    </article>
  );
}