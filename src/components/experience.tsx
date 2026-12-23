const items = [
  {
    when: "12/2024 – 11/2025",
    role: "Network Associate",
    org: "Plexinor Technologies · Milton Keynes, UK",
    points: [
      "Supported senior engineers on enterprise network issues for Telent, Gamma and ADTRAN.",
      "Documented issues and fixes, speeding up team troubleshooting.",
      "Hands-on with Windows Server, Active Directory and Microsoft 365.",
    ],
  },
  {
    when: "09/2023 – 09/2024",
    role: "MSc Computer Science (Merit)",
    org: "Staffordshire University · Stoke-on-Trent, UK",
    points: [
      "Dissertation: AI financial analysis app (OpenAI API, TensorFlow, Node.js, PostgreSQL).",
      "Cloud library system on AWS microservices supporting 1,000+ concurrent users.",
    ],
  },
  {
    when: "05/2021 – 12/2022",
    role: "QA Engineer",
    org: "Indium Software",
    points: [
      "Automated functional, regression and API suites across 15+ releases (Selenium, Cypress, Postman).",
      "Found 200+ defects pre-production, including a payment bug that would have hit 50,000+ users.",
      "Cut post-release bugs by 30% with test plans and JIRA coverage tracking.",
      "Testing point of contact on 3 client projects.",
    ],
  },
  {
    when: "11/2018 – 03/2020",
    role: "QA Tester",
    org: "Rockstar Games",
    points: [
      "Tested GTA V and RDR2 across platforms with detailed repro steps and severity ratings.",
      "Found a multiplayer sync issue that prevented a 2-week release delay.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-32 md:px-16">
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">(03) — Experience &amp; education</p>
      <h2 className="mt-4 font-sans text-5xl font-black tracking-tighter md:text-7xl">Experience</h2>
      <ol className="mt-12 border-t border-[#1f1f23]">
        {items.map((e) => (
          <li key={e.role + e.org} className="grid gap-4 border-b border-[#1f1f23] py-10 md:grid-cols-[200px_1fr_1.4fr] md:gap-10">
            <span className="font-mono text-sm text-zinc-500">{e.when}</span>
            <div>
              <p className="font-sans text-2xl font-bold tracking-tight">{e.role}</p>
              <p className="mt-1 text-zinc-400">{e.org}</p>
            </div>
            <ul className="max-w-prose space-y-2 text-zinc-300">
              {e.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}