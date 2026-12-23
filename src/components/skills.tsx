const groups = [
  { title: "AI & RAG", items: ["LangGraph", "LangChain", "Qdrant", "vLLM", "Hugging Face TRL", "DeepEval", "TensorFlow", "Prompt engineering"] },
  { title: "Testing & Automation", items: ["Selenium", "Cypress", "Playwright", "Postman", "BDD", "API testing", "Mobile QA (iOS/Android)", "Jira"] },
  { title: "Cloud & Backend", items: ["Python", "FastAPI", "Node.js", "SQL", "Docker", "AWS (EC2, RDS, S3)", "CI/CD"] },
  { title: "Game Dev", items: ["Unity", "C#", "URP"] },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-32 md:px-16">
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">(04) — Skills</p>
      <h2 className="mt-4 font-sans text-5xl font-black tracking-tighter md:text-7xl">Skills</h2>
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[#1f1f23] bg-[#1f1f23] md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.title} className="bg-[#0A0A0A] p-8">
            <h3 className="font-mono text-sm uppercase tracking-widest text-[#10B981]">{g.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="rounded-full border border-[#1f1f23] bg-[#141416] px-3 py-1 text-sm text-zinc-300">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}