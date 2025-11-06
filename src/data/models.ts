export type CyberModel = {
  name: string;
  provider: string;
  release: string;
  modelType: string;
  overview: string;
  strengths: string[];
  limitations: string[];
  useCases: string[];
  references: { label: string; url: string }[];
};

export const cyberModels: CyberModel[] = [
  {
    name: "Security Copilot",
    provider: "Microsoft",
    release:
      "Initial private preview March 2023; paid early access expanded through 2024 with GA targeting Microsoft Ignite 2024",
    modelType:
      "Microsoft orchestration layer that grounds OpenAI GPT-4 with Microsoft Graph and threat intelligence",
    overview:
      "Security Copilot blends Microsoft threat intelligence with GPT-4 to help analysts summarize incidents, hunt for threats, and generate response actions directly across the Microsoft security portfolio.",
    strengths: [
      "Pre-trained on over 65 trillion daily security signals harvested across Microsoft products",
      "Tight integration with Defender XDR, Sentinel, Intune, and Entra for immediate incident context",
      "Built-in prompt hardening and grounding to reduce hallucinations",
    ],
    limitations: [
      "Requires Microsoft 365 E5 or Defender suite licensing",
      "Closed ecosystem with limited extensibility beyond Microsoft security stack",
    ],
    useCases: [
      "Rapid incident summarization for SOC analysts",
      "Guided threat hunting and hypothesis validation",
      "Automated generation of remediation playbooks",
    ],
    references: [
      {
        label: "Microsoft Security Copilot product page",
        url: "https://www.microsoft.com/security/business/ai-machine-learning/security-copilot",
      },
      {
        label: "Microsoft Secure 2023 announcement",
        url: "https://www.microsoft.com/security/blog/2023/03/28/introducing-microsoft-security-copilot/",
      },
    ],
  },
  {
    name: "Sec-PaLM 2 / Security AI Workbench",
    provider: "Google Cloud",
    release: "Preview April 2023, expanded GA across Chronicle + Mandiant in 2024",
    modelType: "PaLM 2-L based large language model tuned for security telemetry and threat intel",
    overview:
      "Sec-PaLM 2 powers Google Cloud's Security AI Workbench, delivering natural-language assistance for incident investigation and malware reverse engineering across Chronicle, Mandiant, and VirusTotal.",
    strengths: [
      "Access to Mandiant frontline intelligence, VirusTotal samples, and Chronicle telemetry",
      "Inline malware code explanation and YARA rule generation",
      "Built-in data isolation controls for regulated customers",
    ],
    limitations: [
      "Primarily available to Google Cloud security customers",
      "Model weights are not accessible for on-premises deployment",
    ],
    useCases: [
      "Interactive malware triage and reverse engineering",
      "Chronicle log investigations using natural language",
      "Automated generation of detection rules and playbooks",
    ],
    references: [
      {
        label: "Google Cloud Security AI Workbench",
        url: "https://cloud.google.com/blog/products/identity-security/introducing-google-cloud-security-ai-workbench",
      },
      {
        label: "Mandiant Advantage AI updates (2024)",
        url: "https://www.mandiant.com/resources/blog/mandiant-advantage-ai-updates",
      },
    ],
  },
  {
    name: "Charlotte AI",
    provider: "CrowdStrike",
    release: "Public preview 2023, general availability 2024 Falcon platform",
    modelType:
      "CrowdStrike's proprietary Falcon GAI engine orchestrating multiple LLMs (including GPT-4) with Falcon telemetry",
    overview:
      "Charlotte AI is CrowdStrike's generative assistant embedded in the Falcon platform. It leverages Falcon's threat graph and intelligence feeds to automate response tasks and answer analyst questions in natural language.",
    strengths: [
      "Direct access to Falcon telemetry and threat intelligence",
      "Role-based guardrails and prompt grounding to maintain accuracy",
      "Supports multi-step response actions from conversational prompts",
    ],
    limitations: [
      "Requires Falcon platform subscription",
      "Focuses on CrowdStrike-managed environments, limited third-party data",
    ],
    useCases: [
      "Conversational incident response and investigation",
      "Detection tuning and rule deployment guidance",
      "Executive-ready incident summarization",
    ],
    references: [
      {
        label: "CrowdStrike Charlotte AI GA announcement",
        url: "https://www.crowdstrike.com/blog/introducing-charlotte-ai/",
      },
      {
        label: "Fal.Con 2024 keynote",
        url: "https://www.crowdstrike.com/resources/webcasts/falcon-2024-keynote/",
      },
    ],
  },
  {
    name: "Purple AI",
    provider: "SentinelOne",
    release: "Announced RSAC 2024 with phased availability through Q3 2024",
    modelType:
      "SentinelOne LLM ensemble combining proprietary models with domain-tuned GPT-4",
    overview:
      "Purple AI is SentinelOne's autonomous security analyst. It fuses endpoint, cloud, and identity telemetry to propose investigations, generate commands, and orchestrate response actions with human oversight.",
    strengths: [
      "Cross-domain context spanning Singularity Identity, Cloud, and Endpoint",
      "Suggested hunting queries translated into product-native syntax",
      "Continuous learning from analyst feedback loops",
    ],
    limitations: [
      "Currently optimized for SentinelOne Singularity platform",
      "Rolling release with regional availability constraints",
    ],
    useCases: [
      "Attack surface exploration using conversational prompts",
      "Automated command generation for containment/remediation",
      "Real-time coaching for tier-1 SOC analysts",
    ],
    references: [
      {
        label: "SentinelOne Purple AI launch",
        url: "https://www.sentinelone.com/blog/introducing-purple-ai/",
      },
      {
        label: "RSAC 2024 demo recap",
        url: "https://www.sentinelone.com/blog/rsa-2024-purple-ai-highlights/",
      },
    ],
  },
  {
    name: "Security AI Auto-Pilot",
    provider: "Palo Alto Networks",
    release: "Introduced with Cortex XSIAM 2.0 at Ignite 2023, expanded 2024",
    modelType:
      "Palo Alto Networks language model stack combining internal ML with GPT-4-turbo via Prisma platforms",
    overview:
      "Security AI Auto-Pilot extends Cortex XSIAM and XSOAR with generative helpers that accelerate alert triage, detection engineering, and incident postmortems across Palo Alto Networks products.",
    strengths: [
      "Unified Cortex data lake for correlated insights",
      "Native workflow automation via XSOAR playbooks and AutoFocus intel",
      "Context-aware prompt engineering tuned for SOC operations",
    ],
    limitations: [
      "Best performance requires Cortex XSIAM adoption",
      "Vendor-managed SaaS, limited for air-gapped deployments",
    ],
    useCases: [
      "Alert summarization with AutoFocus enrichment",
      "Playbook generation and natural-language editing",
      "Guided threat hunting within CORTEX Query Language",
    ],
    references: [
      {
        label: "Cortex XSIAM 2.0 announcement",
        url: "https://www.paloaltonetworks.com/blog/security-operations/cortex-xsiam-2-launch/",
      },
      {
        label: "Ignite 2024 Auto-Pilot session",
        url: "https://www.paloaltonetworks.com/customers/events/ignite/autopilot",
      },
    ],
  },
  {
    name: "Recorded Future AI",
    provider: "Recorded Future",
    release: "Launched 2024",
    modelType: "LLM stack anchored on OpenAI GPT-4o with proprietary Insikt intelligence graph",
    overview:
      "Recorded Future AI delivers generative threat intelligence summarization, risk scoring, and query automation by grounding GPT-4 outputs with the Insikt graph and real-time open-source intelligence feeds.",
    strengths: [
      "Combines structured risk scores with open-source intelligence",
      "Pre-built analyst workspaces for geopolitical, cyber, and brand threats",
      "Transparent source citations for generated narratives",
    ],
    limitations: [
      "Requires Recorded Future Intelligence Cloud subscription",
      "Focuses on strategic intel vs. low-level incident response",
    ],
    useCases: [
      "Threat landscape briefings tailored to executives",
      "Automated intelligence report drafting with citations",
      "Brand monitoring and narrative tracking",
    ],
    references: [
      {
        label: "Recorded Future AI announcement",
        url: "https://www.recordedfuture.com/blog/introducing-recorded-future-ai",
      },
      {
        label: "Insikt Group feature overview",
        url: "https://www.recordedfuture.com/resources/insikt-report-ai",
      },
    ],
  },
];
