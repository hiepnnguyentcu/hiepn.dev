export const personal = {
  name: "Hiep “Henry” Nguyen",
  role: "Software Engineer",
  location: "Dallas–Fort Worth Metroplex, TX",
  phone: "(682) 365-5307",
  email: "hiepnguyentcu@gmail.com",
  linkedin: "https://linkedin.com/in/hiepnnguyentcu/",
  linkedinLabel: "linkedin.com/in/hiepnnguyentcu",
  github: "https://github.com/hiepnnguyentcu",
  githubLabel: "github.com/hiepnnguyentcu",
  leetcode: "https://leetcode.com/u/hiepnnguyen/",
  leetcodeLabel: "leetcode.com/u/hiepnnguyen",
  site: "https://hiepndev.com",
  siteLabel: "hiepndev.com",
  summary:
    "Software engineer working across distributed systems, backend infrastructure, and ML post-training. Currently a graduate researcher building RL pipelines for GPU kernel generation, after two years shipping production systems at CBRE and Alma.",
  meta: [
    { label: "Role", value: "Software Engineer" },
    { label: "Based", value: "Dallas–Fort Worth, TX" },
    { label: "Focus", value: "Distributed Systems · ML Infra" },
    { label: "Education", value: "M.S. CS, TCU '28" },
  ],
  now: {
    date: "MAY 2026 — PRESENT",
    text: "Graduate researcher at TCU, building RL pipelines that teach LLMs to write faster GPU kernels.",
  },
};

export const education = [
  {
    school: "Texas Christian University",
    location: "Fort Worth, TX",
    degree: "M.S. Computer Science",
    date: "May 2028",
  },
  {
    school: "Texas Christian University",
    location: "Fort Worth, TX",
    degree: "B.S. Computer Science, Minor in Mathematics — Magna Cum Laude, GPA: 3.73/4.0",
    date: "May 2024",
  },
];

export const awards = [
  "Louise Dilworth David Scholar",
  "Boller Award Finalist",
  "Andrews Honors Scholar",
  "Kathryn McDorman Honors Scholar",
  "Dean's List",
];

export const relevantCourses = [
  "Operating Systems",
  "Computer Networks",
  "Parallel Computing",
  "Distributed Systems",
  "Data Structures & Algorithms",
];

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    href: "https://www.credly.com/badges/5f6ac85e-48f7-44d4-90e7-84662358d903",
  },
];

export const skills = [
  {
    label: "Languages",
    items: ["Python", "Go", "Java", "CUDA", "Triton", "C++", "TypeScript", "SQL"],
  },
  {
    label: "Distributed Systems & Infra",
    items: ["Apache Kafka (EOS)", "FastAPI", "Spring Boot", "Celery", "Redis", "Debezium", "Stripe"],
  },
  {
    label: "ML Platforms & Core AI",
    items: ["PyTorch", "GRPO", "RLHF/DPO", "SLURM", "Weights & Biases", "Langfuse"],
  },
  {
    label: "Databases & Data",
    items: ["PostgreSQL", "MongoDB", "Snowflake", "dbt", "Airflow", "Elasticsearch"],
  },
  {
    label: "DevOps & Cloud",
    items: ["Docker", "Kubernetes", "KEDA", "OpenTofu (Terraform)", "Prometheus", "AWS", "Datadog"],
  },
];

export type Role = {
  title: string;
  date: string;
  years: string;
  category: string;
  tags: string[];
  bullets: string[];
};

export type ExperienceLink = { href: string; label?: string };

export type Experience = {
  org: string;
  orgNote?: string;
  location: string;
  roles: Role[];
  links?: ExperienceLink[];
};

export const experience: Experience[] = [
  {
    org: "Texas Christian University",
    location: "Fort Worth, TX",
    roles: [
      {
        title: "Graduate Student Researcher | Multi-agent Systems & Post-training (RLHF & GRPO)",
        date: "May 2026 – Current",
        years: "2026 –",
        category: "Research · GPU Systems",
        tags: ["CUDA/Triton", "GRPO", "RL Infra", "SLURM"],
        bullets: [
          "Synthesized and optimized high-performance CUDA/Triton GPU kernels, achieving a 2.4x speedup over optimized PyTorch baselines by engineering an execution-grounded Reinforcement Learning pipeline utilizing Qwen2.5-Coder",
          "Elevated the KernelBench fast@1 success rate from 14% to 58% by fine-tuning the solver via GRPO, leveraging a correctness-gated reward function that mapped raw compilation logs and runtime latency into a dense learning signal",
          "Automated parallel RL environment rollouts and scaled training infrastructure, managing a multi-node, 16-GPU NVIDIA H200 cluster by architecting a distributed parallel-rollout and trace-collection harness built on SLURM, Docker, and Python",
        ],
      },
    ],
  },
  {
    org: "Alma",
    orgNote: "Series A startup",
    location: "Palo Alto, CA",
    roles: [
      {
        title: "Software Engineer | LLM Pipelines & Billing Core",
        date: "Dec 2025 – May 2026",
        years: "2025–2026",
        category: "Startup · LLM Infra",
        tags: ["FastAPI", "Celery", "Stripe", "Langfuse"],
        bullets: [
          "Ensured high-availability document parsing for 4K+ monthly uploads, tracking execution latency and LLM trace metrics via Langfuse, by architecting an asynchronous verification pipeline using Gemini VLM, FastAPI, and Celery",
          "Reduced database read latency by 10x while maintaining strict company-scoped RBAC, validated through query execution benchmarks, by migrating relational queries to precomputed JSONB snapshot tables with event-driven incremental updates",
          "Scaled B2B billing operations to process $500K+/month in recurring revenue by designing and implementing Stripe-backed subscription infrastructure with complex proration logic",
        ],
      },
    ],
    links: [
      { href: "https://www.tryalma.com/", label: "tryalma.com" },
      { href: "https://www.crunchbase.com/organization/alma-edbb", label: "Crunchbase" },
      { href: "https://linkedin.com/company/withalma", label: "LinkedIn" },
    ],
  },
  {
    org: "CBRE Group Inc.",
    orgNote: "Fortune #128",
    location: "Richardson, TX",
    roles: [
      {
        title: "Software Engineer II | Mobile Applications — Facility Management",
        date: "March 2025 – Dec 2025",
        years: "2025",
        category: "Enterprise · Mobile",
        tags: ["Spring Boot", "Kafka", "Redis", "GraphQL"],
        bullets: [
          "Engineered a Spring Boot Backend-for-Frontend (BFF) layer processing 2M+ daily requests, cutting P95 latency by 65% via Redis caching with a tag-based, Kafka-driven invalidation pipeline to guarantee mobile read consistency",
          "Cut mobile notification latency by 40% for 50K+ users, processing 1M+ daily events with guaranteed reliability, by building an event-driven Kafka pipeline featuring exactly-once delivery semantics, structured dead-letter queues, and batched FCM delivery",
          "Delivered a mobile platform handling 3M+ daily work orders, earning the CBRE CDTO Excellence Award, by serving as the primary engineer architecting offline-first synchronization via MongoDB Realm and exposing unified workflows with GraphQL",
        ],
      },
      {
        title: "Software Engineer I | Operational Reporting — Facility Management",
        date: "June 2024 – March 2025",
        years: "2024–2025",
        category: "Enterprise · Data Platform",
        tags: ["Debezium", "Snowflake", "dbt", "Airflow"],
        bullets: [
          "Reduced global reporting latency from 24 hours to under 5 minutes while eliminating extraction failures across 12 downstream integrations by engineering near-real-time Change Data Capture (CDC) pipelines using Debezium and Snowpipe",
          "Automated global analytics pipelines across EMEA, APAC, and US business units, consolidating data flows from over 20 microservices, by architecting dimensional star schemas in Snowflake and orchestrating transformations via dbt and Airflow",
        ],
      },
      {
        title: "Software Engineer Intern | Request Platform",
        date: "June 2023 – June 2024",
        years: "2023–2024",
        category: "Enterprise · Platform",
        tags: ["Spring Boot", "Hibernate", "PostgreSQL"],
        bullets: [
          "Maintained high-throughput validation across 2M+ daily maintenance requests with zero-latency overhead by building a request-flagging microservice using Spring Boot, Hibernate, and PostgreSQL to execute real-time business rule checks",
        ],
      },
    ],
    links: [
      {
        href: "https://www.cbre.com/services/manage-properties-and-portfolios/facilities-management",
        label: "Facilities Mgmt",
      },
    ],
  },
  {
    org: "FPT Software Ltd.",
    location: "Hanoi, Vietnam",
    roles: [
      {
        title: "Software Engineer Intern",
        date: "April 2022 – July 2022",
        years: "2022",
        category: "Enterprise · Mobile Platform",
        tags: ["React Native", "GraphQL", "Node.js", "Azure DevOps"],
        bullets: [
          "Led a 4-developer intern team to build an employee self-service portal within FPT Software's mobile app, serving 30K+ employees, utilizing React Native, Redux, and GraphQL on the front end, and Node.js, Express, MongoDB, and AWS S3 for backend features",
          "Engineered CI/CD pipelines for mobile deployments with Azure DevOps, automating builds and deployments to app stores",
        ],
      },
    ],
    links: [
      { href: "https://hr.fpt.vn/#/account/login?returnUrl=", label: "HRIS Portal" },
      { href: "https://apps.apple.com/vn/app/foxpro/id1476029968#information", label: "FoxPro App" },
    ],
  },
  {
    org: "MISA JSC",
    location: "Hanoi, Vietnam",
    roles: [
      {
        title: "Software Engineer Intern",
        date: "April 2021 – July 2021",
        years: "2021",
        category: "Enterprise · Automation",
        tags: ["Selenium", "Python", "Docker", "Kubernetes"],
        bullets: [
          "Automated invoice processing, saving 10+ hours per week by building Selenium & Python web crawlers to scrape XML invoice data",
          "Containerized and deployed crawlers as microservices with Docker & Kubernetes, improving scalability and deployment efficiency",
        ],
      },
    ],
    links: [
      {
        href: "https://www.misaeshop.vn/en/comprehensive-digital-transformation-solutions-for-household-businesses/?source=banner_web&medium=site_meinvoice.vn&campaign=xemchitiet",
        label: "MISA eShop",
      },
    ],
  },
];

export type ProjectArtifact =
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "link"; href: string; title?: string; description?: string };

export type Project = {
  name: string;
  tagline: string;
  date: string;
  tags: string[];
  link?: { label: string; href: string };
  bullets: string[];
  artifacts?: ProjectArtifact[];
};

export const projects: Project[] = [
  {
    name: "RaftVec",
    tagline: "Raft-Replicated Distributed Vector Database",
    date: "July 2026 – Current",
    tags: ["Rust", "Tokio", "Raft", "gRPC"],
    link: { label: "GitHub", href: "https://github.com/hiepnnguyentcu/raftvec" },
    bullets: [
      "Engineering a distributed vector database in Rust (Tokio, tonic/gRPC, openraft) with independently Raft-replicated shards, guaranteeing zero lost writes and linearizable reads under node failure",
      "Instrumented a load-testing harness and Prometheus/Grafana observability stack tracking query latency, replication lag, and election counts to measure system behavior under failure",
    ],
    artifacts: [
      {
        type: "image",
        src: "/projects/raftvec/architecture.svg",
        alt: "RaftVec system architecture diagram showing the aggregator fanning out to independently Raft-replicated shards",
        caption: "System architecture — aggregator fan-out to independently Raft-replicated shards",
      },
      {
        type: "image",
        src: "/projects/raftvec/write-path.svg",
        alt: "RaftVec write path sequence diagram showing a quorum-committed insert",
        caption: "Write path — quorum-committed insert across a shard's Raft group",
      },
      {
        type: "image",
        src: "/projects/raftvec/read-path.svg",
        alt: "RaftVec read path sequence diagram showing parallel fan-out search with top-k merge",
        caption: "Read path — parallel fan-out search with exact top-k merge",
      },
      {
        type: "image",
        src: "/projects/raftvec/chaos-timeline.png",
        alt: "Chaos test chart showing query latency and leader elections while a shard leader is killed mid-load-test",
        caption: "Chaos test — 18,001/18,001 requests succeeded through a live leader kill",
      },
      {
        type: "image",
        src: "/projects/raftvec/grafana-dashboard.png",
        alt: "Grafana dashboard showing RaftVec query latency, leader elections, replication lag, and vectors per replica",
        caption: "Grafana dashboard — query latency, leader elections, replication lag, and shard load",
      },
    ],
  },
  {
    name: "Jarvis",
    tagline: "Wearable AI Memory for Meta Ray-Ban Glasses",
    date: "April 2026 – July 2026",
    tags: ["WebSocket", "PostgreSQL", "LLM"],
    link: { label: "GitHub", href: "https://github.com/hiepnnguyentcu/jarvis" },
    bullets: [
      "Built a real-time speaker identification pipeline for Meta Ray-Ban audio streams using Resemblyzer voice embeddings over a buffered WebSocket connection, dynamically mapping anonymous transcription labels to named contacts",
      "Designed a conversational knowledge graph using Apache AGE (PostgreSQL), utilizing LLMs for Subject-Predicate-Object (SPO) triple extraction to surface context-aware contact briefings via graph traversal",
    ],
    artifacts: [
      {
        type: "image",
        src: "/projects/jarvis/architecture.png",
        alt: "Jarvis system architecture diagram",
        caption: "System architecture — glasses, iOS app, and backend processing pipeline",
      },
      {
        type: "image",
        src: "/projects/jarvis/knowledge-graph.gif",
        alt: "Jarvis iOS app demo showing a contact knowledge graph and AI recap",
        caption: "iOS app — contact knowledge graph and AI-generated recap",
      },
    ],
  },
  {
    name: "MiniAttention",
    tagline: "CUDA Attention Kernel",
    date: "April 2026 – June 2026",
    tags: ["CUDA", "Attention", "Profiling"],
    link: { label: "GitHub", href: "https://github.com/hiepnnguyentcu/attention-kernel" },
    bullets: [
      "Implemented a tiled CUDA forward attention kernel featuring online softmax and shared-memory blocking, shifting arithmetic intensity from 7.5 to 131 FLOPs/byte to successfully transition the workload from memory-bound to compute-bound",
      "Validated numerical correctness against PyTorch scaled_dot_product_attention across causal and non-causal paths within FP32 precision limits (zero absolute error); verified 99.8% of GPU time spent in-kernel via profiling",
    ],
    artifacts: [
      {
        type: "link",
        href: "https://colab.research.google.com/drive/1DMKuL5LaCnT8jwHVKR8lkxajxvYBinBK?usp=sharing",
        title: "MiniAttention — Benchmark Notebook",
        description:
          "Colab notebook profiling the custom CUDA attention kernel against PyTorch's scaled_dot_product_attention.",
      },
    ],
  },
  {
    name: "Bibo.AI",
    tagline: "Multilingual Children's Book Studio",
    date: "Feb 2025 – Dec 2025",
    tags: ["Go", "Celery", "Elasticsearch"],
    link: { label: "Demo", href: "https://app.bibo-ai.com/" },
    bullets: [
      "Shipped a concurrent asset engine pairing a Go API with Celery/Redis workers to orchestrate parallel text, image, and voice generation",
      "Implemented hybrid search pairing Elasticsearch and vector databases for semantic content recommendations in production",
    ],
    artifacts: [
      {
        type: "image",
        src: "/projects/bibo/workers.jpeg",
        alt: "Bibo.AI worker pipeline diagram showing Redis-queued Go workers for indexing, translation, and audio generation",
        caption: "Worker pipeline — Redis-queued Go workers for indexing, translation, and audio",
      },
      {
        type: "image",
        src: "/projects/bibo/audio-worker.jpeg",
        alt: "Bibo.AI audio generation worker diagram showing Google Cloud Speech API and Cloudinary integration",
        caption: "Audio worker detail — Google Cloud Speech API, Cloudinary, and MongoDB",
      },
    ],
  },
  {
    name: "IPELiNT",
    tagline: "AI Patent Analytics Platform",
    date: "Fall 2023 – Spring 2024",
    tags: ["React.js", "Express.js", "Node.js", "AWS DynamoDB", "AWS S3", "Amazon EKS"],
    link: { label: "Site", href: "https://ipelint.com/" },
    bullets: [
      "Led a 6-developer team to build a full-stack MERN application for automatic document parsing and patent analysis using GPT-4 with custom prompts, with a data pipeline to process 108GB of USPTO public patent application data for LLM training",
      "Architected microservices for parsing PDFs to JSON, feeding custom prompts into LLM for inference, and generating PDF reports",
    ],
    artifacts: [
      {
        type: "image",
        src: "/projects/ipelint/banner.jpeg",
        alt: "IPELiNT logo — Intelligent IP Analytics Done Efficiently",
        caption: "IPELiNT — Intelligent IP Analytics Done Efficiently",
      },
      {
        type: "image",
        src: "/projects/ipelint/poster.png",
        alt: "IPELiNT research poster detailing system architecture, LLM report workflow, and results",
        caption: "TCU SciCom research poster — architecture, LLM workflow, and results",
      },
    ],
  },
];
