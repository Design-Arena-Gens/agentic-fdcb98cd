import Link from "next/link";
import { cyberModels } from "@/data/models";

export default function Home() {
  const lastUpdated = "October 2024";
  const modelCount = cyberModels.length;

  const timeline = [
    {
      title: "Microsoft Security Copilot preview",
      date: "Mar 2023",
      summary:
        "Microsoft becomes the first major vendor to ship a GPT-4 grounded assistant for SOC analysts.",
    },
    {
      title: "Google Sec-PaLM 2 powers Security AI Workbench",
      date: "Apr 2023",
      summary:
        "Google Cloud unveils a PaLM 2 derivative tuned for malware and threat intelligence workflows across Chronicle and Mandiant.",
    },
    {
      title: "Charlotte AI announced at Fal.Con",
      date: "Sep 2023",
      summary:
        "CrowdStrike introduces its Falcon-native copilot to automate investigations using the CrowdStrike Threat Graph.",
    },
    {
      title: "Cortex XSIAM 2.0 + Security AI Auto-Pilot",
      date: "Nov 2023",
      summary:
        "Palo Alto Networks adds generative automation to its XDR platform with deeper XSOAR integrations and playbook authoring.",
    },
    {
      title: "Recorded Future AI debuts",
      date: "Feb 2024",
      summary:
        "Recorded Future layers GPT-4o atop its Insikt intelligence graph to accelerate threat research and briefing creation.",
    },
    {
      title: "SentinelOne launches Purple AI",
      date: "Apr 2024",
      summary:
        "Purple AI introduces a conversational analyst that spans endpoint, cloud, and identity telemetry within the Singularity platform.",
    },
  ];

  const focusAreas = [
    {
      title: "Threat hunting & response",
      description:
        "Assist analysts with campaign scoping, hypothesis validation, and automated containment guidance.",
      models: ["Security Copilot", "Charlotte AI", "Purple AI", "Security AI Auto-Pilot"],
    },
    {
      title: "Threat intelligence research",
      description:
        "Transform unstructured intelligence feeds into battle cards, adversary profiles, and executive briefings.",
      models: ["Sec-PaLM 2 / Security AI Workbench", "Recorded Future AI"],
    },
    {
      title: "Detection engineering",
      description:
        "Generate queries, YARA rules, and correlation logic grounded in product-specific syntaxes and historical telemetry.",
      models: ["Sec-PaLM 2 / Security AI Workbench", "Security AI Auto-Pilot", "Purple AI"],
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-24 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pt-20 sm:px-12 lg:px-16">
        <header className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-indigo-900 dark:bg-indigo-500/10 dark:text-indigo-200">
            2024 Cybersecurity AI Landscape
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Latest Generative AI Models Powering Cyber Defense
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            A curated briefing on the most mature security-focused copilots and large language models released by leading vendors. Compare their data foundations, deployment status, and the analyst workflows they accelerate.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
            <span>Last reviewed: {lastUpdated}</span>
            <span aria-hidden="true">•</span>
            <span>{modelCount}+ production-grade copilots tracked</span>
            <span aria-hidden="true">•</span>
            <span>Focus: enterprise threat detection, response, and intel</span>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {focusAreas.map((area) => (
            <div
              key={area.title}
              className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                  {area.title}
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {area.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {area.models.map((model) => (
                  <span
                    key={model}
                    className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-200"
                  >
                    {model}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="space-y-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold">Vendor Landscape</h2>
            <p className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">
              Dive into each model to understand how vendors are grounding LLMs with proprietary telemetry, which analyst tasks they automate, and the current availability of each solution.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {cyberModels.map((model) => (
              <article
                key={model.name}
                className="flex flex-col gap-5 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:border-indigo-200 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                    {model.name}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {model.provider} • {model.release}
                  </p>
                  <p className="text-sm text-indigo-700 dark:text-indigo-300">
                    {model.modelType}
                  </p>
                </div>
                <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                  {model.overview}
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-indigo-50 p-4 dark:bg-indigo-500/10">
                    <h4 className="text-sm font-semibold text-indigo-900 dark:text-indigo-200">
                      Strengths
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm text-indigo-900/80 dark:text-indigo-100/80">
                      {model.strengths.map((item) => (
                        <li key={item} className="leading-5">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-zinc-100 p-4 dark:bg-zinc-800/80">
                    <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                      Limitations
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                      {model.limitations.map((item) => (
                        <li key={item} className="leading-5">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {model.useCases.map((useCase) => (
                    <span
                      key={useCase}
                      className="rounded-full border border-indigo-200 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-500/30 dark:text-indigo-200"
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 text-sm">
                  {model.references.map((ref) => (
                    <Link
                      key={ref.url}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-indigo-600 transition hover:text-indigo-800 dark:text-indigo-300 dark:hover:text-indigo-100"
                    >
                      <span>{ref.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">Market Signals</h2>
            <p className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">
              Release timelines highlight how quickly copilots have progressed from private previews in 2023 to production rollouts embedded across the security operations stack.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {timeline.map((event) => (
              <div
                key={event.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="text-sm font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
                  {event.date}
                </div>
                <div className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {event.title}
                </div>
                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                  {event.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">What to Watch Next</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            <li className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
              Vendors are tightening grounding data pipelines to mitigate hallucinations. Expect deeper integrations with proprietary telemetry and increased disclosure of lineage and governance controls.
            </li>
            <li className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100">
              Regulatory guidance (NIST AI RMF, EU AI Act) is prompting roadmap updates around auditability, RBAC, and data residency. Monitor public compliance disclosures before piloting in regulated industries.
            </li>
            <li className="rounded-2xl border border-sky-200 bg-sky-50 p-6 text-sm text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100">
              Multi-agent SOC workflows are emerging, where copilots trigger automation platforms or collaborate with traditional SOAR bots. Early adopters report the most value when copilots are paired with automated containment.
            </li>
            <li className="rounded-2xl border border-fuchsia-200 bg-fuchsia-50 p-6 text-sm text-fuchsia-900 dark:border-fuchsia-500/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-100">
              Evaluate data sharing boundaries carefully. Several vendors still rely on shared SaaS instances, so classify workloads before uploading sensitive incident narratives or regulator-facing evidence.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
