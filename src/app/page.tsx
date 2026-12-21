import { Counter } from "@/components/counter";
import { ProjectSlot } from "@/components/project-slot";
import { Reveal } from "@/components/reveal";
import { projects } from "@/data/projects";
import { TextDecode } from "@/components/text-decode";
import { Magnetic } from "@/components/magnetic";
import { BentoCard } from "@/components/bento-card";

const stats = [
  { to: 200, suffix: "+", decimals: 0, label: "Defects found before release" },
  { to: 50000, suffix: "+", decimals: 0, label: "Users protected from a payment bug" },
  { to: 30, suffix: "%", decimals: 0, label: "Fewer post-release bugs" },
  { to: 99.5, suffix: "%", decimals: 1, label: "Uptime on AWS project" },
];

const skills = {
  "AI & RAG": ["LangGraph", "LangChain", "Qdrant", "vLLM", "Hugging Face TRL", "DeepEval", "TensorFlow"],
  "Testing & Automation": ["Selenium", "Cypress", "Playwright", "Postman", "BDD", "API testing", "Mobile QA", "Jira"],
  "Cloud & Backend": ["Python", "FastAPI", "Node.js", "Docker", "AWS", "PostgreSQL", "CI/CD"],
  "Game Dev": ["Unity", "C#"],
};

const experience = [
  { role: "Network Associate", org: "Plexinor Technologies", when: "12/2024 – 11/2025" },
  { role: "MSc Computer Science (Merit)", org: "Staffordshire University", when: "09/2023 – 09/2024" },
  { role: "QA Engineer", org: "Indium Software", when: "05/2021 – 12/2022" },
];

export default function Home() {
  return (
    <main>
      <section className="relative mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6">
  <div
    aria-hidden
    className="pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
    style={{
      backgroundImage:
        "linear-gradient(to right,#262626 1px,transparent 1px),linear-gradient(to bottom,#262626 1px,transparent 1px)",
      backgroundSize: "48px 48px",
    }}
  />
  <Reveal>
    <p className="font-mono text-sm text-emerald-400">Hi, I&apos;m</p>
    <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-8xl">
      <TextDecode text="Venkat Vignesh" />
    </h1>
    <p className="mt-4 text-2xl text-neutral-300">AI Evaluation & Software Testing</p>
    <p className="mt-4 max-w-2xl text-neutral-400">
      I test AI systems so they fail in the lab, not in production. 4+ years in QA and
      automation, now building and evaluating RAG agents.
    </p>
    <div className="mt-10 flex flex-wrap gap-4">
      <Magnetic>
        <a href="#projects" className="block rounded-full bg-white px-7 py-3 font-medium text-black">View projects</a>
      </Magnetic>
      <Magnetic>
        <a href="https://github.com/vickyrdy" className="block rounded-full border border-neutral-700 px-7 py-3">GitHub</a>
      </Magnetic>
      <Magnetic>
        <a href="https://www.linkedin.com/in/venkat-vignesh/" className="block rounded-full border border-neutral-700 px-7 py-3">LinkedIn</a>
      </Magnetic>
    </div>
  </Reveal>
</section>

      <section className="mx-auto max-w-5xl px-6 py-24">
  <Reveal><h2 className="text-3xl font-bold">At a glance</h2></Reveal>
  <div className="mt-10 grid gap-4 md:auto-rows-[10rem] md:grid-cols-4">
    <Reveal className="md:col-span-2 md:row-span-2">
      <BentoCard className="h-full">
        <p className="font-mono text-sm text-emerald-400">About</p>
        <p className="mt-3 text-lg text-neutral-300">
          QA engineer turned AI evaluation specialist. MSc Computer Science (Merit). I build RAG
          agents and the test suites that keep them honest: faithfulness, guardrails and red-teaming.
        </p>
      </BentoCard>
    </Reveal>
    {stats.map((s, i) => (
      <Reveal key={s.label} delay={i * 0.08}>
        <BentoCard className="h-full">
          <div className="text-4xl font-bold">
            <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
          </div>
          <p className="mt-2 text-sm text-neutral-400">{s.label}</p>
        </BentoCard>
      </Reveal>
    ))}
    {Object.entries(skills).map(([group, items]) => (
      <Reveal key={group} className="md:col-span-2 md:row-span-1">
        <BentoCard className="h-full">
          <h3 className="mb-3 font-mono text-sm text-emerald-400">{group}</h3>
          <div className="flex flex-wrap gap-2">
            {items.map((s) => (
              <span key={s} className="rounded-full border border-neutral-800 px-3 py-1 text-xs">{s}</span>
            ))}
          </div>
        </BentoCard>
      </Reveal>
    ))}
  </div>
</section>

     

      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal><h2 className="text-3xl font-bold">Skills</h2></Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <Reveal key={group}>
              <h3 className="mb-3 font-mono text-sm text-emerald-400">{group}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span key={s} className="rounded-full border border-neutral-800 px-3 py-1 text-sm">{s}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal><h2 className="text-3xl font-bold">Experience</h2></Reveal>
        <ol className="mt-10 space-y-6 border-l border-neutral-800 pl-6">
          {experience.map((e) => (
            <Reveal key={e.role + e.org}>
              <li>
                <p className="font-semibold">{e.role}</p>
                <p className="text-neutral-400">{e.org}</p>
                <p className="font-mono text-xs text-neutral-500">{e.when}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal><h2 className="text-3xl font-bold">Services</h2></Reveal>
        <Reveal>
          <p className="mt-4 max-w-2xl text-neutral-400">
            WhatsApp AI agents for local businesses, tested and guardrailed. Packages coming soon.
          </p>
        </Reveal>
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <h2 className="text-3xl font-bold">Contact</h2>
          <a href="mailto:venkat.vignesh.qa@gmail.com" className="mt-4 inline-block text-xl underline">
            venkat.vignesh.qa@gmail.com
          </a>
        </Reveal>
      </section>

      <footer className="border-t border-neutral-900 py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Venkat Vignesh
      </footer>
    </main>
  );
}