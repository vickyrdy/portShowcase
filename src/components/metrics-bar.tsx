const metrics = [
  ["200+", "Defects caught before production"],
  ["50K+", "Users protected from one payment bug"],
  ["40→10%", "AI failure rate after red-teaming"],
  ["4+", "Years in QA & automation"],
];

export default function MetricsBar() {
  return (
    <section className="border-y border-[#1f1f23]">
      <p className="mx-auto max-w-7xl px-6 pt-8 font-mono text-xs uppercase tracking-widest text-zinc-500">
        (01) — Track record
      </p>
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {metrics.map(([value, label]) => (
          <div key={value} className="px-6 py-12 md:border-l md:border-[#1f1f23] first:border-l-0">
            <div className="text-5xl font-black tracking-tighter text-[#F4F4F5] md:text-7xl">{value}</div>
            <p className="mt-3 max-w-[16ch] text-sm text-zinc-400">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}