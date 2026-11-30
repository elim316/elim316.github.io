(function () {
  "use strict";

  const PROJECTS = [
    /* [JUMPGATE HIDDEN: UNCOMMENT THIS OBJECT TO RE-ENABLE JUMPGATE IN PROJECTS]
    {
      id: "jumpgate-agentic-lz",
      title: "Jumpgate: Zero-Trust Agentic AI Landing Zone & Vending Machine",
      category: "agentic",
      categoryLabel: "Agentic & Cloud Security",
      year: "2026",
      summary:
        "Self-service Dual-VPC cloud landing zone and 14-step Vending Machine Agent that compresses 4 to 6 weeks of setup and IM8 security verification into under 3 minutes, driving $1.96M in realised public sector ARR (+$1.46M pipeline).",
      architecture:
        "Separates Ingress (Regional HTTPS ALB with TLS 1.3, Cloud Armor OWASP WAF, Serverless NEG, IAM-locked Cloud Run) from Egress (Secure Web Proxy Layer 7 domain allowlisting, Private Service Connect to the Gemini platform, non-root SHA-256 pinned containers) in Terraform. Paired with a 4-agent, 14-step ADLC pipeline enforcing an >=0.85 LLM-as-a-Judge quality gate and passing 14/14 Ingress runtime and 18/18 Egress static security checks.",
      stack: ["Terraform", "Dual-VPC & PSC", "14-Step ADLC", "IM8 Security"],
      repoUrl: "https://github.com/RZOWQ/trainee-project-jumpgate-agentic-lz",
      repoLabel: "Landing Zone Repo",
      secondaryRepoUrl: "https://github.com/jarrettyeo/vending-machine-agent",
      secondaryRepoLabel: "Vending Machine Repo",
    },
    */
    {
      id: "agent-tracer",
      title: "Antigravity Agent Tracer Plugin",
      category: "agentic",
      categoryLabel: "Agentic & DevTools",
      year: "2026",
      summary:
        "Awarded 1st Place at Google's AI Agent Lab Hackathon 2026. Real-time visual step timeline and three-lane architecture explorer for AI agents, turning raw background transcripts into clear Timeline, Architecture, and Simplified views.",
      architecture:
        "Lightweight zero-dependency Python 3 server streaming live conversation logs every 1.5 seconds into an interactive Vis.js and SVG frontend. Automatically catches failed tool calls, strips internal log noise, and lets engineers inspect child subagent runs inline.",
      stack: ["Python", "Vis.js", "SVG", "Live Logs"],
      repoUrl: "https://github.com/elim316/Antigravity-Agent-Tracer-Plugin",
    },
    {
      id: "antigravity-harness",
      title: "Antigravity Harness",
      category: "agentic",
      categoryLabel: "Agentic & DevTools",
      year: "2026",
      summary:
        "Unified multi-agent workspace combining a customisable two-by-two split view, parallel agent chat sessions, embedded Agent Tracer timeline, scheduled tasks, and live 200k memory tracking.",
      architecture:
        "Streams per-turn prompt, cached-memory, and output token counts from the local language service, tracks memory usage against the 200k token limit, and lets engineers prompt multiple agents side by side.",
      stack: ["Python", "Connect-RPC", "JavaScript", "CSS Grid"],
      repoUrl: "https://github.com/elim316/Antigravity-Harness",
    },
    {
      id: "meeting-prep-agent",
      title: "Smart Meeting Prep and Dossier Agent",
      category: "agentic",
      categoryLabel: "Agentic & DevTools",
      year: "2026",
      summary:
        "Two-stage scheduled agent that pulls context across Calendar, Gmail, Chat, Drive, and People Directory to deliver verified one-page meeting briefings.",
      architecture:
        "Pairs an evening preview briefing with a one-hour pre-call reminder. Backed by a 5-scenario, 36-check automated test suite that catches invented speaker titles, broken links, and duplicate alerts before anything is sent.",
      stack: ["Python", "Workspace APIs", "36 Quality Checks", "Scheduler"],
      repoUrl: "https://github.com/elim316/Antigravity-Meeting-Prep-Agent",
    },
    {
      id: "algo-studio",
      title: "Algo Studio",
      category: "fullstack",
      categoryLabel: "Full-Stack & DevTools",
      year: "2026",
      summary:
        "Interactive 120-day software engineering interview coach shipped as an offline progressive web app and developer sidecar. Features 286 runnable problems, 596 hidden edge cases, a Python Tutor heap and AST visualiser, empirical Big-O plotting, and a Think-Aloud grader.",
      architecture:
        "Zero-backend browser workspace executing Python via Pyodide WebAssembly alongside a custom AST step tracer that renders stack frames, object graphs, and heap pointers live. Backed by a 60-test verification suite and synchronised offline storage.",
      stack: ["JavaScript", "Pyodide WASM", "AST Visualiser", "Offline PWA"],
      repoUrl: "https://github.com/elim316/algo-studio",
      repoLabel: "Repository",
      secondaryRepoUrl: "https://elim316.github.io/algo-studio/",
      secondaryRepoLabel: "Live App",
    },
    {
      id: "eduverse",
      title: "EduVerse",
      category: "fullstack",
      categoryLabel: "Full-Stack & Cloud",
      year: "2025",
      summary:
        "Awarded 2nd Place Overall at NUS, Singtel, and Millennium Management LifeHack 2025. Adaptive learning platform pairing interactive lessons with an ~85% accurate student mastery model.",
      architecture:
        "Modular React, Next.js, and TypeScript web platform running on Cloudflare Workers for fast global response times, paired with a Python and PyTorch student mastery engine that tailors practice topics automatically.",
      stack: ["React", "TypeScript", "Cloudflare Workers", "PyTorch"],
      repoUrl: "https://github.com/elim316/eduverse",
    },
    {
      id: "mindsync",
      title: "MINDSync (Lobang-Octagon)",
      category: "fullstack",
      categoryLabel: "Full-Stack & Cloud",
      year: "2026",
      summary:
        "Built for Hack4Good. Centralised multi-branch event and volunteer platform for MINDS, replacing scattered spreadsheets and manual sign-up forms across centres.",
      architecture:
        "Role-based web application built with TypeScript, Next.js, and Supabase supporting staff, caregivers, and volunteers with shared calendars, conflict-free sign-ups, and live shift coverage tracking.",
      stack: ["TypeScript", "Next.js", "Supabase", "PostgreSQL"],
      repoUrl: "https://github.com/elim316/Lobang-octagon",
    },
    {
      id: "multi-cloud-serverless",
      title: "Multi-Cloud Serverless Application",
      category: "fullstack",
      categoryLabel: "Full-Stack & Cloud",
      year: "2025",
      summary:
        "Full-stack serverless web application showcasing portable cloud architecture, live data sync across open browser tabs, and automated deployment pipelines.",
      architecture:
        "React and Vite frontend hosted on Vercel backed by Supabase authentication and live database sync, paired with AWS serverless resources managed through automated Terraform templates and GitHub Actions.",
      stack: ["React", "Terraform", "Supabase", "AWS", "GitHub Actions"],
      repoUrl: "https://github.com/elim316/multi-cloud-serverless-app",
    },
    {
      id: "uq-xai-battery",
      title: "Uncertainty Quantification & XAI for Battery Analytics",
      category: "ml",
      categoryLabel: "ML & Research",
      year: "2025",
      summary:
        "First-author paper at APSIPA ASC 2025 (IEEE Xplore) from A*STAR research. Deep learning framework that predicts battery health inside a verified 95.2% confidence band.",
      architecture:
        "Combines calibrated deep neural networks with SHAP and LIME feature explanations across the McMaster and Oxford datasets so engineers see both the confidence range (0.012 calibration error) and whether voltage or heat drove each forecast.",
      stack: ["Python", "Deep Learning", "95.2% Confidence", "SHAP / LIME"],
      repoUrl: "https://github.com/elim316/UQ-XAI-battery-analytics",
    },
    {
      id: "semantic-segmentation",
      title: "Real-Time Semantic Segmentation & Multimodal Captioning",
      category: "ml",
      categoryLabel: "ML & Research",
      year: "2025",
      summary:
        "Live computer vision pipeline that highlights objects pixel by pixel on webcam video while describing each scene in plain English.",
      architecture:
        "Processes live video streams through a PyTorch DeepLabV3+ vision model to colour-code distinct objects via OpenCV, paired with the BLIP vision-language model to generate live scene descriptions.",
      stack: ["Python", "PyTorch", "DeepLabV3+", "BLIP", "OpenCV"],
      repoUrl: "https://github.com/elim316/real-time-cv-vlm-pipeline",
    },
    {
      id: "transport-gpt",
      title: "TransportGPT",
      category: "ml",
      categoryLabel: "ML & Research",
      year: "2024",
      summary:
        "Built for the NUS NCS Innovation Challenge 2024. Traffic intelligence system combining live road camera feeds, vehicle counting, and natural-language route updates.",
      architecture:
        "Pairs real-time YOLOv3 vehicle detection on road camera feeds with traffic flow forecasting and language models to summarise congestion bottlenecks and suggest clearer alternative routes.",
      stack: ["Python", "LangChain", "YOLOv3", "Computer Vision"],
      repoUrl: "https://github.com/elim316/TransportGPT",
    },
    {
      id: "panasonic-hvac",
      title: "Panasonic Commercial HVAC Control Dashboard",
      category: "fullstack",
      categoryLabel: "Full-Stack & Cloud",
      year: "2024",
      summary:
        "Industry project creating a centralised web dashboard to monitor and control commercial air-conditioning systems across building floors.",
      architecture:
        "Combines a Svelte web interface and interactive 3D floor-plan visualiser in Three.js with a live WebSocket backend streaming room temperatures, unit status, and energy usage.",
      stack: ["Svelte", "Three.js", "Node.js", "WebSockets"],
      repoUrl: "https://github.com/elim316/Panasonic-HVAC-Dashboard-overview",
    },
    {
      id: "operation-guardian",
      title: "Autonomous Air Defence System (DSTA BrainHack 2024)",
      category: "ml",
      categoryLabel: "ML & Research",
      year: "2024",
      summary:
        "Semifinalist at DSTA BrainHack 2024 (TIL-AI). Voice-controlled AI pipeline that turns spoken mission instructions into live aircraft detection on screen.",
      architecture:
        "Dockerised system linking OpenAI Whisper speech-to-text, a custom language parser (>85% accuracy) that extracts target descriptions, and a vision-language detector (~80% box alignment accuracy) to lock onto matching aircraft.",
      stack: ["Python", "OpenAI Whisper", "NLP (>85%)", "Vision AI", "Docker"],
      repoUrl: "https://github.com/elim316/TIL-AI-brainhack2024-project-overview",
    },
    {
      id: "onlynotes",
      title: "OnlyNotes Note Sharing Application",
      category: "fullstack",
      categoryLabel: "Full-Stack & Cloud",
      year: "2024",
      summary:
        "Collaborative Android study application for sharing class notes, flashcards, and study groups, built with Kotlin, Jetpack Compose, and Firebase.",
      architecture:
        "Native Android app structured with clean MVVM architecture and Jetpack Compose screens, backed by Firebase sign-in, real-time Cloud Firestore document sync, and cloud file storage.",
      stack: ["Kotlin", "Jetpack Compose", "Firebase", "Android MVVM"],
      repoUrl: "https://github.com/elim316/OnlyNotes-Note-Sharing-Application",
    },
    {
      id: "lobangcube",
      title: "LobangCube Financial Wellness Platform",
      category: "fullstack",
      categoryLabel: "Full-Stack & Cloud",
      year: "2025",
      summary:
        "Interactive personal finance and budgeting app built with Python and Streamlit to visualise monthly cashflow, savings progress, and spending habits.",
      architecture:
        "Python and Streamlit web application that organises personal spending records, tracks budget goals by category, and renders interactive visual charts.",
      stack: ["Python", "Streamlit", "Financial Analytics", "Data Visualisation"],
      repoUrl: "https://github.com/elim316/LobangCube-showcase",
    },
  ];

  const BIBTEX_ENTRIES = {
    "11249263": `@inproceedings{lim2025uqxai,
  author    = {Lim, Elias and others},
  title     = {A Unified Framework for Interpretable and Uncertainty-Aware Battery State of Health Estimation Using Deep Neural Networks},
  booktitle = {APSIPA ASC / IEEE Xplore},
  year      = {2025},
  url       = {https://ieeexplore.ieee.org/document/11249263}
}`,
    "10892827": `@inproceedings{lim2025teamwork,
  author    = {Lim, Elias and others},
  title     = {Teamwork Assessment in Software Engineering Education},
  booktitle = {IEEE Xplore},
  year      = {2025},
  url       = {https://ieeexplore.ieee.org/document/10892827}
}`,
  };

  let activeFilter = "all";

  let visualInstanceCounter = 0;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeHttpUrl(rawUrl, fallback = "https://github.com/elim316") {
    try {
      const parsed = new URL(String(rawUrl || "").trim());
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch (_) {}
    return fallback;
  }

  function sanitizeDomSlug(rawId) {
    return String(rawId || "")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function clipSvgLabel(text, maxLen) {
    const clean = String(text || "").trim();
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, Math.max(1, maxLen - 1)).trim();
  }

  function renderAutoBlueprintVisual(project) {
    const p = project || {};
    const rawNodes =
      Array.isArray(p.visualNodes) && p.visualNodes.length >= 3
        ? p.visualNodes
        : Array.isArray(p.stack) && p.stack.length >= 3
          ? [p.stack[0], p.stack[1], p.stack[2]]
          : ["CLIENT", (p.stack && p.stack[0]) || "CORE", "STORAGE"];

    const n1 = escapeHtml(clipSvgLabel(rawNodes[0], 11).toUpperCase());
    const n2 = escapeHtml(clipSvgLabel(rawNodes[1], 11).toUpperCase());
    const n3 = escapeHtml(clipSvgLabel(rawNodes[2], 11).toUpperCase());
    const subBadge = escapeHtml(
      clipSvgLabel((p.stack && p.stack[0]) || p.year || "GitHub", 14)
    );
    const readout = escapeHtml(
      p.readout ||
        (Array.isArray(p.stack) && p.stack.length
          ? p.stack.slice(0, 3).join(", ")
          : "Live GitHub Repository")
    );

    return `
      <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
        <path class="trace-edge" d="M 96 48 L 132 30" />
        <path class="trace-edge" d="M 96 48 L 132 68" />
        <path class="trace-edge" d="M 212 30 L 236 48" />
        <path class="trace-edge" d="M 212 68 L 236 48" />
        <path class="trace-packet" d="M 96 48 L 132 30" />
        <path class="trace-packet" d="M 212 30 L 236 48" />
        <rect class="trace-node" x="16" y="30" width="80" height="36" rx="7" />
        <text x="56" y="51" text-anchor="middle" class="visual-label">${n1}</text>
        <rect class="trace-node node-accent" x="132" y="12" width="80" height="32" rx="6" />
        <text x="172" y="31" text-anchor="middle" class="visual-badge">${n2}</text>
        <rect class="trace-node" x="132" y="52" width="80" height="32" rx="6" />
        <text x="172" y="71" text-anchor="middle" class="visual-label">${n3}</text>
        <circle class="trace-node node-accent" cx="268" cy="48" r="22" />
        <text x="268" y="51" text-anchor="middle" class="visual-badge">LIVE</text>
      </svg>
      <div class="sandbox-bar">
        <span class="sandbox-readout">${readout}</span>
        <span class="visual-badge">${subBadge}</span>
      </div>
    `;
  }

  function getProjectVisual(projectOrId) {
    const p =
      typeof projectOrId === "object" && projectOrId !== null
        ? projectOrId
        : PROJECTS.find((item) => item.id === projectOrId) || { id: projectOrId };
    const id = p.id;
    const uid = ++visualInstanceCounter;

    switch (id) {
      case "jumpgate-agentic-lz":
        return `
          <svg class="visual-svg" viewBox="0 0 320 98" aria-hidden="true">
            <path class="trace-edge" d="M 88 50 L 114 50" />
            <path class="trace-edge" d="M 206 38 L 232 28" />
            <path class="trace-edge" d="M 206 62 L 232 72" />
            <path class="trace-packet" d="M 88 50 L 114 50" />
            <path class="trace-packet" d="M 206 38 L 232 28" />
            <path class="trace-packet" d="M 206 62 L 232 72" />
            <g class="clickable-node is-selected" data-jg="vpc">
              <rect class="trace-node node-accent" x="10" y="28" width="78" height="44" rx="7" />
              <text x="49" y="46" text-anchor="middle" class="visual-badge">INGRESS VPC</text>
              <text x="49" y="59" text-anchor="middle" class="deck-svg-label">14/14 WAF</text>
            </g>
            <g class="clickable-node" data-jg="adlc">
              <rect class="trace-node node-accent" x="114" y="26" width="92" height="48" rx="8" />
              <text x="160" y="46" text-anchor="middle" class="visual-badge">14-STEP ADLC</text>
              <text x="160" y="61" text-anchor="middle" class="visual-label">&lt; 3m, &gt;=0.85</text>
            </g>
            <g class="clickable-node" data-jg="egress">
              <rect class="trace-node" x="232" y="10" width="78" height="36" rx="6" />
              <text x="271" y="25" text-anchor="middle" class="visual-badge">PSC + SWP</text>
              <text x="271" y="37" text-anchor="middle" class="deck-svg-label">18/18 Egress</text>
            </g>
            <g class="clickable-node" data-jg="arr">
              <rect class="trace-node" x="232" y="54" width="78" height="36" rx="6" />
              <text x="271" y="69" text-anchor="middle" class="visual-label">IMPACT</text>
              <text x="271" y="81" text-anchor="middle" class="deck-svg-label">$1.96M ARR</text>
            </g>
          </svg>
          <div class="sandbox-bar" data-sandbox="jumpgate">
            <span class="sandbox-readout" data-role="readout-jumpgate">Dual-VPC: 14/14 Ingress &amp; 18/18 Egress IM8 PASS</span>
            <div class="sandbox-pills">
              <button type="button" class="sandbox-pill active" data-jg-btn="vpc">32/32 IM8</button>
              <button type="button" class="sandbox-pill" data-jg-btn="adlc">&lt; 3m ADLC</button>
              <button type="button" class="sandbox-pill" data-jg-btn="arr">$1.96M ARR</button>
            </div>
          </div>
        `;
      case "agent-tracer":
        return `
          <svg class="visual-svg" viewBox="0 0 320 98" aria-hidden="true">
            <path class="trace-edge" d="M 84 50 L 114 50" />
            <path class="trace-edge" d="M 206 40 L 232 28" />
            <path class="trace-edge" d="M 206 60 L 232 72" />
            <path class="trace-packet" d="M 84 50 L 114 50" />
            <path class="trace-packet" d="M 206 40 L 232 28" />
            <path class="trace-packet" d="M 206 60 L 232 72" />
            <g class="clickable-node" data-step="user">
              <rect class="trace-node" x="10" y="32" width="74" height="36" rx="7" />
              <text x="47" y="48" text-anchor="middle" class="visual-label">01: PROMPT</text>
              <text x="47" y="60" text-anchor="middle" class="deck-svg-label">12ms</text>
            </g>
            <g class="clickable-node is-selected" data-step="planner">
              <rect class="trace-node node-accent" x="114" y="28" width="92" height="44" rx="8" />
              <text x="160" y="47" text-anchor="middle" class="visual-badge">02: PLANNER</text>
              <text x="160" y="61" text-anchor="middle" class="visual-label">LLM, 640ms</text>
            </g>
            <g class="clickable-node" data-step="mcp">
              <rect class="trace-node node-accent" x="232" y="10" width="78" height="34" rx="6" />
              <text x="271" y="25" text-anchor="middle" class="visual-badge">03: MCP</text>
              <text x="271" y="37" text-anchor="middle" class="deck-svg-label">310ms</text>
            </g>
            <g class="clickable-node" data-step="subagent">
              <rect class="trace-node" x="232" y="54" width="78" height="34" rx="6" />
              <text x="271" y="69" text-anchor="middle" class="visual-label">04: SUB</text>
              <text x="271" y="81" text-anchor="middle" class="deck-svg-label">1.2s</text>
            </g>
          </svg>
          <div class="sandbox-bar" data-sandbox="agent-tracer">
            <span class="sandbox-readout" data-role="readout-agent-tracer">Step #02 PLANNER, 640ms</span>
            <div class="sandbox-pills">
              <button type="button" class="sandbox-pill" data-step-btn="user">#01 User</button>
              <button type="button" class="sandbox-pill active" data-step-btn="planner">#02 Plan</button>
              <button type="button" class="sandbox-pill" data-step-btn="mcp">#03 MCP</button>
              <button type="button" class="sandbox-pill" data-step-btn="subagent">#04 Sub</button>
            </div>
          </div>
        `;
      case "antigravity-harness":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <defs>
              <clipPath id="harness-bar-clip-${uid}">
                <rect x="28" y="75" width="264" height="6" rx="3" />
              </clipPath>
            </defs>
            <g class="clickable-node" data-turn-btn="turn2">
              <rect data-role="harness-pane-turn2" x="18" y="6" width="138" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.2" />
              <text data-role="harness-pane-text-turn2" x="87" y="19" text-anchor="middle" class="visual-badge">PANE 1: AGENT CHAT</text>
            </g>
            <g class="clickable-node" data-turn-btn="turn8">
              <rect data-role="harness-pane-turn8" x="164" y="6" width="138" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
              <text data-role="harness-pane-text-turn8" x="233" y="19" text-anchor="middle" class="visual-label">PANE 2: SUBAGENT</text>
            </g>
            <g class="clickable-node" data-turn-btn="turn14">
              <rect data-role="harness-pane-turn14" x="18" y="30" width="138" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
              <text data-role="harness-pane-text-turn14" x="87" y="43" text-anchor="middle" class="visual-label">PANE 3: TRACE GRAPH</text>
            </g>
            <rect x="164" y="30" width="138" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
            <text x="233" y="43" text-anchor="middle" class="visual-badge" data-role="harness-rpc-status">71% Cached</text>
            <rect x="18" y="55" width="284" height="33" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
            <text x="28" y="69" class="visual-label" data-role="harness-bar-label">CONTEXT WINDOW: 142k / 200k TOKENS</text>
            <rect x="28" y="75" width="264" height="6" rx="3" fill="var(--bg-subtle)" />
            <rect class="token-fill-bar" data-role="harness-token-bar" clip-path="url(#harness-bar-clip-${uid})" x="28" y="75" width="187" height="6" rx="3" fill="var(--accent)" />
          </svg>
          <div class="sandbox-bar" data-sandbox="antigravity-harness">
            <span class="sandbox-readout" data-role="readout-antigravity-harness">142k / 200k, Healthy</span>
            <div class="sandbox-pills">
              <button type="button" class="sandbox-pill" data-turn-btn="turn2">Turn 2</button>
              <button type="button" class="sandbox-pill active" data-turn-btn="turn8">Turn 8</button>
              <button type="button" class="sandbox-pill" data-turn-btn="turn14">Turn 14</button>
            </div>
          </div>
        `;
      case "meeting-prep-agent":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <rect x="14" y="18" width="84" height="56" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
            <text x="56" y="40" text-anchor="middle" class="visual-label">STAGE 1</text>
            <text x="56" y="55" text-anchor="middle" class="visual-badge">NBD Dossier</text>
            <path class="trace-edge" d="M 98 46 L 122 46" />
            <path class="trace-packet" d="M 98 46 L 122 46" />
            <g class="check-pill c1 is-highlighted clickable-node" data-prep-btn="linter">
              <rect x="122" y="12" width="104" height="19" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.2" />
              <text x="174" y="25" text-anchor="middle" class="visual-badge">&#10003; Citations</text>
            </g>
            <g class="check-pill c2 is-highlighted clickable-node" data-prep-btn="nbd">
              <rect x="122" y="36" width="104" height="19" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.2" />
              <text x="174" y="49" text-anchor="middle" class="visual-badge">&#10003; 36/36 Checks</text>
            </g>
            <g class="check-pill c3 is-highlighted clickable-node" data-prep-btn="t1h">
              <rect x="122" y="60" width="104" height="19" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.2" />
              <text x="174" y="73" text-anchor="middle" class="visual-badge">&#10003; T-1h Window</text>
            </g>
            <path class="trace-edge" d="M 226 46 L 248 46" />
            <rect class="trace-node node-accent" x="248" y="27" width="58" height="38" rx="7" />
            <text x="277" y="50" text-anchor="middle" class="visual-label">BRIEF</text>
          </svg>
          <div class="sandbox-bar" data-sandbox="meeting-prep">
            <span class="sandbox-readout" data-role="readout-meeting-prep">Linter: 0 hallucinated URLs</span>
            <div class="sandbox-pills">
              <button type="button" class="sandbox-pill active" data-prep-btn="linter">Linter</button>
              <button type="button" class="sandbox-pill" data-prep-btn="nbd">NBD Cron</button>
              <button type="button" class="sandbox-pill" data-prep-btn="t1h">T-1h Alert</button>
            </div>
          </div>
        `;
      case "algo-studio":
        return `
          <div class="algo-device-stage" data-algo-stage="true">
            <div class="algo-3d-phone-wrap">
              <div class="algo-3d-phone" data-role="algo-3d-phone" data-mode="pwa">
                <div class="algo-3d-bezel">
                  <div class="algo-3d-screen">
                    <div class="algo-mini-island" aria-hidden="true"></div>
                    <div class="algo-screen-pane is-active" data-algo-pane="pwa">
                      <span class="algo-scr-kicker">Offline PWA</span>
                      <span class="algo-scr-stat">Algo Studio</span>
                      <div class="algo-scr-card">286 Problems<br/>596 Cases</div>
                      <div class="algo-scr-card algo-scr-card--extra">Pyodide WASM</div>
                      <span class="algo-scr-pass">PASS 60/60</span>
                    </div>
                    <div class="algo-screen-pane" data-algo-pane="ast">
                      <span class="algo-scr-kicker">Python Tutor</span>
                      <span class="algo-scr-stat">Stack &amp; Heap</span>
                      <div class="algo-scr-card">curr -&gt; 0x1A</div>
                      <div class="algo-scr-card algo-scr-card--extra">0x1A.next -&gt; 0x2B</div>
                      <span class="algo-scr-pass">Step 4 / 9</span>
                    </div>
                    <div class="algo-screen-pane" data-algo-pane="bigo">
                      <span class="algo-scr-kicker">Big-O Plot</span>
                      <span class="algo-scr-stat">O(n log n)</span>
                      <svg class="algo-bigo-svg" viewBox="0 0 96 64" aria-hidden="true">
                        <line x1="8" y1="54" x2="88" y2="54" stroke="var(--border-strong)" stroke-width="1.2" />
                        <line x1="8" y1="8" x2="8" y2="54" stroke="var(--border-strong)" stroke-width="1.2" />
                        <path d="M 8 52 Q 46 44, 86 14" fill="none" stroke="var(--accent)" stroke-width="2.2" />
                        <path d="M 8 52 Q 52 49, 86 34" fill="none" stroke="var(--signal-teal)" stroke-width="1.8" stroke-dasharray="3 2" />
                      </svg>
                      <span class="algo-scr-pass">Fitted 0.42 ms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="algo-device-specs">
              <span class="algo-spec-title" data-role="algo-spec-title">Installable Offline PWA</span>
              <span class="algo-spec-desc" data-role="algo-spec-desc">Runs Python 3 and SQLite 3 directly in browser WebAssembly with zero backend.</span>
              <div class="algo-spec-metrics">
                <span class="algo-spec-chip">286 Problems</span>
                <span class="algo-spec-chip">596 Edge Cases</span>
                <span class="algo-spec-chip">60 / 60 Tests</span>
              </div>
            </div>
          </div>
          <div class="sandbox-bar" data-sandbox="algo-studio">
            <span class="sandbox-readout" data-role="readout-algo-studio">3D iPhone PWA, Hover to tilt</span>
            <div class="sandbox-pills">
              <button type="button" class="sandbox-pill active" data-algo-mode="pwa">3D PWA</button>
              <button type="button" class="sandbox-pill" data-algo-mode="ast">AST &amp; Heap</button>
              <button type="button" class="sandbox-pill" data-algo-mode="bigo">Big-O Plot</button>
            </div>
          </div>
        `;
      case "eduverse":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <defs>
              <clipPath id="kt-bars-clip-${uid}">
                <rect x="20" y="20" width="280" height="56" />
              </clipPath>
            </defs>
            <text x="24" y="14" class="visual-label">KNOWLEDGE TRACING MASTERY</text>
            <text x="296" y="14" text-anchor="end" class="visual-badge">2nd Place LifeHack</text>
            <g clip-path="url(#kt-bars-clip-${uid})">
              <rect class="kt-bar b1" x="44" y="48" width="36" height="32" rx="4" fill="var(--accent-subtle)" stroke="var(--accent)" stroke-width="1.2" />
              <rect class="kt-bar b2" x="108" y="40" width="36" height="40" rx="4" fill="var(--accent-subtle)" stroke="var(--accent)" stroke-width="1.2" />
              <rect class="kt-bar b3" x="172" y="32" width="36" height="48" rx="4" fill="var(--accent)" />
              <rect class="kt-bar b1" x="236" y="42" width="36" height="38" rx="4" fill="var(--accent-subtle)" stroke="var(--accent)" stroke-width="1.2" />
            </g>
            <line x1="24" y1="76" x2="296" y2="76" stroke="var(--border-strong)" stroke-width="1.2" />
            <text x="62" y="90" text-anchor="middle" class="visual-label">ALG</text>
            <text x="126" y="90" text-anchor="middle" class="visual-label">SYS</text>
            <text x="190" y="90" text-anchor="middle" class="visual-label">ML</text>
            <text x="254" y="90" text-anchor="middle" class="visual-label">NET</text>
          </svg>
          <div class="sandbox-bar">
            <span class="sandbox-readout">PyTorch kt_models, Adaptive routing</span>
            <span class="visual-badge">Next.js + Python</span>
          </div>
        `;
      case "mindsync":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <g class="fan-card fc-left">
              <rect x="48" y="18" width="92" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.3" />
              <text x="94" y="38" text-anchor="middle" class="visual-label">BRANCH A</text>
              <text x="94" y="54" text-anchor="middle" class="visual-badge">14 Volunteers</text>
            </g>
            <g class="fan-card fc-right">
              <rect x="180" y="18" width="92" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.3" />
              <text x="226" y="38" text-anchor="middle" class="visual-label">BRANCH C</text>
              <text x="226" y="54" text-anchor="middle" class="visual-badge">19 Volunteers</text>
            </g>
            <g class="fan-card fc-mid">
              <rect x="112" y="12" width="96" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.6" />
              <text x="160" y="34" text-anchor="middle" class="visual-label">MINDS HUB</text>
              <text x="160" y="50" text-anchor="middle" class="visual-badge">Synchronised</text>
              <rect x="128" y="60" width="64" height="6" rx="3" fill="var(--accent-subtle)" />
            </g>
          </svg>
          <div class="sandbox-bar">
            <span class="sandbox-readout">4 roles, Real-time coverage &amp; CSV export</span>
            <span class="visual-badge">Supabase RLS</span>
          </div>
        `;
      case "multi-cloud-serverless":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <path class="trace-edge" d="M 90 24 L 118 42" />
            <path class="trace-edge" d="M 90 70 L 118 54" />
            <path class="trace-edge" d="M 202 48 L 228 30" />
            <path class="trace-edge" d="M 202 48 L 228 68" />
            <path class="trace-packet" d="M 90 24 L 118 42" />
            <path class="trace-packet" d="M 90 70 L 118 54" />
            <path class="trace-packet" d="M 202 48 L 228 30" />
            <path class="trace-packet" d="M 202 48 L 228 68" />

            <rect class="trace-node" x="14" y="10" width="76" height="28" rx="6" />
            <text x="52" y="27" text-anchor="middle" class="visual-label">TAB A: UI</text>
            <rect class="trace-node" x="14" y="56" width="76" height="28" rx="6" />
            <text x="52" y="73" text-anchor="middle" class="visual-label">TAB B: UI</text>

            <rect class="trace-node node-accent" x="118" y="24" width="84" height="48" rx="9" />
            <text x="160" y="45" text-anchor="middle" class="visual-badge">SUPABASE</text>
            <text x="160" y="59" text-anchor="middle" class="visual-label">Realtime Bus</text>

            <rect class="trace-node" x="228" y="12" width="78" height="30" rx="6" />
            <text x="267" y="30" text-anchor="middle" class="visual-label">VERCEL CDN</text>
            <rect class="trace-node node-accent" x="228" y="54" width="78" height="30" rx="6" />
            <text x="267" y="72" text-anchor="middle" class="visual-badge">AWS + IaC</text>
          </svg>
          <div class="sandbox-bar">
            <span class="sandbox-readout">Cross-tab WebSocket sync &amp; cloud-portable IaC</span>
            <span class="visual-badge">Terraform + AWS</span>
          </div>
        `;
      case "uq-xai-battery":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <text x="20" y="16" class="visual-label" data-role="aci-svg-title">95% ADAPTIVE CONFORMAL INTERVAL (ACI)</text>
            <path class="ci-band" data-role="aci-band-path" d="M 24 24 Q 110 34, 190 50 T 296 68 L 296 90 Q 190 74, 110 56 T 24 44 Z" fill="var(--accent)" />
            <path d="M 24 34 Q 110 45, 190 62 T 296 79" fill="none" stroke="var(--accent)" stroke-width="2.2" />
            <circle class="trace-node node-accent" cx="190" cy="62" r="4.5" />
          </svg>
          <div class="sandbox-bar" data-sandbox="uq-xai">
            <span class="sandbox-readout" data-role="readout-uq-xai">PICP: 0.952, ECE: 0.012</span>
            <div class="sandbox-pills">
              <button type="button" class="sandbox-pill" data-ci-btn="90">90% ACI</button>
              <button type="button" class="sandbox-pill active" data-ci-btn="95">95% ACI</button>
              <button type="button" class="sandbox-pill" data-ci-btn="99">99% ACI</button>
            </div>
          </div>
        `;
      case "semantic-segmentation":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <rect x="16" y="8" width="288" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
            <polygon points="24,60 96,34 224,34 296,60" fill="var(--accent-subtle)" stroke="var(--accent)" stroke-width="1.2" />
            <text x="90" y="54" text-anchor="middle" class="visual-label">ROAD MASK, 98%</text>
            <g class="yolo-box yb-1">
              <rect x="158" y="16" width="84" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--signal-teal)" stroke-width="1.5" />
              <text x="200" y="31" text-anchor="middle" class="visual-badge">DEEPLABV3+</text>
              <text x="200" y="43" text-anchor="middle" class="deck-svg-label">Vehicle, 0.94</text>
            </g>
            <rect x="16" y="71" width="288" height="19" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.1" />
            <text x="160" y="84" text-anchor="middle" class="visual-badge">BLIP CAPTION: &quot;Active vehicle on urban roadway&quot;</text>
          </svg>
          <div class="sandbox-bar">
            <span class="sandbox-readout">Live ResNet50 pixel masks + BLIP VLM captioning</span>
            <span class="visual-badge">PyTorch + HF</span>
          </div>
        `;
      case "transport-gpt":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <line x1="20" y1="30" x2="300" y2="30" stroke="var(--border-strong)" stroke-dasharray="6 6" />
            <line x1="20" y1="70" x2="300" y2="70" stroke="var(--border-strong)" stroke-dasharray="6 6" />
            <g class="yolo-box yb-1">
              <rect x="44" y="36" width="70" height="28" rx="4" fill="var(--accent-subtle)" stroke="var(--accent)" stroke-width="1.5" />
              <text x="79" y="53" text-anchor="middle" class="visual-badge">VEH 0.96</text>
            </g>
            <g class="yolo-box yb-2">
              <rect x="188" y="36" width="80" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--signal-teal)" stroke-width="1.5" />
              <text x="228" y="53" text-anchor="middle" class="visual-label">FLOW: MOD</text>
            </g>
            <text x="22" y="18" class="visual-label">YOLOv3 STREAM &#8594; LANGCHAIN ADVISORY</text>
          </svg>
          <div class="sandbox-bar">
            <span class="sandbox-readout">Live camera CV detection + LLM synthesis</span>
            <span class="visual-badge">NUS NCS 2024</span>
          </div>
        `;
      case "panasonic-hvac":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <g class="iso-zone iz-bottom">
              <polygon points="160,38 244,64 160,90 76,64" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.3" />
            </g>
            <g class="iso-zone iz-top">
              <polygon points="160,14 244,40 160,66 76,40" fill="var(--accent-subtle)" stroke="var(--accent)" stroke-width="1.5" />
              <text x="160" y="44" text-anchor="middle" class="visual-badge">ZONE A: 21.5°C</text>
            </g>
            <text x="20" y="18" class="visual-label">3D FLOOR PLAN</text>
          </svg>
          <div class="sandbox-bar">
            <span class="sandbox-readout">Interactive 3D zone telemetry &amp; control</span>
            <span class="visual-badge">Three.js + Svelte</span>
          </div>
        `;
      case "operation-guardian":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <rect x="14" y="12" width="132" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
            <text x="80" y="26" text-anchor="middle" class="visual-label">WHISPER AUDIO ASR</text>
            <text x="80" y="38" text-anchor="middle" class="deck-svg-label">&quot;Track target sector 4&quot;</text>

            <rect x="14" y="52" width="132" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.3" />
            <text x="80" y="66" text-anchor="middle" class="visual-badge">NLP PARSER (&gt;85%)</text>
            <text x="80" y="78" text-anchor="middle" class="deck-svg-label">{action: &quot;LOCK&quot;, id: 4}</text>

            <path class="trace-edge" d="M 146 68 L 182 54" />
            <path class="trace-packet" d="M 146 68 L 182 54" />

            <circle cx="242" cy="48" r="36" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
            <circle cx="242" cy="48" r="22" fill="none" stroke="var(--accent)" stroke-dasharray="4 4" stroke-width="1.2" />
            <line x1="202" y1="48" x2="282" y2="48" stroke="var(--border-subtle)" />
            <line x1="242" y1="8" x2="242" y2="88" stroke="var(--border-subtle)" />
            <g class="yolo-box yb-1">
              <rect x="220" y="32" width="44" height="24" rx="4" fill="var(--accent-subtle)" stroke="var(--accent)" stroke-width="1.5" />
              <text x="242" y="47" text-anchor="middle" class="visual-badge">VLM 80%</text>
            </g>
          </svg>
          <div class="sandbox-bar">
            <span class="sandbox-readout">Semifinalist, Whisper ASR + NLP JSON + VLM lock</span>
            <span class="visual-badge">DSTA TIL-AI</span>
          </div>
        `;
      case "onlynotes":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <g class="fan-card fc-left">
              <rect x="34" y="16" width="96" height="64" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
              <text x="82" y="36" text-anchor="middle" class="visual-label">NOTE DECK</text>
              <text x="82" y="50" text-anchor="middle" class="deck-svg-label">Markdown + PDF</text>
              <rect x="52" y="58" width="60" height="5" rx="2.5" fill="var(--bg-subtle)" />
            </g>
            <g class="fan-card fc-right">
              <rect x="190" y="16" width="96" height="64" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.2" />
              <text x="238" y="36" text-anchor="middle" class="visual-label">FLASHCARDS</text>
              <text x="238" y="50" text-anchor="middle" class="deck-svg-label">Active Recall</text>
              <rect x="208" y="58" width="60" height="5" rx="2.5" fill="var(--bg-subtle)" />
            </g>
            <g class="fan-card fc-mid">
              <rect x="106" y="10" width="108" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.6" />
              <text x="160" y="30" text-anchor="middle" class="visual-badge">JETPACK COMPOSE</text>
              <text x="160" y="45" text-anchor="middle" class="visual-label">Firebase Sync</text>
              <rect x="124" y="55" width="72" height="14" rx="4" fill="var(--accent-subtle)" />
              <text x="160" y="65" text-anchor="middle" class="visual-badge">MVVM State</text>
            </g>
          </svg>
          <div class="sandbox-bar">
            <span class="sandbox-readout">Collaborative Android study groups &amp; flashcards</span>
            <span class="visual-badge">Kotlin + Compose</span>
          </div>
        `;
      case "lobangcube":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <text x="20" y="15" class="visual-label">CASHFLOW &amp; SAVINGS ALLOCATION</text>
            <text x="300" y="15" text-anchor="end" class="visual-badge">+24% Savings Rate</text>
            <rect x="20" y="23" width="136" height="12" rx="4" fill="var(--accent)" />
            <rect x="160" y="23" width="84" height="12" rx="4" fill="var(--signal-teal)" />
            <rect x="248" y="23" width="52" height="12" rx="4" fill="var(--signal-emerald)" />
            <path d="M 24 80 Q 95 72, 160 58 T 296 42 L 296 84 L 24 84 Z" fill="var(--accent-subtle)" />
            <path d="M 24 80 Q 95 72, 160 58 T 296 42" fill="none" stroke="var(--accent)" stroke-width="2.2" />
            <circle class="trace-node node-accent" cx="160" cy="58" r="4" />
            <circle class="trace-node node-accent" cx="296" cy="42" r="4" />
            <text x="54" y="50" class="deck-svg-label">Essentials 48%</text>
            <text x="162" y="48" class="deck-svg-label">Investments 30%</text>
          </svg>
          <div class="sandbox-bar">
            <span class="sandbox-readout">Interactive budget variance &amp; savings projections</span>
            <span class="visual-badge">Streamlit + Python</span>
          </div>
        `;
      default:
        return renderAutoBlueprintVisual(p);
    }
  }

  function getCategoryLabel(category, explicitLabel) {
    if (explicitLabel) return explicitLabel;
    if (category === "agentic") return "Agentic & DevTools";
    if (category === "ml") return "ML & Research";
    return "Full-Stack & Cloud";
  }

  function renderProjects(animateFilter) {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const filtered =
      activeFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeFilter);

    grid.innerHTML = filtered
      .map(
        (p, idx) => {
          const safeSlug = sanitizeDomSlug(p.id);
          return `
      <article
        class="project-card${animateFilter ? " is-filter-entering" : ""}"
        id="project-${safeSlug}"
        style="--card-delay: ${Math.min(idx * 30, 240)}ms"
      >
        <div class="project-body">
          <div class="project-meta-line">
            <span class="project-category">${escapeHtml(getCategoryLabel(p.category, p.categoryLabel))}</span>
            <span class="project-year">${escapeHtml(p.year || "2026")}</span>
          </div>
          <h3 class="project-title">
            <a href="${escapeHtml(sanitizeHttpUrl(p.repoUrl))}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.title)}</a>
          </h3>
          <p class="project-summary">${escapeHtml(p.summary)}</p>

          <div class="promo-links">
            <button
              type="button"
              class="closer-look-trigger-btn"
              data-closer-look-id="${safeSlug}"
              aria-label="Take a closer look at ${escapeHtml(p.title)}"
            >
              <span>Closer look</span>
              <span class="apple-card-plus" aria-hidden="true">+</span>
            </button>
            <button
              type="button"
              class="apple-text-link arch-toggle-btn"
              data-drawer-target="drawer-${safeSlug}"
              aria-expanded="false"
            >
              <span>Technical architecture</span>
              <span class="arch-toggle-icon" aria-hidden="true">+</span>
            </button>
            <a
              class="apple-text-link"
              href="${escapeHtml(sanitizeHttpUrl(p.repoUrl))}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${escapeHtml(p.repoLabel || "Repository")} &#8599;</span>
            </a>
            ${
              p.secondaryRepoUrl
                ? `<a
                    class="apple-text-link"
                    href="${escapeHtml(sanitizeHttpUrl(p.secondaryRepoUrl))}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>${escapeHtml(p.secondaryRepoLabel || "Agent Repo")} &#8599;</span>
                  </a>`
                : ""
            }
          </div>

          <div class="arch-drawer" id="drawer-${safeSlug}">
            <div class="arch-collapse">
              <div class="arch-collapse-inner">
                <p class="arch-text">${escapeHtml(p.architecture || p.summary)}</p>
              </div>
            </div>
          </div>

          <div class="stack-tags">
            ${(p.stack || []).map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>

        <div class="project-visual">
          ${getProjectVisual(p)}
        </div>
      </article>
    `;
        }
      )
      .join("");

    attachCardInteractions();
    attachSandboxControls();
  }

  function attachCardInteractions() {
    const toggleButtons = document.querySelectorAll(".arch-toggle-btn");
    toggleButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-drawer-target");
        const drawer = targetId ? document.getElementById(targetId) : null;
        if (!drawer) return;
        const isOpen = drawer.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });

    const closerButtons = document.querySelectorAll(".closer-look-trigger-btn");
    closerButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-closer-look-id");
        if (pid) openCloserLookModal(pid, btn.closest(".project-card") || btn);
      });
    });
  }

  function initAboutConsole() {
    const aboutStage = document.getElementById("about");
    if (!aboutStage) return;

    const chapters = {
      google: {
        /* [JUMPGATE HIDDEN: UNCOMMENT ORIGINAL FIELDS TO RE-ENABLE JUMPGATE IN GOOGLE CHAPTER]
        paneLabel: "JUMPGATE DUAL-VPC LANDING ZONE & 14-STEP AGENT VENDING MACHINE",
        paneBadge: "< 3 min, 32/32 IM8, $1.96M ARR",
        story: "At Google in Singapore, I co-architected Jumpgate, an IM8-compliant Dual-VPC AI agent landing zone and 14-step Vending Machine Agent that compresses 4 to 6 weeks of setup into under 3 minutes (passing 14/14 Ingress and 18/18 Egress security checks), driving $1.96M in realised public sector ARR (+$1.46M pipeline) and training over 4,000 engineers and students across NTU, GovTech, DBS, and A*STAR.",
        bar1Label: "Jumpgate Dual-VPC & IM8 Security Posture",
        bar1Val: "< 3 min, 32 / 32 Checks",
        bar2Label: "Public Sector ARR & Buildathon Reach",
        bar2Val: "$1.96M ARR, 4,000+ Trained",
        */
        bezelTitle: "INTERACTIVE ENGINEERING PROFILE, GOOGLE CLOUD SINGAPORE",
        bezelStatus: "APR 2026 TO PRESENT",
        paneLabel: "CLOUD RUN, GEMINI PLATFORM & AGENT TOOLING",
        paneBadge: "Google Singapore",
        readout: "Tab 01 / 04",
        nextTabLabel: "Next tab: Grab \u2192",
        story:
          "Customer Engineer at Google Singapore architecting secure Cloud Run and Gemini platform systems, creator of Antigravity Agent Tracer (1st Place, Google AI Agent Lab Hackathon), and technical lead showcasing FoldRun (Gemini and ADK orchestration of AlphaFold 2/3, OpenFold 3, and Boltz-2 with an interactive 3Dmol.js protein viewer) while training 4,000+ engineers across GovTech, DBS, NTU, and A*STAR.",
        tags: [
          "Antigravity Tracer (1st Place)",
          "FoldRun (3D AlphaFold + Gemini)",
          "4,000+ Engineers Trained",
        ],
      },
      grab: {
        bezelTitle: "INTERACTIVE ENGINEERING PROFILE, GRAB SINGAPORE",
        bezelStatus: "JAN 2026 TO MAR 2026",
        paneLabel: "GOLANG MICROSERVICES & RISK ENGINE",
        paneBadge: "Grab Singapore",
        readout: "Tab 02 / 04",
        nextTabLabel: "Next tab: A*STAR \u2192",
        story:
          "Software Engineer Intern at Grab building high-throughput Golang microservices for real-time fraud detection across petabyte-scale risk pipelines with dynamic runtime controls.",
        tags: [
          "Golang Microservices",
          "Dynamic Feature Flags & Rate Limits",
          "Petabyte-Scale Risk Pipeline",
        ],
      },
      astar: {
        bezelTitle: "INTERACTIVE ENGINEERING PROFILE, A*STAR SINGAPORE",
        bezelStatus: "SEP 2024 TO MAY 2025",
        paneLabel: "BATTERY HEALTH AI & EXPLAINABILITY",
        paneBadge: "A*STAR Singapore",
        readout: "Tab 03 / 04",
        nextTabLabel: "Next tab: Education \u2192",
        story:
          "AI Research Intern at A*STAR building deep learning models that predict battery health with a verified 95.2% confidence range and explain which sensor signals matter most, published as first author in IEEE Xplore.",
        tags: [
          "1st Author IEEE Xplore (APSIPA 2025)",
          "95.2% Confidence Range",
          "Voltage & Heat Drivers",
        ],
      },
      beyond: {
        bezelTitle: "INTERACTIVE ENGINEERING PROFILE, EDUCATION",
        bezelStatus: "GLASGOW, SIT & SINGAPORE",
        paneLabel: "HONOURS CS, HACKATHONS & COURT SPORTS",
        paneBadge: "Glasgow & SIT (2:1)",
        readout: "Tab 04 / 04",
        nextTabLabel: "Next tab: Google Cloud \u2192",
        story:
          "BSc (Hons) Computer Science (Second Upper Class) graduate from the University of Glasgow and SIT, 4x hackathon award winner, and avid basketball and pickleball player.",
        tags: [
          "BSc (Hons) Computer Science (2:1)",
          "4x Hackathon Awards",
          "Basketball, Pickleball & Thrifting",
        ],
      },
    };

    const tabBtns = aboutStage.querySelectorAll("[data-about-tab]");
    const cardBtns = aboutStage.querySelectorAll("[data-about-card]");
    const scenes = aboutStage.querySelectorAll("[data-about-scene]");
    const nextTabBtn = document.getElementById("about-next-tab-btn");
    const nextTabLabelEl = document.getElementById("about-next-tab-label");

    const bezelTitleEl = document.getElementById("about-bezel-title");
    const bezelStatusEl = document.getElementById("about-bezel-status");
    const paneLabelEl = document.getElementById("about-pane-label");
    const paneBadgeEl = document.getElementById("about-pane-badge");
    const readoutEl = document.getElementById("about-active-pill-readout");
    const storyEl = document.getElementById("about-live-story");

    const tag1El = document.getElementById("about-tag-1");
    const tag2El = document.getElementById("about-tag-2");
    const tag3El = document.getElementById("about-tag-3");

    const order = ["google", "grab", "astar", "beyond"];
    let currentIdx = 0;
    let autoTimer = null;

    function selectChapter(key) {
      const data = chapters[key];
      if (!data) return;
      currentIdx = Math.max(0, order.indexOf(key));

      tabBtns.forEach((btn) => {
        const active = btn.getAttribute("data-about-tab") === key;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      cardBtns.forEach((card) => {
        const active = card.getAttribute("data-about-card") === key;
        card.classList.toggle("active", active);
      });

      scenes.forEach((scene) => {
        const active = scene.getAttribute("data-about-scene") === key;
        scene.classList.toggle("is-active", active);
      });

      if (bezelTitleEl) bezelTitleEl.textContent = data.bezelTitle;
      if (bezelStatusEl) bezelStatusEl.textContent = data.bezelStatus;
      if (paneLabelEl) paneLabelEl.textContent = data.paneLabel;
      if (paneBadgeEl) paneBadgeEl.textContent = data.paneBadge;
      if (readoutEl) readoutEl.textContent = data.readout;
      if (storyEl) storyEl.textContent = data.story;
      if (nextTabLabelEl && data.nextTabLabel) nextTabLabelEl.textContent = data.nextTabLabel;

      if (Array.isArray(data.tags)) {
        if (tag1El && data.tags[0]) tag1El.textContent = data.tags[0];
        if (tag2El && data.tags[1]) tag2El.textContent = data.tags[1];
        if (tag3El && data.tags[2]) tag3El.textContent = data.tags[2];
      }
    }

    function stopAutoCycle() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAutoCycle();
        const key = btn.getAttribute("data-about-tab");
        if (key) selectChapter(key);
      });
    });

    if (nextTabBtn) {
      nextTabBtn.addEventListener("click", () => {
        stopAutoCycle();
        currentIdx = (currentIdx + 1) % order.length;
        selectChapter(order[currentIdx]);
      });
    }

    cardBtns.forEach((card) => {
      card.addEventListener("click", () => {
        stopAutoCycle();
        const key = card.getAttribute("data-about-card");
        if (key) selectChapter(key);
      });
    });
  }

  function initFlagshipSandboxes() {
    /* 0. Stage 1 Hero Browser Window (#hero-hardware-deck) */
    const heroDeck = document.getElementById("hero-hardware-deck");
    if (heroDeck) {
      const heroTabs = {
        tracer: {
          paneLabel: "ANTIGRAVITY AGENT TRACER & WORKSPACE",
          paneBadge: "Live Step Visualiser",
          nextLabel: "Next tab: Battery & Medical AI \u2192",
          story:
            "Real-time visualiser that maps every prompt, planning step, tool call, and 200k memory window so engineers can see how AI agents think.",
          tags: ["Live Step Timeline", "200k Memory Meter", "Zero Cloud Setup"],
        },
        research: {
          paneLabel: "BATTERY HEALTH AI & EXPLAINABILITY (IEEE XPLORE)",
          paneBadge: "95.2% Confidence Band",
          nextLabel: "Next tab: Meeting Dossier \u2192",
          story:
            "First-author IEEE research predicting battery health alongside a verified 95.2% confidence range and clear sensor explanations.",
          tags: ["95.2% Confidence Band", "Voltage & Heat Drivers", "A*STAR Singapore"],
        },
        dossier: {
          paneLabel: "SMART MEETING PREP & DOSSIER AGENT",
          paneBadge: "36 / 36 Fact Checks",
          nextLabel: "Next tab: Agent Tracer \u2192",
          story:
            "Scheduled AI workflow that prepares one-page executive meeting briefings from Calendar, Gmail, and Docs with zero made-up links.",
          tags: ["36 Automated Checks", "Calendar, Gmail & Docs", "Zero Fake Links"],
        },
      };

      const hTabBtns = heroDeck.querySelectorAll("[data-hero-tab]");
      const hScenes = heroDeck.querySelectorAll("[data-hero-scene]");
      const hPaneLabel = document.getElementById("hero-pane-label");
      const hPaneBadge = document.getElementById("hero-pane-badge");
      const hStory = document.getElementById("hero-live-story");
      const hTag1 = document.getElementById("hero-tag-1");
      const hTag2 = document.getElementById("hero-tag-2");
      const hTag3 = document.getElementById("hero-tag-3");
      const hNextBtn = document.getElementById("hero-next-tab-btn");
      const hNextLabel = document.getElementById("hero-next-tab-label");
      const hOrder = ["tracer", "research", "dossier"];
      let hIdx = 0;
      let hTimer = null;

      function selectHeroTab(key) {
        const cfg = heroTabs[key];
        if (!cfg) return;
        hIdx = Math.max(0, hOrder.indexOf(key));
        hTabBtns.forEach((b) => {
          const active = b.getAttribute("data-hero-tab") === key;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        hScenes.forEach((s) => {
          s.classList.toggle("is-active", s.getAttribute("data-hero-scene") === key);
        });
        if (hPaneLabel) hPaneLabel.textContent = cfg.paneLabel;
        if (hPaneBadge) hPaneBadge.textContent = cfg.paneBadge;
        if (hStory) hStory.textContent = cfg.story;
        if (hNextLabel) hNextLabel.textContent = cfg.nextLabel;
        if (hTag1 && cfg.tags[0]) hTag1.textContent = cfg.tags[0];
        if (hTag2 && cfg.tags[1]) hTag2.textContent = cfg.tags[1];
        if (hTag3 && cfg.tags[2]) hTag3.textContent = cfg.tags[2];
      }

      hTabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          if (hTimer) clearInterval(hTimer);
          selectHeroTab(btn.getAttribute("data-hero-tab"));
        });
      });

      if (hNextBtn) {
        hNextBtn.addEventListener("click", () => {
          if (hTimer) clearInterval(hTimer);
          hIdx = (hIdx + 1) % hOrder.length;
          selectHeroTab(hOrder[hIdx]);
        });
      }
    }

    const fJumpgate = document.getElementById("flagship-jumpgate-sandbox");
    if (fJumpgate) {
      const fJgStages = {
        vpc: {
          readout: "Dual-VPC: 14/14 Ingress & 18/18 Egress IM8 PASS",
          badge: "14/14 IN, 18/18 OUT",
          b1Val: "4 to 6 Weeks -> < 3 Min",
          b1Width: "100%",
          b2Val: "14/14 Ingress, 18/18 Egress",
          b2Width: "100%",
          b3Val: "$1.96M Realised + $1.46M Pipe",
          b3Width: "96%",
        },
        adlc: {
          readout: "14-Step ADLC: 4-6 wks -> < 3 min (>=0.85 Judge)",
          badge: "14-STEP VENDING MACHINE",
          b1Val: "3 Parallel Terraform Workstreams",
          b1Width: "100%",
          b2Val: "LLM-as-a-Judge >= 0.85 Gate",
          b2Width: "98%",
          b3Val: "70% Build Effort Reduction",
          b3Width: "94%",
        },
        egress: {
          readout: "Egress VPC: SWP L7 + PSC Gemini platform (0 Bypasses)",
          badge: "SWP L7, PSC & DLP",
          b1Val: "Private Service Connect (Gemini)",
          b1Width: "100%",
          b2Val: "Model Armor + DLP Redaction",
          b2Width: "100%",
          b3Val: "Zero Direct Internet Egress",
          b3Width: "100%",
        },
        arr: {
          readout: "Public Sector: $1.96M Realised + $1.46M Pipeline ARR",
          badge: "$1.96M ARR, 4,000+ TRAINED",
          b1Val: "$1.96M Realised Public Sector ARR",
          b1Width: "100%",
          b2Val: "+$1.46M Qualified Pipeline",
          b2Width: "95%",
          b3Val: "4,000+ Engineers & Students",
          b3Width: "98%",
        },
      };

      const jgReadout = document.getElementById("flagship-jg-readout");
      const jgBadge = document.getElementById("flagship-jg-badge");
      const jgB1Val = document.getElementById("flagship-jg-bar1-val");
      const jgB1Fill = document.getElementById("flagship-jg-bar1-fill");
      const jgB2Val = document.getElementById("flagship-jg-bar2-val");
      const jgB2Fill = document.getElementById("flagship-jg-bar2-fill");
      const jgB3Val = document.getElementById("flagship-jg-bar3-val");
      const jgB3Fill = document.getElementById("flagship-jg-bar3-fill");
      const jgBtns = fJumpgate.querySelectorAll("[data-fjg-btn]");
      const jgNodes = fJumpgate.querySelectorAll("[data-fjg]");
      const jgOrder = ["vpc", "adlc", "egress", "arr"];
      let jgIdx = 0;
      let jgTimer = null;

      function selectFlagshipJg(key) {
        const cfg = fJgStages[key];
        if (!cfg) return;
        jgIdx = Math.max(0, jgOrder.indexOf(key));
        jgBtns.forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-fjg-btn") === key)
        );
        jgNodes.forEach((n) =>
          n.classList.toggle("is-selected", n.getAttribute("data-fjg") === key)
        );
        if (jgReadout) jgReadout.textContent = cfg.readout;
        if (jgBadge) jgBadge.textContent = cfg.badge;
        if (jgB1Val) jgB1Val.textContent = cfg.b1Val;
        if (jgB1Fill) jgB1Fill.style.width = cfg.b1Width;
        if (jgB2Val) jgB2Val.textContent = cfg.b2Val;
        if (jgB2Fill) jgB2Fill.style.width = cfg.b2Width;
        if (jgB3Val) jgB3Val.textContent = cfg.b3Val;
        if (jgB3Fill) jgB3Fill.style.width = cfg.b3Width;
      }

      jgBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          if (jgTimer) clearInterval(jgTimer);
          selectFlagshipJg(btn.getAttribute("data-fjg-btn"));
        });
      });
      jgNodes.forEach((node) => {
        node.addEventListener("click", () => {
          if (jgTimer) clearInterval(jgTimer);
          selectFlagshipJg(node.getAttribute("data-fjg"));
        });
      });

      jgTimer = setInterval(() => {
        if (document.hidden) return;
        jgIdx = (jgIdx + 1) % jgOrder.length;
        selectFlagshipJg(jgOrder[jgIdx]);
      }, 3600);
    }

    const tracerData = {
      user: "Step 01: User Prompt (12ms)",
      planner: "Step 02: AI Planner (640ms)",
      mcp: "Step 03: Tool Search (310ms)",
      subagent: "Step 04: Subagent Check (1.2s)",
    };

    const fTracer = document.getElementById("flagship-tracer-sandbox");
    if (fTracer) {
      const fReadout = document.getElementById("flagship-tracer-readout");
      const tPaneLabel = document.getElementById("tracer-pane-label");
      const tStory = document.getElementById("tracer-live-story");
      const tNextBtn = document.getElementById("tracer-next-tab-btn");
      const tNextLabel = document.getElementById("tracer-next-tab-label");
      const tTabs = fTracer.querySelectorAll("[data-tracer-tab]");
      const tScenes = fTracer.querySelectorAll("[data-tracer-scene]");
      const fStepBtns = fTracer.querySelectorAll("[data-fstep-btn]");
      const fSvgNodes = fTracer.querySelectorAll("[data-fstep]");
      const stepOrder = ["user", "planner", "mcp", "subagent"];
      let stepIdx = 0;
      let isTracerBubbleClosed = false;

      const tracerTabMeta = {
        timeline: {
          label: "LIVE AGENT STEP VISUALISER (CLICK ANY STEP)",
          readout: "Step 02: AI Planner (640ms)",
          story:
            "Turns raw background logs into an interactive visual timeline so engineers can inspect every prompt, reasoning step, and tool call at a glance.",
          nextLabel: "Next tab: 200k Memory Meter \u2192",
        },
        memory: {
          label: "FOUR-PANE WORKSPACE & 200K MEMORY METER",
          readout: "142k / 200k Tokens Used",
          story:
            "Tracks live memory usage across chat, subagents, step visualiser, and scheduled jobs, compacting older history automatically before hitting 200k tokens.",
          nextLabel: "Next tab: Interactive Sandbox \u2192",
        },
        sandbox: {
          label: "INTERACTIVE AGENT TRACER WORKSPACE",
          readout: "Client-Side Sandbox",
          story:
            "Explore three live multi-agent execution runs right inside the browser, complete with subagent drill-down, colour-coded unified code diffs, and real-time topology views.",
          nextLabel: "Next tab: Execution Timeline \u2192",
        },
      };

      const stepBubbleMeta = {
        user: {
          arrowX: "14%",
          kicker: "STEP 1 OF 4: HUMAN GOAL",
          title: "A person sets the goal",
          desc: "Everything begins here. Instead of writing technical instructions, a person simply asks the AI to check a payment file so customers are never double-charged.",
          nextLabel: "Next bubble: AI Planner \u2192",
          nextStep: "planner",
        },
        planner: {
          arrowX: "50%",
          kicker: "STEP 2 OF 4: AI BRAIN",
          title: "The AI pauses to write a clear plan first",
          desc: "Like a thoughtful project lead, the main AI breaks the request into smaller steps before editing anything so nothing gets missed.",
          nextLabel: "Next bubble: Tool Call \u2192",
          nextStep: "mcp",
        },
        mcp: {
          arrowX: "84%",
          kicker: "STEP 3 OF 4: READING REAL FILES",
          title: "The AI reads real files instead of guessing",
          desc: "Rather than relying on memory alone, the AI opens real documents and code files so every decision is grounded in facts.",
          nextLabel: "Next bubble: Helper AI \u2192",
          nextStep: "subagent",
        },
        subagent: {
          arrowX: "84%",
          kicker: "STEP 4 OF 4: HELPER AIs",
          title: "Specialist helper AIs check safety in parallel",
          desc: "The lead AI hands off separate safety checks to focused helper AIs at the same time, cutting a slow manual review down to seconds.",
          nextLabel: "Close Bubble",
          nextStep: "__close__",
        },
      };

      const hostScenarioMeta = {
        "a1000000-0000-4000-8000-000000000001": {
          doing:
            "A lead AI reads a payment file, assigns two specialist helper AIs to double-check security at the same time, fixes four risky lines, and runs an automatic test to be sure.",
          actions: [
            { label: "Bubble 1: Human Goal", act: "tour_0" },
            { label: "Bubble 2: Helper AIs", act: "tour_1" },
            { label: "Bubble 3: Inside Helper AI", act: "tour_2" },
            { label: "Bubble 4: Red & Green Fix", act: "tour_3" },
          ],
        },
        "a2000000-0000-4000-8000-000000000002": {
          doing:
            "An infrastructure AI opens four cloud rulebooks side by side and checks every digital doorway so private data stays locked away from the public internet.",
          actions: [
            { label: "Bubble 1: Cloud Request", act: "tour_0" },
            { label: "Bubble 2: Reading 4 Files at Once", act: "tour_1" },
            { label: "Bubble 3: Safety Pass Result", act: "tour_2" },
          ],
        },
        "a3000000-0000-4000-8000-000000000003": {
          doing:
            "When a long chat nearly fills the AI's short-term memory, the system summarises 148 earlier steps onto one clean page of notes so work continues smoothly.",
          actions: [
            { label: "Bubble 1: Memory Summary", act: "tour_0" },
            { label: "Bubble 2: Clean File Update", act: "tour_1" },
            { label: "Bubble 3: Final Result", act: "tour_2" },
          ],
        },
      };

      const tTabOrder = ["timeline", "memory", "sandbox"];
      let tTabIdx = 0;

      const tDiagramHeader = document.getElementById("tracer-diagram-header");
      const tSandboxConsole = document.getElementById("tracer-sandbox-console");
      const switchSandboxBtn = document.getElementById("tracer-switch-to-sandbox-btn");
      const hostDoingEl = document.getElementById("tracer-host-doing-text");
      const hostTourEl = document.getElementById("tracer-host-tour-actions");
      const ovBubbleEl = document.getElementById("tracer-overview-bubble");
      const ovBubbleKicker = document.getElementById("tracer-bubble-kicker");
      const ovBubbleTitle = document.getElementById("tracer-bubble-title");
      const ovBubbleDesc = document.getElementById("tracer-bubble-desc");
      const ovBubbleNextBtn = document.getElementById("tracer-bubble-next-btn");
      const ovBubbleNextLabel = document.getElementById("tracer-bubble-next-label");

      const sameTargetOrigin =
        window.location.origin && window.location.origin !== "null"
          ? window.location.origin
          : "*";
      let pendingTracerAction = null;
      const embTracerFrameInit = document.getElementById("tracer-embedded-iframe");
      if (embTracerFrameInit) {
        embTracerFrameInit.addEventListener("load", () => {
          embTracerFrameInit.dataset.loaded = "1";
          if (pendingTracerAction && embTracerFrameInit.contentWindow) {
            const { action, arg } = pendingTracerAction;
            pendingTracerAction = null;
            setTimeout(() => {
              if (embTracerFrameInit.contentWindow) {
                embTracerFrameInit.contentWindow.postMessage(
                  { source: "portfolio-tracer-host", action, arg },
                  sameTargetOrigin
                );
              }
            }, 450);
          }
        });
      }

      function postToTracerSandbox(action, arg) {
        const embFrame = document.getElementById("tracer-embedded-iframe");
        if (!embFrame) return;
        if (embFrame.dataset.loaded === "1" && embFrame.contentWindow) {
          embFrame.contentWindow.postMessage(
            { source: "portfolio-tracer-host", action, arg },
            sameTargetOrigin
          );
        } else {
          pendingTracerAction = { action, arg };
        }
      }

      function bindHostTourButtons() {
        if (!hostTourEl) return;
        hostTourEl.querySelectorAll("[data-host-act]").forEach((btn) => {
          btn.addEventListener("click", () => {
            postToTracerSandbox(btn.getAttribute("data-host-act"));
          });
        });
      }
      bindHostTourButtons();

      fTracer.querySelectorAll("[data-host-sc]").forEach((scBtn) => {
        scBtn.addEventListener("click", () => {
          const scId = scBtn.getAttribute("data-host-sc");
          fTracer.querySelectorAll("[data-host-sc]").forEach((b) => {
            b.classList.toggle("active", b === scBtn);
          });
          const meta = Object.prototype.hasOwnProperty.call(hostScenarioMeta, scId)
            ? hostScenarioMeta[scId]
            : null;
          if (meta) {
            if (hostDoingEl) hostDoingEl.textContent = meta.doing;
            if (hostTourEl) {
              hostTourEl.innerHTML = meta.actions
                .map(
                  (a) =>
                    `<button type="button" class="tracer-tour-pill" data-host-act="${escapeHtml(a.act)}">${escapeHtml(a.label)}</button>`
                )
                .join("");
              bindHostTourButtons();
            }
          }
          postToTracerSandbox("scenario", scId);
        });
      });

      function selectTracerTab(tabKey) {
        const cfg = tracerTabMeta[tabKey];
        if (!cfg) return;
        tTabIdx = Math.max(0, tTabOrder.indexOf(tabKey));
        tTabs.forEach((b) => {
          const active = b.getAttribute("data-tracer-tab") === tabKey;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        tScenes.forEach((s) => {
          s.classList.toggle("is-active", s.getAttribute("data-tracer-scene") === tabKey);
        });
        const isSandbox = tabKey === "sandbox";
        if (tDiagramHeader) tDiagramHeader.style.display = isSandbox ? "none" : "flex";
        if (tSandboxConsole) tSandboxConsole.style.display = isSandbox ? "flex" : "none";
        if (isSandbox) {
          const embFrame = document.getElementById("tracer-embedded-iframe");
          if (embFrame && !embFrame.getAttribute("src") && embFrame.dataset.src) {
            embFrame.setAttribute("src", embFrame.dataset.src);
          }
        } else if (tabKey === "timeline") {
          requestAnimationFrame(() => selectFlagshipStep(stepOrder[stepIdx] || "user"));
        }
        if (tPaneLabel) tPaneLabel.textContent = cfg.label;
        if (fReadout) fReadout.textContent = cfg.readout;
        if (tStory) tStory.textContent = cfg.story;
        if (tNextLabel) tNextLabel.textContent = cfg.nextLabel;
      }

      if (switchSandboxBtn) {
        switchSandboxBtn.addEventListener("click", () => selectTracerTab("sandbox"));
      }

      tTabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          selectTracerTab(btn.getAttribute("data-tracer-tab"));
        });
      });

      if (tNextBtn) {
        tNextBtn.addEventListener("click", () => {
          tTabIdx = (tTabIdx + 1) % tTabOrder.length;
          selectTracerTab(tTabOrder[tTabIdx]);
        });
      }

      function selectFlagshipStep(stepKey) {
        if (!stepKey || !tracerData[stepKey]) return;
        stepIdx = Math.max(0, stepOrder.indexOf(stepKey));
        if (fReadout && tTabOrder[tTabIdx] === "timeline") {
          fReadout.textContent = tracerData[stepKey];
        }
        fStepBtns.forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-fstep-btn") === stepKey)
        );
        let activeSvgEl = null;
        fSvgNodes.forEach((n) => {
          const isMatch = n.getAttribute("data-fstep") === stepKey;
          n.classList.toggle("is-selected", isMatch);
          if (isMatch) activeSvgEl = n;
        });
        const bMeta = stepBubbleMeta[stepKey];
        if (bMeta && ovBubbleEl) {
          ovBubbleEl.style.display = isTracerBubbleClosed ? "none" : "";
          let arrowVal = bMeta.arrowX;
          if (activeSvgEl && typeof activeSvgEl.getBoundingClientRect === "function") {
            const nRect = activeSvgEl.getBoundingClientRect();
            const bRect = ovBubbleEl.getBoundingClientRect();
            if (nRect.width > 0 && bRect.width > 0) {
              const px = Math.max(24, Math.min(bRect.width - 24, nRect.left + nRect.width / 2 - bRect.left));
              arrowVal = Math.round(px) + "px";
            }
          }
          ovBubbleEl.style.setProperty("--step-arrow-x", arrowVal);
          if (ovBubbleKicker) ovBubbleKicker.textContent = bMeta.kicker;
          if (ovBubbleTitle) ovBubbleTitle.textContent = bMeta.title;
          if (ovBubbleDesc) ovBubbleDesc.textContent = bMeta.desc;
          if (ovBubbleNextLabel) ovBubbleNextLabel.textContent = bMeta.nextLabel;
        }
      }

      const ovBubbleCloseBtn = document.getElementById("tracer-bubble-close-btn");
      if (ovBubbleCloseBtn) {
        ovBubbleCloseBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          isTracerBubbleClosed = true;
          if (ovBubbleEl) ovBubbleEl.style.display = "none";
        });
      }

      if (ovBubbleNextBtn) {
        ovBubbleNextBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const curKey = stepOrder[stepIdx] || "user";
          const bMeta = stepBubbleMeta[curKey];
          if (bMeta && bMeta.nextStep === "__close__") {
            isTracerBubbleClosed = true;
            if (ovBubbleEl) ovBubbleEl.style.display = "none";
          } else if (bMeta && bMeta.nextStep === "__sandbox__") {
            selectTracerTab("sandbox");
          } else if (bMeta && bMeta.nextStep) {
            isTracerBubbleClosed = false;
            selectFlagshipStep(bMeta.nextStep);
          }
        });
      }

      fStepBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          isTracerBubbleClosed = false;
          selectFlagshipStep(btn.getAttribute("data-fstep-btn"));
        });
      });
      fSvgNodes.forEach((node) => {
        node.addEventListener("click", () => {
          isTracerBubbleClosed = false;
          selectFlagshipStep(node.getAttribute("data-fstep"));
        });
      });
      selectFlagshipStep("user");
    }

    const fPrep = document.getElementById("flagship-prep-sandbox");
    if (fPrep) {
      const pReadout = document.getElementById("flagship-prep-readout");
      const pPaneLabel = document.getElementById("prep-pane-label");
      const pStory = document.getElementById("prep-live-story");
      const pNextBtn = document.getElementById("prep-next-tab-btn");
      const pNextLabel = document.getElementById("prep-next-tab-label");
      const pTabs = fPrep.querySelectorAll("[data-prep-tab]");
      const pScenes = fPrep.querySelectorAll("[data-prep-scene]");
      const pNodes = fPrep.querySelectorAll("[data-fprep]");
      const pDiagramHeader = document.getElementById("prep-diagram-header");
      const pSandboxConsole = document.getElementById("prep-sandbox-console");
      const switchPrepSandboxBtn = document.getElementById("prep-switch-to-sandbox-btn");
      const pOvBubbleEl = document.getElementById("prep-overview-bubble");
      const pOvBubbleKicker = document.getElementById("prep-bubble-kicker");
      const pOvBubbleTitle = document.getElementById("prep-bubble-title");
      const pOvBubbleDesc = document.getElementById("prep-bubble-desc");
      const pOvBubbleNextBtn = document.getElementById("prep-bubble-next-btn");
      const pOvBubbleNextLabel = document.getElementById("prep-bubble-next-label");

      const pTabMeta = {
        pipeline: {
          label: "TWO-STAGE SCHEDULED PIPELINE (CLICK ANY STEP)",
          readout: "36 / 36 Quality Checks Passed",
          story:
            "Every citation, participant role, and document link is checked across 36 automated rules before delivery so busy teams never see invented facts.",
          nextLabel: "Next tab: Week Calendar \u2192",
        },
        linter: {
          label: "MULTI-SOURCE WORKSPACE FACT VERIFIER",
          readout: "0 Invented URLs or Roles",
          story:
            "Cross-checks Calendar, People Directory, Gmail threads, Chat rooms, and Google Drive files so every line in your briefing links back to a real document.",
          nextLabel: "Next tab: Pipeline Overview \u2192",
        },
        sandbox: {
          label: "INTERACTIVE DOSSIER SANDBOX",
          readout: "Client-Side Sandbox",
          story:
            "Explore three real calendar schedules right inside the browser, inspect generated one-page briefings, and test the live fake-link blocker.",
          nextLabel: "Next tab: 36-Check Fact Linter \u2192",
        },
      };

      const prepBubbleMeta = {
        nbd: {
          arrowX: "16%",
          kicker: "STEP 1 OF 3: 5 PM EVENING RUN",
          title: "Spots real external & cross-team calls automatically",
          desc: "Every weekday at 5 PM, the assistant looks ahead at tomorrow's calendar, skips team stand-ups, focus blocks, and declined invites, and researches only the meetings that need preparation.",
          nextLabel: "Next bubble: Fact Check \u2192",
          nextStep: "linter",
        },
        linter: {
          arrowX: "50%",
          kicker: "STEP 2 OF 3: ZERO FAKE LINKS",
          title: "Every link and person is verified before emailing",
          desc: "Before sending anything to your inbox, 36 automatic checks verify every document link, participant role, and ticket ID so the AI never makes up fake facts.",
          nextLabel: "Next bubble: Pre-Call \u2192",
          nextStep: "t1h",
        },
        t1h: {
          arrowX: "84%",
          kicker: "STEP 3 OF 3: 1-HOUR PRE-CALL REMINDER",
          title: "One calm reminder an hour before your call starts",
          desc: "An hourly check catches same-day bookings and overnight email replies right before you join, without sending noisy duplicate alerts.",
          nextLabel: "Close Bubble",
          nextStep: "__close__",
        },
      };

      const pTabOrder = ["sandbox", "linter", "pipeline"];
      let pTabIdx = 0;
      const prepStepOrder = ["nbd", "linter", "t1h"];
      let prepIdx = 0;
      let isPrepBubbleClosed = false;
      const prepTargetOrigin =
        window.location.origin && window.location.origin !== "null"
          ? window.location.origin
          : "*";

      function postToPrepSandbox(action, arg) {
        const embFrame = document.getElementById("prep-embedded-iframe");
        if (embFrame && embFrame.contentWindow) {
          embFrame.contentWindow.postMessage(
            { source: "portfolio-prep-host", action, arg },
            prepTargetOrigin
          );
        }
      }

      fPrep.querySelectorAll("[data-prep-sc]").forEach((scBtn) => {
        scBtn.addEventListener("click", () => {
          const scId = scBtn.getAttribute("data-prep-sc");
          fPrep.querySelectorAll("[data-prep-sc]").forEach((b) => {
            b.classList.toggle("active", b === scBtn);
          });
          postToPrepSandbox("scenario", scId);
        });
      });

      function selectPrepTab(tabKey) {
        const cfg = pTabMeta[tabKey];
        if (!cfg) return;
        pTabIdx = Math.max(0, pTabOrder.indexOf(tabKey));
        pTabs.forEach((b) => {
          const active = b.getAttribute("data-prep-tab") === tabKey;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        pScenes.forEach((s) => {
          s.classList.toggle("is-active", s.getAttribute("data-prep-scene") === tabKey);
        });
        const isSandbox = tabKey === "sandbox";
        if (pDiagramHeader) pDiagramHeader.style.display = isSandbox ? "none" : "flex";
        if (pSandboxConsole) pSandboxConsole.style.display = "none";
        if (isSandbox) {
          const embFrame = document.getElementById("prep-embedded-iframe");
          if (embFrame && !embFrame.getAttribute("src") && embFrame.dataset.src) {
            embFrame.setAttribute("src", embFrame.dataset.src);
          }
        } else if (tabKey === "pipeline") {
          requestAnimationFrame(() => selectPrepStage(prepStepOrder[prepIdx] || "nbd"));
        }
        if (pPaneLabel) pPaneLabel.textContent = cfg.label;
        if (pReadout) pReadout.textContent = cfg.readout;
        if (pStory) pStory.textContent = cfg.story;
        if (pNextLabel) pNextLabel.textContent = cfg.nextLabel;
      }

      if (switchPrepSandboxBtn) {
        switchPrepSandboxBtn.addEventListener("click", () => selectPrepTab("sandbox"));
      }

      pTabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          selectPrepTab(btn.getAttribute("data-prep-tab"));
        });
      });

      if (pNextBtn) {
        pNextBtn.addEventListener("click", () => {
          pTabIdx = (pTabIdx + 1) % pTabOrder.length;
          selectPrepTab(pTabOrder[pTabIdx]);
        });
      }

      function selectPrepStage(key) {
        const bMeta = prepBubbleMeta[key];
        if (!bMeta) return;
        prepIdx = Math.max(0, prepStepOrder.indexOf(key));
        let activeSvgEl = null;
        pNodes.forEach((n) => {
          const isMatch = n.getAttribute("data-fprep") === key;
          n.classList.toggle("is-selected", isMatch);
          if (isMatch) activeSvgEl = n;
        });
        if (pOvBubbleEl) {
          pOvBubbleEl.style.display = isPrepBubbleClosed ? "none" : "";
          let arrowVal = bMeta.arrowX;
          if (activeSvgEl && typeof activeSvgEl.getBoundingClientRect === "function") {
            const nRect = activeSvgEl.getBoundingClientRect();
            const bRect = pOvBubbleEl.getBoundingClientRect();
            if (nRect.width > 0 && bRect.width > 0) {
              const px = Math.max(24, Math.min(bRect.width - 24, nRect.left + nRect.width / 2 - bRect.left));
              arrowVal = Math.round(px) + "px";
            }
          }
          pOvBubbleEl.style.setProperty("--step-arrow-x", arrowVal);
          if (pOvBubbleKicker) pOvBubbleKicker.textContent = bMeta.kicker;
          if (pOvBubbleTitle) pOvBubbleTitle.textContent = bMeta.title;
          if (pOvBubbleDesc) pOvBubbleDesc.textContent = bMeta.desc;
          if (pOvBubbleNextLabel) pOvBubbleNextLabel.textContent = bMeta.nextLabel;
        }
      }

      const pOvBubbleCloseBtn = document.getElementById("prep-bubble-close-btn");
      if (pOvBubbleCloseBtn) {
        pOvBubbleCloseBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          isPrepBubbleClosed = true;
          if (pOvBubbleEl) pOvBubbleEl.style.display = "none";
        });
      }

      if (pOvBubbleNextBtn) {
        pOvBubbleNextBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const curKey = prepStepOrder[prepIdx] || "nbd";
          const bMeta = prepBubbleMeta[curKey];
          if (bMeta && bMeta.nextStep === "__close__") {
            isPrepBubbleClosed = true;
            if (pOvBubbleEl) pOvBubbleEl.style.display = "none";
          } else if (bMeta && bMeta.nextStep) {
            isPrepBubbleClosed = false;
            selectPrepStage(bMeta.nextStep);
          }
        });
      }

      pNodes.forEach((node) => {
        node.addEventListener("click", () => {
          isPrepBubbleClosed = false;
          selectPrepStage(node.getAttribute("data-fprep"));
        });
      });
      selectPrepStage("nbd");
      selectPrepTab("sandbox");
    }

    const fUq = document.getElementById("flagship-uq-sandbox");
    if (fUq) {
      const uqTabMeta = {
        sandbox: {
          title: "INTERACTIVE BATTERY UQ & XAI DIGITAL TWIN (MCMASTER & OXFORD)",
          readout: "95.2% Verified Coverage",
          story:
            "Interactive digital twin plotting CNN State-of-Health forecasts alongside calibrated Adaptive Conformal Inference safety bands and 4-method XAI sensor attributions.",
          nextLabel: "Next tab: Conformal Calibration (ACI) \u2192",
        },
        aci: {
          title: "CONFORMAL CALIBRATION ARCHITECTURE (MC DROPOUT + SENSOR NOISE)",
          readout: "0.012 ECE (95.2% PICP)",
          story:
            "Fuses Monte Carlo Dropout epistemic variance with aleatoric sensor uncertainty via Adaptive Conformal Inference to preserve guaranteed 95.2% empirical coverage under cell drift.",
          nextLabel: "Next tab: Pipeline Overview \u2192",
        },
        overview: {
          title: "END-TO-END UQ & 4-METHOD XAI PIPELINE OVERVIEW",
          readout: "SHAP R\u00b2 = 0.94 Stability",
          story:
            "Rather than outputting a blind single guess, the model wraps every battery health forecast in a verified 95.2% confidence band and highlights voltage and heat impact.",
          nextLabel: "Next tab: Interactive UQ & XAI Lab \u2192",
        },
      };

      const uqBubbleMeta = {
        "90": {
          kicker: "STEP 1 OF 3: RAW TELEMETRY INGESTION",
          title: "Multi-sensor discharge curves capture subtle ageing shifts",
          desc: "Streams terminal voltage drop (dV/dt), internal resistance growth, and surface cell temperature across thousands of McMaster and Oxford cycling curves.",
          nextLabel: "Next bubble: Calibrated Confidence \u2192",
          nextStep: "95",
          arrowX: "22%",
          scale: 0.72,
        },
        "95": {
          kicker: "STEP 2 OF 3: CALIBRATED CONFIDENCE",
          title: "Every forecast carries a verified safety band",
          desc: "Combines Monte Carlo Dropout and sensor noise through Adaptive Conformal Inference to hold 95.2% empirical coverage on unseen Oxford battery cells.",
          nextLabel: "Next bubble: XAI Attribution \u2192",
          nextStep: "99",
          arrowX: "50%",
          scale: 1.0,
        },
        "99": {
          kicker: "STEP 3 OF 3: 4-METHOD XAI ATTRIBUTION",
          title: "Pinpoints whether voltage drop or heat drove capacity fade",
          desc: "Cross-validates SHAP, Integrated Gradients, LIME, and Counterfactuals (R\u00b2 = 0.94 fidelity) so battery engineers see exact physical root causes before cell retirement.",
          nextLabel: "Close Bubble",
          nextStep: "__close__",
          arrowX: "80%",
          scale: 1.32,
        },
      };

      const uTabs = fUq.querySelectorAll("[data-uq-tab]");
      const uScenes = fUq.querySelectorAll("[data-uq-scene]");
      const uDiagHeader = document.getElementById("uq-diagram-header");
      const switchUqSandboxBtn = document.getElementById("uq-switch-to-sandbox-btn");
      const fBand = document.getElementById("flagship-aci-band");
      const fTitle = document.getElementById("flagship-aci-title");
      const fReadout = document.getElementById("flagship-aci-readout");
      const uStory = document.getElementById("uq-live-story");
      const uNextBtn = document.getElementById("uq-next-tab-btn");
      const uNextLabel = document.getElementById("uq-next-tab-label");
      const fCiNodes = fUq.querySelectorAll("[data-fci-node]");
      const uOvBubbleEl = document.getElementById("uq-overview-bubble");
      const uOvBubbleKicker = document.getElementById("uq-bubble-kicker");
      const uOvBubbleTitle = document.getElementById("uq-bubble-title");
      const uOvBubbleDesc = document.getElementById("uq-bubble-desc");
      const uOvBubbleNextBtn = document.getElementById("uq-bubble-next-btn");
      const uOvBubbleNextLabel = document.getElementById("uq-bubble-next-label");

      const uTabOrder = ["sandbox", "aci", "overview"];
      let uTabIdx = 0;
      const ciOrder = ["90", "95", "99"];
      let ciIdx = 0;
      let isUqBubbleClosed = false;

      function selectUqTab(tabKey) {
        const cfg = uqTabMeta[tabKey];
        if (!cfg) return;
        uTabIdx = Math.max(0, uTabOrder.indexOf(tabKey));
        uTabs.forEach((t) => {
          const active = t.getAttribute("data-uq-tab") === tabKey;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        uScenes.forEach((sc) => {
          sc.classList.toggle("is-active", sc.getAttribute("data-uq-scene") === tabKey);
        });
        if (uDiagHeader) {
          uDiagHeader.style.display = tabKey === "sandbox" ? "none" : "";
        }
        if (tabKey === "overview") {
          requestAnimationFrame(() => selectUqLevel(ciOrder[ciIdx] || "90"));
        }
        if (fTitle) fTitle.textContent = cfg.title;
        if (fReadout) fReadout.textContent = cfg.readout;
        if (uStory) uStory.textContent = cfg.story;
        if (uNextLabel) uNextLabel.textContent = cfg.nextLabel;
      }

      if (switchUqSandboxBtn) {
        switchUqSandboxBtn.addEventListener("click", () => selectUqTab("sandbox"));
      }

      uTabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          selectUqTab(btn.getAttribute("data-uq-tab"));
        });
      });

      if (uNextBtn) {
        uNextBtn.addEventListener("click", () => {
          uTabIdx = (uTabIdx + 1) % uTabOrder.length;
          selectUqTab(uTabOrder[uTabIdx]);
        });
      }

      function selectUqLevel(key) {
        const bMeta = uqBubbleMeta[key];
        if (!bMeta) return;
        ciIdx = Math.max(0, ciOrder.indexOf(key));
        let activeSvgEl = null;
        fCiNodes.forEach((n) => {
          const isMatch = n.getAttribute("data-fci-node") === key;
          n.classList.toggle("is-selected", isMatch);
          if (isMatch) activeSvgEl = n;
        });
        if (fBand) fBand.style.setProperty("--ci-scale", String(bMeta.scale));
        if (uOvBubbleEl) {
          uOvBubbleEl.style.display = isUqBubbleClosed ? "none" : "";
          let arrowVal = bMeta.arrowX;
          if (activeSvgEl && typeof activeSvgEl.getBoundingClientRect === "function") {
            const nRect = activeSvgEl.getBoundingClientRect();
            const bRect = uOvBubbleEl.getBoundingClientRect();
            if (nRect.width > 0 && bRect.width > 0) {
              const px = Math.max(24, Math.min(bRect.width - 24, nRect.left + nRect.width / 2 - bRect.left));
              arrowVal = Math.round(px) + "px";
            }
          }
          uOvBubbleEl.style.setProperty("--step-arrow-x", arrowVal);
          if (uOvBubbleKicker) uOvBubbleKicker.textContent = bMeta.kicker;
          if (uOvBubbleTitle) uOvBubbleTitle.textContent = bMeta.title;
          if (uOvBubbleDesc) uOvBubbleDesc.textContent = bMeta.desc;
          if (uOvBubbleNextLabel) uOvBubbleNextLabel.textContent = bMeta.nextLabel;
        }
      }

      const uOvBubbleCloseBtn = document.getElementById("uq-bubble-close-btn");
      if (uOvBubbleCloseBtn) {
        uOvBubbleCloseBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          isUqBubbleClosed = true;
          if (uOvBubbleEl) uOvBubbleEl.style.display = "none";
        });
      }

      if (uOvBubbleNextBtn) {
        uOvBubbleNextBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const curKey = ciOrder[ciIdx] || "90";
          const bMeta = uqBubbleMeta[curKey];
          if (bMeta && bMeta.nextStep === "__close__") {
            isUqBubbleClosed = true;
            if (uOvBubbleEl) uOvBubbleEl.style.display = "none";
          } else if (bMeta && bMeta.nextStep) {
            isUqBubbleClosed = false;
            selectUqLevel(bMeta.nextStep);
          }
        });
      }

      fCiNodes.forEach((node) => {
        node.addEventListener("click", () => {
          isUqBubbleClosed = false;
          selectUqLevel(node.getAttribute("data-fci-node"));
        });
      });
      selectUqLevel("90");
      selectUqTab("sandbox");
    }
  }

  let sandboxDelegationReady = false;

  function attachSandboxControls() {
    if (sandboxDelegationReady) return;
    sandboxDelegationReady = true;

    const jgData = {
      vpc: "Dual-VPC: 14/14 Ingress & 18/18 Egress IM8 PASS",
      adlc: "14-Step ADLC: 4-6 wks -> < 3 min (>=0.85 Judge)",
      egress: "Egress VPC: SWP L7 + PSC Gemini platform (0 Bypasses)",
      arr: "Public Sector: $1.96M Realised + $1.46M Pipeline ARR",
    };

    const tracerData = {
      user: "Step #01 USER_INPUT, 12ms",
      planner: "Step #02 PLANNER, 640ms",
      mcp: "Step #03 CALL_MCP_TOOL, 310ms",
      subagent: "Step #04 SUBAGENT, 1.2s",
    };

    const harnessTurns = {
      turn2: {
        width: 63,
        color: "var(--signal-green)",
        label: "CONTEXT WINDOW: 48k / 200k TOKENS",
        rpc: "42% Cached",
        readout: "48k / 200k, Fresh",
      },
      turn8: {
        width: 187,
        color: "var(--accent)",
        label: "CONTEXT WINDOW: 142k / 200k TOKENS",
        rpc: "71% Cached",
        readout: "142k / 200k, Healthy",
      },
      turn14: {
        width: 259,
        color: "var(--signal-amber)",
        label: "CONTEXT WINDOW: 196k / 200k (AUTO-COMPACT)",
        rpc: "86% Cached",
        readout: "196k / 200k, Compact",
      },
    };

    const prepData = {
      linter: "Linter: 0 hallucinated URLs",
      nbd: "Stage 1: 18:00 SGT NBD brief",
      t1h: "Stage 2: 60-min T-1h window",
    };

    const ciLevels = {
      "90": {
        scale: 0.68,
        pathD: "M 24 28 Q 110 38, 190 54 T 296 72 L 296 86 Q 190 70, 110 52 T 24 40 Z",
        title: "90% ADAPTIVE CONFORMAL INTERVAL (ACI)",
        readout: "PICP: 0.904, ECE: 0.018",
      },
      "95": {
        scale: 1.0,
        pathD: "M 24 24 Q 110 34, 190 50 T 296 68 L 296 90 Q 190 74, 110 56 T 24 44 Z",
        title: "95% ADAPTIVE CONFORMAL INTERVAL (ACI)",
        readout: "PICP: 0.952, ECE: 0.012",
      },
      "99": {
        scale: 1.38,
        pathD: "M 24 19 Q 110 29, 190 45 T 296 63 L 296 95 Q 190 79, 110 61 T 24 49 Z",
        title: "99% ADAPTIVE CONFORMAL INTERVAL (ACI)",
        readout: "PICP: 0.989, ECE: 0.009",
      },
    };

    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      const jgTrigger = target.closest("[data-jg-btn], [data-jg]");
      if (jgTrigger) {
        const box = jgTrigger.closest(".project-visual, #closer-look-visual, .project-visual-sandbox");
        if (!box) return;
        e.stopPropagation();
        const key = jgTrigger.getAttribute("data-jg-btn") || jgTrigger.getAttribute("data-jg");
        const readout = box.querySelector('[data-role="readout-jumpgate"]');
        if (readout && jgData[key]) readout.textContent = jgData[key];
        box.querySelectorAll("button[data-jg-btn]").forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-jg-btn") === key)
        );
        box.querySelectorAll("[data-jg]").forEach((n) =>
          n.classList.toggle("is-selected", n.getAttribute("data-jg") === key)
        );
        return;
      }

      const stepTrigger = target.closest("[data-step-btn], [data-step]");
      if (stepTrigger) {
        const box = stepTrigger.closest(".project-visual, #closer-look-visual, .project-visual-sandbox");
        if (!box) return;
        e.stopPropagation();
        const stepKey =
          stepTrigger.getAttribute("data-step-btn") || stepTrigger.getAttribute("data-step");
        const readout = box.querySelector('[data-role="readout-agent-tracer"]');
        if (readout && tracerData[stepKey]) readout.textContent = tracerData[stepKey];
        box.querySelectorAll("button[data-step-btn]").forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-step-btn") === stepKey)
        );
        box.querySelectorAll("[data-step]").forEach((n) =>
          n.classList.toggle("is-selected", n.getAttribute("data-step") === stepKey)
        );
        return;
      }

      const turnTrigger = target.closest("[data-turn-btn]");
      if (turnTrigger) {
        const box = turnTrigger.closest(".project-visual, #closer-look-visual, .project-visual-sandbox");
        if (!box) return;
        e.stopPropagation();
        const turnKey = turnTrigger.getAttribute("data-turn-btn");
        const cfg = harnessTurns[turnKey];
        if (!cfg) return;
        box.querySelectorAll("button[data-turn-btn]").forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-turn-btn") === turnKey)
        );
        ["turn2", "turn8", "turn14"].forEach((k) => {
          const rectEl = box.querySelector(`[data-role="harness-pane-${k}"]`);
          const textEl = box.querySelector(`[data-role="harness-pane-text-${k}"]`);
          const isSelected = k === turnKey;
          if (rectEl) {
            rectEl.setAttribute("stroke", isSelected ? "var(--accent)" : "var(--border-strong)");
          }
          if (textEl) {
            textEl.setAttribute("class", isSelected ? "visual-badge" : "visual-label");
          }
        });
        const bar = box.querySelector('[data-role="harness-token-bar"]');
        const barLabel = box.querySelector('[data-role="harness-bar-label"]');
        const rpcStatus = box.querySelector('[data-role="harness-rpc-status"]');
        const readout = box.querySelector('[data-role="readout-antigravity-harness"]');
        if (bar) {
          bar.setAttribute("width", String(cfg.width));
          bar.style.width = `${cfg.width}px`;
          bar.setAttribute("fill", cfg.color);
          bar.style.fill = cfg.color;
        }
        if (barLabel) barLabel.textContent = cfg.label;
        if (rpcStatus) rpcStatus.textContent = cfg.rpc;
        if (readout) readout.textContent = cfg.readout;
        return;
      }

      const prepTrigger = target.closest("[data-prep-btn]");
      if (prepTrigger) {
        const box = prepTrigger.closest(".project-visual, #closer-look-visual, .project-visual-sandbox");
        if (!box) return;
        e.stopPropagation();
        const key = prepTrigger.getAttribute("data-prep-btn");
        if (!prepData[key]) return;
        box.querySelectorAll("button[data-prep-btn]").forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-prep-btn") === key)
        );
        box.querySelectorAll("g.check-pill[data-prep-btn]").forEach((g) => {
          const match = g.getAttribute("data-prep-btn") === key;
          g.style.opacity = match ? "1" : "0.52";
          const r = g.querySelector("rect");
          if (r) r.setAttribute("stroke", match ? "var(--accent)" : "var(--border-strong)");
        });
        const readout = box.querySelector('[data-role="readout-meeting-prep"]');
        if (readout) readout.textContent = prepData[key];
        return;
      }

      const ciTrigger = target.closest("[data-ci-btn]");
      if (ciTrigger) {
        const box = ciTrigger.closest(".project-visual, #closer-look-visual, .project-visual-sandbox");
        if (!box) return;
        e.stopPropagation();
        const key = ciTrigger.getAttribute("data-ci-btn");
        const cfg = ciLevels[key];
        if (!cfg) return;
        box.querySelectorAll("button[data-ci-btn]").forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-ci-btn") === key)
        );
        const band = box.querySelector('[data-role="aci-band-path"]');
        const title = box.querySelector('[data-role="aci-svg-title"]');
        const readout = box.querySelector('[data-role="readout-uq-xai"]');
        if (band) {
          band.setAttribute("d", cfg.pathD);
          band.style.setProperty("--ci-scale", String(cfg.scale));
        }
        if (title) title.textContent = cfg.title;
        if (readout) readout.textContent = cfg.readout;
        return;
      }

      const algoBtn = target.closest("[data-algo-mode]");
      if (algoBtn) {
        const box = algoBtn.closest(".project-visual, #closer-look-visual, .project-visual-sandbox");
        if (!box) return;
        e.stopPropagation();
        const mode = algoBtn.getAttribute("data-algo-mode") || "pwa";
        const algoModes = {
          pwa: {
            title: "Installable Offline PWA",
            desc: "Runs Python 3 and SQLite 3 directly in browser WebAssembly with zero backend.",
            readout: "3D iPhone PWA, Hover to tilt",
          },
          ast: {
            title: "Live Python Tutor Heap & AST",
            desc: "Visualises stack frames, pointer graphs, and mutated cells step by step in-place.",
            readout: "AST Tracer, Live Stack + Heap",
          },
          bigo: {
            title: "Empirical Big-O Benchmarker",
            desc: "Measures real execution growth across input sizes to plot observed complexity curves.",
            readout: "Empirical Complexity Fitter",
          },
        };
        const cfg = algoModes[mode] || algoModes.pwa;
        const phone = box.querySelector('[data-role="algo-3d-phone"]');
        if (phone) {
          phone.classList.remove("is-tilting");
          phone.style.removeProperty("transform");
          phone.setAttribute("data-mode", mode);
        }
        box.querySelectorAll("[data-algo-pane]").forEach((pane) => {
          pane.classList.toggle("is-active", pane.getAttribute("data-algo-pane") === mode);
        });
        box.querySelectorAll("[data-algo-mode]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-algo-mode") === mode);
        });
        const titleEl = box.querySelector('[data-role="algo-spec-title"]');
        const descEl = box.querySelector('[data-role="algo-spec-desc"]');
        const readoutEl = box.querySelector('[data-role="readout-algo-studio"]');
        if (titleEl) titleEl.textContent = cfg.title;
        if (descEl) descEl.textContent = cfg.desc;
        if (readoutEl) readoutEl.textContent = cfg.readout;
      }
    });

    // Delegated GPU-composited pointer tilt for Algo Studio 3D iPhone stage (card & modal)
    const prefersReducedAlgo =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedAlgo) {
      let algoTiltRaf = 0;
      let pendingAlgoStage = null;
      let pendingAlgoX = 0;
      let pendingAlgoY = 0;

      document.addEventListener(
        "pointermove",
        (e) => {
          const stage =
            e.target && typeof e.target.closest === "function"
              ? e.target.closest(".algo-device-stage")
              : null;
          if (!stage) return;
          pendingAlgoStage = stage;
          pendingAlgoX = e.clientX;
          pendingAlgoY = e.clientY;
          if (algoTiltRaf) return;
          algoTiltRaf = requestAnimationFrame(() => {
            algoTiltRaf = 0;
            if (!pendingAlgoStage) return;
            const phone = pendingAlgoStage.querySelector('[data-role="algo-3d-phone"]');
            if (!phone) return;
            const rect = pendingAlgoStage.getBoundingClientRect();
            const nx = Math.max(-1, Math.min(1, ((pendingAlgoX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
            const ny = Math.max(-1, Math.min(1, ((pendingAlgoY - rect.top) / Math.max(1, rect.height) - 0.5) * 2));
            phone.classList.add("is-tilting");
            phone.style.transform = `rotateX(${(-ny * 13).toFixed(2)}deg) rotateY(${(nx * 22).toFixed(2)}deg)`;
          });
        },
        { passive: true }
      );

      document.addEventListener(
        "pointerout",
        (e) => {
          const stage =
            e.target && typeof e.target.closest === "function"
              ? e.target.closest(".algo-device-stage")
              : null;
          if (!stage) return;
          if (e.relatedTarget && stage.contains(e.relatedTarget)) return;
          if (pendingAlgoStage === stage) pendingAlgoStage = null;
          const phone = stage.querySelector('[data-role="algo-3d-phone"]');
          if (phone) {
            phone.classList.remove("is-tilting");
            phone.style.removeProperty("transform");
          }
        },
        { passive: true }
      );
    }
  }

  function formatRepoSlugToTitle(name) {
    return String(name || "")
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  function inferRepoCategory(repo) {
    const text = [
      repo.name || "",
      repo.description || "",
      repo.language || "",
      ...(Array.isArray(repo.topics) ? repo.topics : []),
    ]
      .join(" ")
      .toLowerCase();

    if (
      /\b(agent|mcp|llm|prompt|tracer|harness|autonomous|langchain|gemini)\b/.test(
        text
      )
    ) {
      return "agentic";
    }
    if (
      /\b(ml|pytorch|tensorflow|keras|vision|segmentation|yolo|whisper|conformal|xai|shap|deep-learning|neural)\b/.test(
        text
      ) ||
      repo.language === "Jupyter Notebook"
    ) {
      return "ml";
    }
    return "fullstack";
  }

  async function initScalableProjects() {
    let config = {
      githubUsername: "elim316",
      autoDiscoverNewGithubRepos: true,
      excludedRepos: [
        "elim316",
        "elim316.github.io",
        "ntu-pathfinder-codelab",
        "resume-studio",
        "CSC2106-IoT",
        "WeatherPredictor",
        "yolov6-object-detector",
        "Opencv-real-time-face-detection",
        "INF2007_Week2_Lab",
        "mylab2",
        "Google-Certificate---Introduction-to-Github",
        "Wind-City-BrainHack-2023",
        "COMPUTERFUNCTION-Easy",
      ],
    };

    try {
      const res = await fetch("./projects.json", { cache: "no-cache", signal: AbortSignal.timeout(5000) });
      if (res.ok) {
        const payload = await res.json();
        if (payload && typeof payload === "object") {
          if (payload.config) {
            config = Object.assign(config, payload.config);
          }
          if (Array.isArray(payload.projects) && payload.projects.length > 0) {
            PROJECTS.length = 0;
            payload.projects.forEach((item) => PROJECTS.push(item));
            updateFilterCounts();
            renderProjects();
            initCompareSystemsSelector();
          }
        }
      }
    } catch (_err) {
      /* Fallback to built-in PROJECTS when opened via file:// */
    }

    if (!config.autoDiscoverNewGithubRepos || !config.githubUsername) return;

    try {
      const cacheKey = `gh_repos_v7_${config.githubUsername}`;
      let repos = null;
      const cachedRaw = sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (parsed && Date.now() - parsed.ts < 15 * 60 * 1000) {
          repos = parsed.data;
        }
      }

      if (!repos) {
        const ghRes = await fetch(
          `https://api.github.com/users/${encodeURIComponent(config.githubUsername)}/repos?sort=updated&per_page=100`,
          { signal: AbortSignal.timeout(6000) }
        );
        if (ghRes.ok) {
          repos = await ghRes.json();
          sessionStorage.setItem(
            cacheKey,
            JSON.stringify({ ts: Date.now(), data: repos })
          );
        }
      }

      if (!Array.isArray(repos)) return;

      const excludedSet = new Set(
        (config.excludedRepos || []).map((r) => String(r).toLowerCase())
      );
      const knownUrls = new Set(
        PROJECTS.map((p) => String(p.repoUrl || "").toLowerCase().replace(/\/+$/, ""))
      );

      const publicNonFork = repos.filter(
        (r) =>
          r &&
          !r.fork &&
          !r.archived &&
          !excludedSet.has(String(r.name || "").toLowerCase())
      );

      let addedAny = false;
      publicNonFork.forEach((repo) => {
        const htmlUrl = sanitizeHttpUrl(String(repo.html_url || "").replace(/\/+$/, ""));
        if (!htmlUrl || knownUrls.has(htmlUrl.toLowerCase())) return;

        const category = inferRepoCategory(repo);
        const year = repo.created_at
          ? String(new Date(repo.created_at).getFullYear())
          : String(new Date().getFullYear());
        const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [];
        const stack = [
          ...(repo.language ? [repo.language] : []),
          ...topics,
        ].slice(0, 4);
        if (stack.length === 0) stack.push("GitHub");

        PROJECTS.push({
          id: sanitizeDomSlug(repo.name || "repo"),
          title: formatRepoSlugToTitle(repo.name),
          category,
          categoryLabel: getCategoryLabel(category),
          year,
          summary:
            repo.description ||
            `Public ${repo.language || "software"} repository hosted on GitHub (@${config.githubUsername}).`,
          architecture:
            repo.description ||
            `Automatically discovered from GitHub (@${config.githubUsername}/${repo.name}). Add an entry in projects.json to customise technical architecture notes.`,
          stack,
          repoUrl: htmlUrl,
        });
        knownUrls.add(htmlUrl.toLowerCase());
        addedAny = true;
      });

      const countEl = document.getElementById("hero-repo-count");
      if (countEl) {
        countEl.textContent = `${Math.max(PROJECTS.length, publicNonFork.length)} PUBLIC REPOS`;
      }

      if (addedAny) {
        updateFilterCounts();
        renderProjects();
        initCompareSystemsSelector();
      }
    } catch (_err) {
      /* Ignore GitHub API offline/rate-limit errors gracefully */
    }
  }

  /* Shared Coalesced Viewport Scroll Scheduler (Single RAF Loop) */
  const scrollFrameCallbacks = [];
  let sharedScrollTicking = false;
  function runScrollFrameCallbacks() {
    sharedScrollTicking = false;
    for (let i = 0; i < scrollFrameCallbacks.length; i += 1) {
      scrollFrameCallbacks[i]();
    }
  }
  function queueSharedScrollFrame() {
    if (!sharedScrollTicking) {
      sharedScrollTicking = true;
      requestAnimationFrame(runScrollFrameCallbacks);
    }
  }
  window.addEventListener(
    "scroll",
    queueSharedScrollFrame,
    { passive: true }
  );
  window.addEventListener(
    "resize",
    queueSharedScrollFrame,
    { passive: true }
  );
  function onViewportScroll(fn) {
    if (typeof fn === "function") {
      scrollFrameCallbacks.push(fn);
    }
  }

  /* Apple-Style Scroll-Driven 3D Stage Physics Across All Stages */
  function initHeroScrollPhysics() {
    const allStages = document.querySelectorAll(".hero-stage, .repo-showcase.scroll-stage");
    if (!allStages.length) return;

    function updateScrollPhysics() {
      const scrollY = window.scrollY || window.pageYOffset;
      const vh = Math.max(window.innerHeight || 800, 500);

      allStages.forEach((stage, idx) => {
        const stageRect = stage.getBoundingClientRect();
        if (stageRect.bottom < -160 || stageRect.top > vh + 160) return;

        const deck = stage.querySelector(".hardware-deck");
        const wordmark = stage.querySelector(".metallic-wordmark");
        if (!deck || !wordmark) return;

        let progress = 0;
        if (idx === 0) {
          const heroHeight = Math.max(stageRect.height || 500, 500);
          progress = Math.min(Math.max(scrollY / (heroHeight * 0.65), 0), 1);
        } else {
          const deckRect = deck.getBoundingClientRect();
          const startTop = vh * 0.96;
          const endTop = vh * 0.34;
          progress = Math.min(Math.max((startTop - deckRect.top) / (startTop - endTop), 0), 1);
        }

        const tilt = (1 - progress) * 15;
        const deckScale = 0.93 + progress * 0.07;
        const deckY = idx === 0 ? -progress * 14 : (1 - progress) * 26;
        const wordmarkY = idx === 0 ? progress * 28 : -22 + progress * 44;
        const wordmarkScale = 1.03 - progress * 0.07;

        deck.style.setProperty("--deck-tilt", `${tilt.toFixed(2)}deg`);
        deck.style.setProperty("--deck-scale", deckScale.toFixed(3));
        deck.style.setProperty("--deck-y", `${deckY.toFixed(1)}px`);
        wordmark.style.setProperty("--wordmark-y", `${wordmarkY.toFixed(1)}px`);
        wordmark.style.setProperty("--wordmark-scale", wordmarkScale.toFixed(3));
      });
    }

    onViewportScroll(updateScrollPhysics);
    updateScrollPhysics();

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    /* Mouse-following metallic wordmark colour reflection ONLY (zero movement) */
    allStages.forEach((stage) => {
      const visualStage = stage.querySelector(".hero-visual-stage");
      const wordmark = stage.querySelector(".metallic-wordmark");
      if (!visualStage || !wordmark) return;

      let wmRaf = 0;
      stage.addEventListener(
        "mousemove",
        (e) => {
          const cx = e.clientX;
          const cy = e.clientY;
          if (wmRaf) return;
          wmRaf = requestAnimationFrame(() => {
            wmRaf = 0;
            visualStage.classList.add("is-hovered");
            const wmRect = wordmark.getBoundingClientRect();
            if (wmRect.width > 0 && wmRect.height > 0) {
              const spotX = Math.min(
                Math.max(((cx - wmRect.left) / wmRect.width) * 100, -10),
                110
              );
              const spotY = Math.min(
                Math.max(((cy - wmRect.top) / wmRect.height) * 100, -20),
                120
              );
              wordmark.style.setProperty("--wordmark-spot-x", `${spotX.toFixed(1)}%`);
              wordmark.style.setProperty("--wordmark-spot-y", `${spotY.toFixed(1)}%`);
            }
          });
        },
        { passive: true }
      );

      stage.addEventListener("mouseleave", () => {
        if (wmRaf) {
          cancelAnimationFrame(wmRaf);
          wmRaf = 0;
        }
        visualStage.classList.remove("is-hovered");
        wordmark.style.setProperty("--wordmark-spot-x", "50%");
        wordmark.style.setProperty("--wordmark-spot-y", "50%");
      });
    });
  }

  function updateFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      agentic: PROJECTS.filter((p) => p.category === "agentic").length,
      fullstack: PROJECTS.filter((p) => p.category === "fullstack").length,
      ml: PROJECTS.filter((p) => p.category === "ml").length,
    };
    Object.keys(counts).forEach((key) => {
      const el = document.getElementById(`count-${key}`);
      if (el) el.textContent = `${counts[key]}`;
    });
  }

  function syncSlidingPill(containerEl, pillEl, activeEl) {
    if (!containerEl || !pillEl || !activeEl) return;
    const containerRect = containerEl.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    const offsetLeft = activeRect.left - containerRect.left - 4;
    pillEl.style.width = `${activeRect.width}px`;
    pillEl.style.transform = `translateX(${offsetLeft}px)`;
  }

  function setFilterCategory(category, keepSkillChips) {
    const bar = document.getElementById("filter-bar");
    const pill = document.getElementById("filter-pill-bg");
    const buttons = document.querySelectorAll(".filter-btn");
    activeFilter = category || "all";
    if (!keepSkillChips) {
      document.querySelectorAll(".skill-chip.is-active").forEach((c) => {
        c.classList.remove("is-active");
      });
    }
    buttons.forEach((b) => {
      const isMatch = b.getAttribute("data-filter") === activeFilter;
      b.classList.toggle("active", isMatch);
      b.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
    const activeBtn = document.querySelector(".filter-btn.active");
    syncSlidingPill(bar, pill, activeBtn);
    renderProjects(true);
  }

  function initFilters() {
    const bar = document.getElementById("filter-bar");
    const pill = document.getElementById("filter-pill-bg");
    const buttons = document.querySelectorAll(".filter-btn");

    function updateActiveFilterPill() {
      const activeBtn = document.querySelector(".filter-btn.active");
      syncSlidingPill(bar, pill, activeBtn);
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setFilterCategory(btn.getAttribute("data-filter") || "all");
      });
    });

    window.addEventListener("resize", updateActiveFilterPill, { passive: true });
    requestAnimationFrame(updateActiveFilterPill);
  }

  function initNavHighlight() {
    const navDock = document.getElementById("nav-dock");
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const sections = Array.from(document.querySelectorAll("[data-section-target]"));

    let navPill = null;
    if (navDock) {
      navDock.classList.add("has-nav-glide");
      navPill = navDock.querySelector(".nav-glide-pill");
      if (!navPill) {
        navPill = document.createElement("span");
        navPill.className = "nav-glide-pill";
        navPill.setAttribute("aria-hidden", "true");
        navDock.prepend(navPill);
      }
    }

    function updateNavGlidePill() {
      if (!navDock || !navPill) return;
      const activeLink = navDock.querySelector(".nav-link.active");
      if (!activeLink) return;
      const w = activeLink.offsetWidth;
      const x = activeLink.offsetLeft;
      if (w > 0) {
        navPill.style.width = `${w}px`;
        navPill.style.transform = `translate3d(${x}px, 0, 0)`;
        navDock.classList.add("nav-glide-ready");
      }
    }

    let manualSectionOverride = null;
    let manualOverrideTimer = null;

    function syncTopNav() {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      const probeY = Math.max(96, window.innerHeight * 0.28);

      let activeSectionId = "top";
      if (manualSectionOverride) {
        activeSectionId = manualSectionOverride;
      } else if (nearBottom && sections.length > 0) {
        activeSectionId =
          sections[sections.length - 1].getAttribute("data-section-target") || "stack";
      } else {
        for (const sec of sections) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= probeY) {
            activeSectionId = sec.getAttribute("data-section-target") || activeSectionId;
          }
        }
      }

      links.forEach((l) => {
        l.classList.toggle("active", l.getAttribute("data-section") === activeSectionId);
      });
      updateNavGlidePill();
    }

    let scrollTicking = false;
    function scheduleNavSync() {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        syncTopNav();
      });
    }

    links.forEach((l) => {
      l.addEventListener("click", () => {
        const targetSec = l.getAttribute("data-section");
        if (!targetSec) return;
        manualSectionOverride = targetSec;
        if (manualOverrideTimer) window.clearTimeout(manualOverrideTimer);
        manualOverrideTimer = window.setTimeout(() => {
          manualSectionOverride = null;
          scheduleNavSync();
        }, 720);
        syncTopNav();
      });
    });

    window.addEventListener("resize", updateNavGlidePill, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateNavGlidePill).catch(() => {});
    }

    onViewportScroll(syncTopNav);
    syncTopNav();
    window.setTimeout(updateNavGlidePill, 180);
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal-on-scroll");
    const stages = document.querySelectorAll(".scroll-stage");
    const bezels = document.querySelectorAll(".repo-showcase.scroll-stage .hardware-bezel");
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      stages.forEach((el) => el.classList.add("is-inview"));
      bezels.forEach((el) => el.classList.add("is-aperture-settled"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    items.forEach((el) => observer.observe(el));
    stages.forEach((el) => observer.observe(el));

    // Signature Style 1: Click Path Reveal (outpacestudios.com) on below-the-fold stage bezels
    if (!prefersReduced && bezels.length > 0) {
      const revealBezel = (el) => {
        el.classList.add("is-aperture-open");
        window.setTimeout(() => {
          el.classList.remove("is-aperture-pending", "is-aperture-open");
          el.classList.add("is-aperture-settled");
        }, 650);
      };

      const bezelObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealBezel(entry.target);
              bezelObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
      );

      bezels.forEach((bezel) => {
        const rect = bezel.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
          bezel.classList.add("is-aperture-settled");
        } else {
          bezel.classList.add("is-aperture-pending");
          bezelObserver.observe(bezel);
        }
      });
    } else {
      bezels.forEach((el) => el.classList.add("is-aperture-settled"));
    }
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    return false;
  }

  function initBibtexButtons() {
    const buttons = document.querySelectorAll(".bibtex-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const docId = btn.getAttribute("data-doc-id");
        const bibtex = docId ? BIBTEX_ENTRIES[docId] : null;
        if (!bibtex) return;
        const label = btn.querySelector(".bibtex-label");
        try {
          await copyTextToClipboard(bibtex);
          btn.classList.add("copied", "is-copied");
          if (label) label.textContent = "Copied BibTeX";
          setTimeout(() => {
            btn.classList.remove("copied", "is-copied");
            if (label) label.textContent = "Copy BibTeX";
          }, 2000);
        } catch (_) {}
      });
    });
  }

  function initLocalClock() {
    const el = document.getElementById("local-time-display");
    if (!el) return;

    function updateClock() {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Singapore",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        const timeStr = formatter.format(now);
        el.textContent = `Singapore, ${timeStr} SGT`;
        const phoneStatusTime = document.getElementById("iphone-status-time");
        const phoneLockTime = document.getElementById("iphone-lock-time");
        const phoneLockDate = document.getElementById("iphone-lock-date");
        if (phoneStatusTime) phoneStatusTime.textContent = timeStr;
        if (phoneLockTime) phoneLockTime.textContent = timeStr;
        if (phoneLockDate) {
          const dateFmt = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Singapore",
            weekday: "long",
            day: "numeric",
            month: "long",
          });
          phoneLockDate.textContent = dateFmt.format(now);
        }
      } catch (_) {
        el.textContent = "Singapore (GMT+8)";
      }
    }

    updateClock();
    setInterval(updateClock, 30000);
  }

  function syncSandboxIframesTheme(theme) {
    const clean = theme === "dark" ? "dark" : "light";
    const targetOrigin =
      window.location.origin && window.location.origin !== "null"
        ? window.location.origin
        : "*";
    document
      .querySelectorAll("#tracer-embedded-iframe, #prep-embedded-iframe, #uq-embedded-iframe")
      .forEach((frame) => {
        try {
          if (frame.contentDocument && frame.contentDocument.documentElement) {
            frame.contentDocument.documentElement.setAttribute("data-theme", clean);
          }
          if (frame.contentWindow) {
            frame.contentWindow.postMessage({ type: "setTheme", theme: clean }, targetOrigin);
          }
        } catch (_) {}
      });
  }

  function applyTheme(theme) {
    const clean = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", clean);
    try {
      localStorage.setItem("eliaslim_theme_pref", clean);
    } catch (_) {}
    const label = document.getElementById("theme-toggle-label");
    if (label) {
      label.textContent = clean === "dark" ? "Light" : "Dark";
    }
    syncSandboxIframesTheme(clean);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("eliaslim_theme_pref");
    } catch (_) {}
    applyTheme(saved || "light");

    document
      .querySelectorAll("#tracer-embedded-iframe, #prep-embedded-iframe, #uq-embedded-iframe")
      .forEach((frame) => {
        frame.addEventListener("load", () => {
          const cur = document.documentElement.getAttribute("data-theme") || "light";
          syncSandboxIframesTheme(cur);
        });
      });

    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.addEventListener("click", toggleTheme);
    }
  }

  /* Command Palette (Cmd+K / Ctrl+K) */
  function initCommandPalette() {
    const backdrop = document.getElementById("cmd-backdrop");
    const input = document.getElementById("cmd-input");
    const resultsEl = document.getElementById("cmd-results");
    const triggerBtn = document.getElementById("cmd-palette-trigger");
    const escBtn = document.getElementById("cmd-esc-btn");
    if (!backdrop || !input || !resultsEl) return;

    let selectedIdx = 0;
    let currentItems = [];

    const baseCommands = [
      {
        title: "Toggle Voice-Over Narration (Shortcut: V)",
        sub: "Play or pause human neural voice-over for the active stage or modal",
        badge: "Audio",
        action: () => {
          const btn = document.getElementById("stage-dock-play-btn");
          if (btn) btn.click();
        },
      },
      /* [JUMPGATE HIDDEN: UNCOMMENT TO RE-ENABLE JUMPGATE COMMAND PALETTE ITEM]
      {
        title: "Jump to Jumpgate Zero-Trust AI Landing Zone Stage",
        sub: "< 3 min Dual-VPC & 14-Step Vending Machine ($1.96M ARR, 32/32 IM8)",
        badge: "Stage 03",
        action: () =>
          document.getElementById("showcase-jumpgate")?.scrollIntoView({ behavior: "smooth" }),
      },
      */
      {
        title: "Jump to About & Background",
        sub: "Google Cloud & AI Engineer, Grab, A*STAR Research, Glasgow & SIT",
        badge: "About",
        action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        title: "Jump to Featured Repositories",
        /* [JUMPGATE HIDDEN] */ sub: "Antigravity Agent Tracer, Meeting Prep Agent, and Battery Conformal Prediction",
        badge: "Featured",
        action: () => document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        title: "Toggle Light / Dark Theme",
        sub: "Switch between Alabaster Light and Obsidian Dark",
        badge: "Action",
        action: () => toggleTheme(),
      },
      {
        title: "Filter: Agentic & DevTools Projects",
        /* [JUMPGATE HIDDEN] */ sub: "Show Agent Tracer, Antigravity Harness, and Meeting Prep Agent",
        badge: "Filter",
        action: () => {
          setFilterCategory("agentic");
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        title: "Filter: Full-Stack & Cloud Projects",
        sub: "Show EduVerse, MINDSync, Multi-Cloud Serverless, and Panasonic HVAC",
        badge: "Filter",
        action: () => {
          setFilterCategory("fullstack");
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        title: "Filter: ML & Research Projects",
        sub: "Show Battery UQ & XAI, Semantic Segmentation, TransportGPT, and Air Defence",
        badge: "Filter",
        action: () => {
          setFilterCategory("ml");
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        title: "Jump to Experience, Hackathons & Education",
        sub: "Google, Grab, A*STAR, 4x Hackathon Honours & 4,000+ Trained",
        badge: "Section",
        action: () => document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        title: "Jump to Peer-Reviewed Research",
        sub: "IEEE Xplore papers and BibTeX citations",
        badge: "Section",
        action: () =>
          document.getElementById("publications")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        title: "Copy BibTeX: UQ & Explainable AI for Battery Analytics",
        sub: "IEEE Xplore Document 11249263",
        badge: "BibTeX",
        action: () => copyTextToClipboard(BIBTEX_ENTRIES["11249263"]),
      },
      {
        title: "Copy BibTeX: Teamwork Assessment in Software Engineering Education",
        sub: "IEEE Xplore Document 10892827",
        badge: "BibTeX",
        action: () => copyTextToClipboard(BIBTEX_ENTRIES["10892827"]),
      },
      {
        title: "Take a Closer Look: Architecture Inspector",
        sub: "Open full-scale interactive architecture sheet modal",
        badge: "Inspector",
        action: () => openCloserLookModal(PROJECTS[0]?.id || "agent-tracer"),
      },
      {
        title: "Open GitHub Profile (@elim316)",
        sub: "https://github.com/elim316",
        badge: "External",
        action: () => window.open("https://github.com/elim316", "_blank", "noopener,noreferrer"),
      },
      {
        title: "Open LinkedIn Profile",
        sub: "https://linkedin.com/in/eliaslim",
        badge: "External",
        action: () => window.open("https://linkedin.com/in/eliaslim", "_blank", "noopener,noreferrer"),
      },
      {
        title: "Open Google Scholar Profile",
        sub: "Published IEEE Xplore papers",
        badge: "External",
        action: () =>
          window.open("https://scholar.google.com/citations?user=f2hfYeoAAAAJ", "_blank", "noopener,noreferrer"),
      },
    ];

    function getAllCommands() {
      const projectCommands = PROJECTS.map((p) => ({
        title: p.title,
        sub: `${p.categoryLabel || getCategoryLabel(p.category)}, ${(p.stack || []).join(", ")}`,
        badge: "Project",
        action: () => openCloserLookModal(p.id),
      }));
      return [...baseCommands.slice(0, -3), ...projectCommands, ...baseCommands.slice(-3)];
    }

    function renderResults() {
      const q = input.value.trim().toLowerCase();
      currentItems = getAllCommands().filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.sub.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q)
      );

      if (selectedIdx >= currentItems.length) {
        selectedIdx = Math.max(0, currentItems.length - 1);
      }

      if (currentItems.length === 0) {
        resultsEl.innerHTML = `<div class="cmd-empty">No matching projects or actions found.</div>`;
        return;
      }

      resultsEl.innerHTML = currentItems
        .map(
          (item, idx) => `
        <div
          class="cmd-item ${idx === selectedIdx ? "selected" : ""}"
          role="option"
          aria-selected="${idx === selectedIdx ? "true" : "false"}"
          data-cmd-idx="${idx}"
        >
          <div class="cmd-item-left">
            <span class="cmd-item-title">${escapeHtml(item.title)}</span>
            <span class="cmd-item-sub">${escapeHtml(item.sub)}</span>
          </div>
          <span class="cmd-item-badge">${escapeHtml(item.badge)}</span>
        </div>
      `
        )
        .join("");

      const optionEls = resultsEl.querySelectorAll(".cmd-item");
      optionEls.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          selectedIdx = Number(el.getAttribute("data-cmd-idx") || 0);
          optionEls.forEach((opt, i) => opt.classList.toggle("selected", i === selectedIdx));
        });
        el.addEventListener("click", () => {
          const idx = Number(el.getAttribute("data-cmd-idx") || 0);
          const chosen = currentItems[idx];
          closePalette();
          if (chosen) chosen.action();
        });
      });
    }

    function openPalette() {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      input.value = "";
      selectedIdx = 0;
      renderResults();
      requestAnimationFrame(() => input.focus());
    }

    function closePalette() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    if (triggerBtn) triggerBtn.addEventListener("click", openPalette);
    if (escBtn) escBtn.addEventListener("click", closePalette);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closePalette();
    });

    input.addEventListener("input", () => {
      selectedIdx = 0;
      renderResults();
    });

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("is-open")) {
          closePalette();
        } else {
          openPalette();
        }
        return;
      }

      if (!backdrop.classList.contains("is-open")) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentItems.length > 0) {
          selectedIdx = (selectedIdx + 1) % currentItems.length;
          renderResults();
          const activeEl = resultsEl.querySelector(".cmd-item.selected");
          if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentItems.length > 0) {
          selectedIdx = (selectedIdx - 1 + currentItems.length) % currentItems.length;
          renderResults();
          const activeEl = resultsEl.querySelector(".cmd-item.selected");
          if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = currentItems[selectedIdx];
        closePalette();
        if (chosen) chosen.action();
      }
    });
  }

  /* Apple "Take a Closer Look" Full-Scale Architecture Sheet Modal */
  let closerLookIdx = 0;
  let closerLookOriginEl = null;
  let closerLookAnim = null;
  let isClosingCloserLook = false;
  let stopSharedNarrationFn = null;
  let playProjectNarrationFn = null;

  function isElementInViewport(el) {
    if (!el || !el.isConnected) return false;
    const rect = el.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.top < window.innerHeight
    );
  }

  function resolveCloserLookReturnTarget(projectId) {
    if (projectId) {
      const matchingBtn = document.querySelector(
        `.closer-look-trigger-btn[data-closer-look-id="${CSS.escape(projectId)}"]`
      );
      const matchingCard = matchingBtn?.closest(".project-card") || matchingBtn;
      if (isElementInViewport(matchingCard)) return matchingCard;
    }
    if (isElementInViewport(closerLookOriginEl)) return closerLookOriginEl;
    return null;
  }

  function openCloserLookModal(projectId, triggerEl = null) {
    const backdrop = document.getElementById("closer-look-backdrop");
    const sheet = backdrop?.querySelector(".closer-look-sheet");
    const bodyEl = backdrop?.querySelector(".closer-look-body");
    if (!backdrop || PROJECTS.length === 0) return;

    const wasAlreadyOpen = backdrop.classList.contains("is-open") && !isClosingCloserLook;
    if (closerLookAnim) {
      closerLookAnim.cancel();
      closerLookAnim = null;
    }
    isClosingCloserLook = false;
    backdrop.classList.remove("is-closing");
    if (sheet) sheet.classList.remove("is-morphing");

    const foundIdx = PROJECTS.findIndex((p) => p.id === projectId);
    closerLookIdx = foundIdx >= 0 ? foundIdx : 0;
    const p = PROJECTS[closerLookIdx];
    if (!wasAlreadyOpen) {
      closerLookOriginEl = triggerEl || null;
    }

    const eyebrowEl = document.getElementById("closer-look-eyebrow");
    const counterEl = document.getElementById("closer-look-counter");
    const titleEl = document.getElementById("closer-look-title");
    const summaryEl = document.getElementById("closer-look-summary");
    const visualEl = document.getElementById("closer-look-visual");
    const archEl = document.getElementById("closer-look-arch");
    const stackEl = document.getElementById("closer-look-stack");
    const repoLinkEl = document.getElementById("closer-look-repo-link");
    const repoLabelEl = document.getElementById("closer-look-repo-label");
    const secRepoLinkEl = document.getElementById("closer-look-secondary-repo-link");
    const secRepoLabelEl = document.getElementById("closer-look-secondary-repo-label");
    const copyLabelEl = document.getElementById("closer-copy-link-label");
    const listenBtnEl = document.getElementById("closer-look-listen-btn");

    if (eyebrowEl) {
      eyebrowEl.textContent = `${getCategoryLabel(p.category, p.categoryLabel).toUpperCase()}, ${p.year || "2026"}`;
    }
    if (listenBtnEl) {
      const hasHumanAudio = [
        "jumpgate-agentic-lz",
        "agent-tracer",
        "antigravity-harness",
        "meeting-prep-agent",
        "uq-xai-battery",
      ].includes(p.id);
      listenBtnEl.style.display = hasHumanAudio ? "inline-flex" : "none";
    }
    if (counterEl) {
      counterEl.textContent = `${String(closerLookIdx + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}`;
    }
    if (titleEl) titleEl.textContent = p.title;
    if (summaryEl) summaryEl.textContent = p.summary;
    if (visualEl) {
      visualEl.innerHTML = getProjectVisual(p);
      attachSandboxControls();
    }
    if (archEl) archEl.textContent = p.architecture || p.summary;
    if (stackEl) {
      stackEl.innerHTML = (p.stack || [])
        .map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`)
        .join("");
    }
    if (repoLinkEl) repoLinkEl.setAttribute("href", sanitizeHttpUrl(p.repoUrl));
    if (repoLabelEl) {
      repoLabelEl.textContent = `${p.repoLabel || "Open GitHub Repository"} ↗`;
    }
    if (secRepoLinkEl) {
      if (p.secondaryRepoUrl) {
        secRepoLinkEl.setAttribute("href", sanitizeHttpUrl(p.secondaryRepoUrl));
        secRepoLinkEl.style.display = "inline-flex";
        if (secRepoLabelEl) {
          secRepoLabelEl.textContent = `${p.secondaryRepoLabel || "Agent Repo"} ↗`;
        }
      } else {
        secRepoLinkEl.style.display = "none";
      }
    }
    if (copyLabelEl) copyLabelEl.textContent = "Copy Deep-Link";

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldMorphOpen =
      !wasAlreadyOpen &&
      !prefersReduced &&
      sheet &&
      typeof sheet.animate === "function" &&
      isElementInViewport(closerLookOriginEl);

    if (shouldMorphOpen) {
      sheet.classList.add("is-morphing");
    }

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    try {
      history.replaceState(null, "", `#inspect-${p.id}`);
    } catch (_) {}

    if (wasAlreadyOpen && bodyEl && !prefersReduced) {
      bodyEl.classList.remove("is-swapping");
      void bodyEl.offsetWidth;
      bodyEl.classList.add("is-swapping");
      return;
    }

    // Signature Style 2: Card-Origin Genie / FLIP Modal Morph (joshpuckett.me)
    if (shouldMorphOpen) {
      const from = closerLookOriginEl.getBoundingClientRect();
      const to = sheet.getBoundingClientRect();
      if (to.width > 0 && to.height > 0) {
        const dx = (from.left + from.width / 2) - (to.left + to.width / 2);
        const dy = (from.top + from.height / 2) - (to.top + to.height / 2);
        const sx = Math.min(0.95, Math.max(0.28, from.width / to.width));
        const sy = Math.min(0.95, Math.max(0.22, from.height / to.height));

        const anim = sheet.animate(
          [
            {
              transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
              clipPath: "inset(0% 5% 0% 5% round 26px)",
              opacity: 0.42,
            },
            {
              transform: "translate(0px, 0px) scale(1, 1)",
              clipPath: "inset(0% 0% 0% 0% round 26px)",
              opacity: 1,
            },
          ],
          {
            duration: 300,
            easing: "cubic-bezier(0.23, 1, 0.32, 1)",
            fill: "none",
          }
        );
        closerLookAnim = anim;
        let cleaned = false;
        const cleanupOpenMorph = () => {
          if (cleaned) return;
          cleaned = true;
          if (closerLookAnim === anim) closerLookAnim = null;
          sheet.classList.remove("is-morphing");
        };
        anim.onfinish = cleanupOpenMorph;
        anim.oncancel = cleanupOpenMorph;
        window.setTimeout(cleanupOpenMorph, 420);
      } else {
        sheet.classList.remove("is-morphing");
      }
    }
  }

  function closeCloserLookModal() {
    const backdrop = document.getElementById("closer-look-backdrop");
    const sheet = backdrop?.querySelector(".closer-look-sheet");
    if (!backdrop || !backdrop.classList.contains("is-open") || isClosingCloserLook) return;

    if (typeof stopSharedNarrationFn === "function") {
      stopSharedNarrationFn();
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const activeProject = PROJECTS[closerLookIdx];
    const returnEl = resolveCloserLookReturnTarget(activeProject?.id);

    if (closerLookAnim) {
      closerLookAnim.cancel();
      closerLookAnim = null;
    }

    if (!prefersReduced && sheet && typeof sheet.animate === "function" && returnEl) {
      const from = sheet.getBoundingClientRect();
      const to = returnEl.getBoundingClientRect();
      if (from.width > 0 && from.height > 0) {
        isClosingCloserLook = true;
        const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
        const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
        const sx = Math.min(0.95, Math.max(0.26, to.width / from.width));
        const sy = Math.min(0.95, Math.max(0.2, to.height / from.height));

        sheet.classList.add("is-morphing");
        backdrop.classList.add("is-closing");
        // Exit is ~25% faster than entrance (220ms out vs 300ms in)
        const anim = sheet.animate(
          [
            {
              transform: "translate(0px, 0px) scale(1, 1)",
              clipPath: "inset(0% 0% 0% 0% round 26px)",
              opacity: 1,
            },
            {
              transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
              clipPath: "inset(0% 6% 0% 6% round 26px)",
              opacity: 0,
            },
          ],
          {
            duration: 220,
            easing: "cubic-bezier(0.23, 1, 0.32, 1)",
            fill: "forwards",
          }
        );
        closerLookAnim = anim;
        let closed = false;
        const finalizeClose = () => {
          if (closed) return;
          closed = true;
          isClosingCloserLook = false;
          if (closerLookAnim === anim) closerLookAnim = null;
          backdrop.classList.remove("is-open", "is-closing");
          backdrop.setAttribute("aria-hidden", "true");
          sheet.classList.remove("is-morphing");
          anim.cancel();
        };
        anim.onfinish = finalizeClose;
        window.setTimeout(finalizeClose, 340);
        return;
      }
    }

    backdrop.classList.remove("is-open", "is-closing");
    backdrop.setAttribute("aria-hidden", "true");
    if (sheet) sheet.classList.remove("is-morphing");
  }

  function initCloserLookModal() {
    const backdrop = document.getElementById("closer-look-backdrop");
    const prevBtn = document.getElementById("closer-prev-btn");
    const nextBtn = document.getElementById("closer-next-btn");
    const closeBtn = document.getElementById("closer-close-btn");
    const copyBtn = document.getElementById("closer-copy-link-btn");
    const copyLabel = document.getElementById("closer-copy-link-label");
    const listenBtn = document.getElementById("closer-look-listen-btn");
    if (!backdrop) return;

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const nextIdx = (closerLookIdx - 1 + PROJECTS.length) % PROJECTS.length;
        openCloserLookModal(PROJECTS[nextIdx].id);
        if (listenBtn?.classList.contains("is-speaking") && typeof playProjectNarrationFn === "function") {
          playProjectNarrationFn(PROJECTS[nextIdx]);
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nextIdx = (closerLookIdx + 1) % PROJECTS.length;
        openCloserLookModal(PROJECTS[nextIdx].id);
        if (listenBtn?.classList.contains("is-speaking") && typeof playProjectNarrationFn === "function") {
          playProjectNarrationFn(PROJECTS[nextIdx]);
        }
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", closeCloserLookModal);
    }
    if (listenBtn) {
      listenBtn.addEventListener("click", () => {
        const p = PROJECTS[closerLookIdx];
        if (!p) return;
        if (listenBtn.classList.contains("is-speaking")) {
          if (typeof stopSharedNarrationFn === "function") stopSharedNarrationFn();
        } else if (typeof playProjectNarrationFn === "function") {
          playProjectNarrationFn(p);
        }
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const p = PROJECTS[closerLookIdx];
        if (!p) return;
        const url = `${window.location.origin}${window.location.pathname}#inspect-${p.id}`;
        await copyTextToClipboard(url);
        if (copyLabel) copyLabel.textContent = "Copied Link";
        setTimeout(() => {
          if (copyLabel) copyLabel.textContent = "Copy Deep-Link";
        }, 1800);
      });
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeCloserLookModal();
    });
  }

  /* Apple Floating Bottom Stage Controller Pill & Human Voice-Over Narrator */
  function initAppleStageDock() {
    const dock = document.getElementById("apple-stage-dock");
    const captionEl = document.getElementById("stage-dock-caption");
    const dotBtns = document.querySelectorAll(".stage-dock-dot");
    const playBtn = document.getElementById("stage-dock-play-btn");
    const iconPause = document.getElementById("dock-icon-pause");
    const iconPlay = document.getElementById("dock-icon-play");
    const voiceLabel = document.getElementById("dock-voice-label");
    const progressCircle = document.getElementById("dock-voice-progress-circle");
    const inspectBtn = document.getElementById("stage-dock-inspect-btn");

    const closerListenBtn = document.getElementById("closer-look-listen-btn");
    const closerListenPlay = document.getElementById("closer-icon-play");
    const closerListenPause = document.getElementById("closer-icon-pause");
    const closerListenLabel = document.getElementById("closer-listen-label");
    if (!dock) return;

    const RING_CIRCUMFERENCE = 56.55;

    const stageConfigs = [
      {
        id: "about",
        label: "01 / 04  PROFILE",
        projectId: "agent-tracer",
        audioSrc: "audio/stage-profile-google.mp3?v=20261011-50",
        durationSec: 29.08,
        speechText:
          "About Elias Lim, Chapter 1: Google Cloud and AI. At Google in Singapore, I architect secure AI systems on Cloud Run and the Gemini platform, built the native Antigravity Agent Tracer visualiser and 200k context harness, and led technical enablement buildathons training over 4,000 engineers and students across NTU, GovTech, DBS, and A-STAR.",
      },
      /* [BUILDER STAGE HIDDEN: UNCOMMENT THIS ENTRY AND RE-INDEX TO RESTORE SEPARATE BUILDER STAGE]
      {
        id: "hero-stage",
        label: "02 / 05  BUILDER",
        projectId: "agent-tracer",
        audioSrc: "audio/stage-builder.mp3?v=20261007-24",
        durationSec: 28.2,
        speechText:
          "Elias Lim. Cloud and AI engineer at Google Singapore, experienced in secure cloud architecture, Go and Python backend systems, applied machine learning, and autonomous agent tooling. Featured highlights include real-time multi-agent observability with Antigravity Agent Tracer, 95.2 percent conformal coverage on battery State-of-Health analytics, and a 36-check evaluation harness for enterprise meeting dossiers.",
      },
      */
      /* [JUMPGATE HIDDEN: UNCOMMENT THIS STAGE AND RE-INDEX TO RE-ENABLE STAGE: JUMPGATE]
      {
        id: "showcase-jumpgate",
        label: "03 / 06  JUMPGATE",
        projectId: "jumpgate-agentic-lz",
        audioSrc: "audio/stage-jumpgate.mp3?v=20261011-50",
        durationSec: 32.2,
        speechText:
          "Stage 3: Jumpgate Zero-Trust AI Landing Zone and 14-Step Vending Machine Agent. Co-architected at Google Cloud Singapore, Jumpgate provisions an IM8-compliant Dual-VPC landing zone with Cloud Armor WAF, Secure Web Proxy L7 inspection, and Private Service Connect to the Gemini platform in under three minutes, passing all 14 Ingress and 18 Egress security checks and driving 1.96 million dollars in realised public sector recurring revenue.",
      },
      */
      {
        id: "showcase-agent-tracer",
        label: "02 / 04  TRACER",
        projectId: "agent-tracer",
        audioSrc: "audio/stage-tracer.mp3?v=20261023-62",
        durationSec: 22.8,
        speechText:
          "Stage 2: Antigravity Agent Tracer and Harness. Visualise every step an AI agent takes in real time, from user prompt and LLM planning to Model Context Protocol tool execution and subagent delegation, paired with a two-by-two workspace that monitors 200,000-token context window saturation and automatic compaction.",
      },
      {
        id: "showcase-meeting-prep",
        label: "03 / 04  DOSSIER",
        projectId: "meeting-prep-agent",
        audioSrc: "audio/stage-dossier.mp3?v=20261023-62",
        durationSec: 23.32,
        speechText:
          "Stage 3: Smart Meeting Prep and Dossier Agent. A two-stage scheduled agent that synthesises Calendar, Gmail, Chat, Drive, and People Directory context into cited one-page briefings at 6 PM the day before and one hour prior to every meeting, verified by a five-scenario, 36-check hallucination linter with zero fabricated links.",
      },
      {
        id: "showcase-uq-xai",
        label: "04 / 04  RESEARCH",
        projectId: "uq-xai-battery",
        audioSrc: "audio/stage-research.mp3?v=20261023-62",
        durationSec: 30.52,
        speechText:
          "Stage 4: Uncertainty and Explainable AI for Battery Analytics. Published as a first-author paper in IEEE Xplore, this unified deep learning framework quantifies both model and data uncertainty via Adaptive Conformal Inference, achieving 95.2 percent empirical prediction interval coverage and 0.012 expected calibration error across McMaster and Oxford degradation datasets, paired with SHAP and LIME feature attributions.",
      },
    ];

    const aboutChapterAudio = {
      google: {
        audioSrc: "audio/stage-profile-google.mp3?v=20261011-50",
        durationSec: 29.08,
        speechText: stageConfigs[0].speechText,
      },
      grab: {
        audioSrc: "audio/stage-profile-grab.mp3?v=20261007-24",
        durationSec: 19.92,
        speechText:
          "About Elias Lim, Chapter 2: Backend Systems at Grab. At Grab in Singapore, I engineered scalable Golang backend microservices for real-time fraud detection across petabyte-scale data infrastructure, implementing dynamic runtime feature flags, rate limiting controls, and high-coverage unit test suites.",
      },
      astar: {
        audioSrc: "audio/stage-profile-astar.mp3?v=20261007-24",
        durationSec: 24.52,
        speechText:
          "About Elias Lim, Chapter 3: AI Research at A-STAR. As an AI Research Intern at A-STAR in Singapore, I designed a unified deep learning framework that quantifies both data and model uncertainty alongside SHAP and LIME attributions for battery State-of-Health estimation, published as a first-author paper at APSIPA ASC 2025 in IEEE Xplore.",
      },
      beyond: {
        audioSrc: "audio/stage-profile-beyond.mp3?v=20261007-24",
        durationSec: 29.4,
        speechText:
          "About Elias Lim, Chapter 4: Glasgow, SIT, and Life Outside Code. I graduated with a Bachelor of Science with Honours in Computer Science, Second Upper Class, from the University of Glasgow and Singapore Institute of Technology, winning awards at NUS LifeHack, AI Singapore, and DSTA BrainHack. Away from the terminal, you will find me playing basketball, on the pickleball court, or thrifting for vintage pieces.",
      },
    };

    const projectAudioMap = {
      "jumpgate-agentic-lz": {
        audioSrc: "audio/stage-jumpgate.mp3?v=20261011-50",
        durationSec: 32.2,
        speechText:
          "Stage 3: Jumpgate Zero-Trust AI Landing Zone and 14-Step Vending Machine Agent. Co-architected at Google Cloud Singapore, Jumpgate provisions an IM8-compliant Dual-VPC landing zone with Cloud Armor WAF, Secure Web Proxy L7 inspection, and Private Service Connect to the Gemini platform in under three minutes, passing all 14 Ingress and 18 Egress security checks and driving 1.96 million dollars in realised public sector recurring revenue.",
      },
      "agent-tracer": {
        audioSrc: stageConfigs[1].audioSrc,
        durationSec: stageConfigs[1].durationSec,
        speechText: stageConfigs[1].speechText,
      },
      "antigravity-harness": {
        audioSrc: stageConfigs[1].audioSrc,
        durationSec: stageConfigs[1].durationSec,
        speechText: stageConfigs[1].speechText,
      },
      "meeting-prep-agent": {
        audioSrc: stageConfigs[2].audioSrc,
        durationSec: stageConfigs[2].durationSec,
        speechText: stageConfigs[2].speechText,
      },
      "uq-xai-battery": {
        audioSrc: stageConfigs[3].audioSrc,
        durationSec: stageConfigs[3].durationSec,
        speechText: stageConfigs[3].speechText,
      },
    };

    let activeStageIdx = 0;
    let isNarrating = false;
    let hasActiveTrack = false;
    let currentTrackKey = "";
    let currentTrackDurationHint = 29.08;
    let lastTabInteractionTs = 0;
    let isAudioAutoAdvancing = false;
    let autoScrollLockTimer = null;
    let isScrubbing = false;
    const audioPlayer = new Audio();
    audioPlayer.preload = "none";
    const preloadedSet = new Set();

    function preloadAudioUrl(url) {
      if (!url || preloadedSet.has(url)) return;
      preloadedSet.add(url);
      try {
        const pre = new Audio();
        pre.preload = "auto";
        pre.src = url;
      } catch (_) {}
    }

    function setRingProgress(fraction) {
      if (!progressCircle) return;
      const clamped = Math.min(Math.max(Number(fraction) || 0, 0), 1);
      const offset = RING_CIRCUMFERENCE * (1 - clamped);
      progressCircle.style.strokeDashoffset = offset.toFixed(2);
    }

    function formatAudioTime(seconds) {
      const s = Math.max(0, Math.floor(Number(seconds) || 0));
      const mins = Math.floor(s / 60);
      const secs = s % 60;
      return `${mins}:${String(secs).padStart(2, "0")}`;
    }

    function getEffectiveDuration() {
      if (Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
        return audioPlayer.duration;
      }
      return currentTrackDurationHint > 0 ? currentTrackDurationHint : 25;
    }

    function getActiveAboutChapterKey() {
      const activeTab = document.querySelector("#about [data-about-tab].active");
      return activeTab ? activeTab.getAttribute("data-about-tab") || "google" : "google";
    }

    function getTargetVoicePayload() {
      const cfg = stageConfigs[activeStageIdx] || stageConfigs[0];
      if (cfg.id === "about") {
        const chapKey = getActiveAboutChapterKey();
        const chap = aboutChapterAudio[chapKey] || aboutChapterAudio.google;
        return {
          key: `profile-${chapKey}`,
          audioSrc: chap.audioSrc,
          durationSec: chap.durationSec,
          speechText: chap.speechText,
        };
      }
      return {
        key: cfg.id,
        audioSrc: cfg.audioSrc,
        durationSec: cfg.durationSec,
        speechText: cfg.speechText,
      };
    }

    const teleprompterEl = document.getElementById("stage-dock-teleprompter");
    const teleprompterTextEl = document.getElementById("teleprompter-text");
    const teleprompterCloseBtn = document.getElementById("teleprompter-close-btn");
    const scrubberEl = document.getElementById("stage-dock-scrubber");
    const scrubberCurrentEl = document.getElementById("scrubber-time-current");
    const scrubberTotalEl = document.getElementById("scrubber-time-total");
    const speedBtn = document.getElementById("stage-dock-speed-btn");
    const speedRates = [1.0, 1.25, 1.5];
    let currentSpeedIdx = 0;
    let currentSentences = [];

    function splitIntoSentences(text) {
      if (!text) return [];
      const parts = text
        .split(/(?<=[.!?])\s+/)
        .map((s) => s.trim())
        .filter(Boolean);
      return parts.length > 0 ? parts : [text.trim()];
    }

    function updateTeleprompterProgress(progressRatio) {
      if (!teleprompterTextEl || currentSentences.length === 0) return;
      const clamped = Math.max(0, Math.min(0.999, Number(progressRatio) || 0));
      const idx = Math.min(
        currentSentences.length - 1,
        Math.floor(clamped * currentSentences.length)
      );
      teleprompterTextEl.textContent = currentSentences[idx];
    }

    function updateScrubberUi(currentTimeSec, totalDurationSec, skipSliderValue) {
      const dur = Math.max(0.1, Number(totalDurationSec) || getEffectiveDuration());
      const cur = Math.min(Math.max(0, Number(currentTimeSec) || 0), dur);
      const ratio = Math.min(Math.max(cur / dur, 0), 1);
      const pct = (ratio * 100).toFixed(1);
      if (scrubberCurrentEl) scrubberCurrentEl.textContent = formatAudioTime(cur);
      if (scrubberTotalEl) scrubberTotalEl.textContent = formatAudioTime(dur);
      if (scrubberEl) {
        scrubberEl.style.setProperty("--scrubber-pct", `${pct}%`);
        if (!skipSliderValue && !isScrubbing) {
          scrubberEl.value = String(Math.round(ratio * 1000));
        }
      }
    }

    function applyScrubPosition(sliderVal, commitToAudio) {
      const ratio = Math.min(Math.max((Number(sliderVal) || 0) / 1000, 0), 0.998);
      const dur = getEffectiveDuration();
      const targetTime = ratio * dur;
      updateScrubberUi(targetTime, dur, true);
      setRingProgress(ratio);
      updateTeleprompterProgress(ratio);
      const remSec = Math.max(0, Math.ceil(dur - targetTime));
      updateDotFillBars(ratio * 100, remSec);
      if (commitToAudio && audioPlayer.src) {
        try {
          audioPlayer.currentTime = targetTime;
        } catch (_) {}
      }
    }

    if (scrubberEl) {
      scrubberEl.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        isScrubbing = true;
        scrubberEl.classList.add("is-dragging");
      });
      scrubberEl.addEventListener("input", (e) => {
        e.stopPropagation();
        applyScrubPosition(scrubberEl.value, true);
      });
      scrubberEl.addEventListener("change", (e) => {
        e.stopPropagation();
        isScrubbing = false;
        scrubberEl.classList.remove("is-dragging");
        applyScrubPosition(scrubberEl.value, true);
      });
      window.addEventListener(
        "pointerup",
        () => {
          if (isScrubbing) {
            isScrubbing = false;
            scrubberEl.classList.remove("is-dragging");
          }
        },
        { passive: true }
      );
    }

    if (teleprompterCloseBtn) {
      teleprompterCloseBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        stopAllNarration();
      });
    }

    if (speedBtn) {
      speedBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        currentSpeedIdx = (currentSpeedIdx + 1) % speedRates.length;
        const rate = speedRates[currentSpeedIdx];
        audioPlayer.playbackRate = rate;
        speedBtn.textContent = `${rate}x`;
      });
    }

    function setVoiceUiState(speaking, keepTeleprompterVisible) {
      isNarrating = speaking;
      const showTeleprompter = Boolean(speaking || keepTeleprompterVisible);
      hasActiveTrack = showTeleprompter;
      dock.classList.toggle("is-narrating-active", showTeleprompter);
      if (!showTeleprompter) {
        setRingProgress(0);
        updateScrubberUi(0, getEffectiveDuration());
      }
      if (teleprompterEl) {
        teleprompterEl.classList.toggle("is-visible", showTeleprompter);
        teleprompterEl.classList.toggle("is-paused", !speaking && showTeleprompter);
      }
      if (playBtn) {
        playBtn.classList.toggle("is-speaking", speaking);
        playBtn.setAttribute("aria-pressed", speaking ? "true" : "false");
        playBtn.setAttribute(
          "aria-label",
          speaking
            ? "Pause voice-over narration (Shortcut: V)"
            : "Play voice-over narration for active section (Shortcut: V)"
        );
      }
      if (iconPlay) iconPlay.style.display = speaking ? "none" : "block";
      if (iconPause) iconPause.style.display = speaking ? "block" : "none";
      if (voiceLabel) voiceLabel.textContent = speaking ? "Pause" : "Listen";

      if (closerListenBtn) {
        closerListenBtn.classList.toggle("is-speaking", speaking);
        closerListenBtn.setAttribute("aria-pressed", speaking ? "true" : "false");
      }
      if (closerListenPlay) closerListenPlay.style.display = speaking ? "none" : "block";
      if (closerListenPause) closerListenPause.style.display = speaking ? "block" : "none";
      if (closerListenLabel) closerListenLabel.textContent = speaking ? "Pause" : "Listen";
    }

    function pauseNarration() {
      try {
        audioPlayer.pause();
      } catch (_) {}
      setVoiceUiState(false, true);
    }

    function stopAllNarration() {
      try {
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
      } catch (_) {}
      setVoiceUiState(false, false);
    }

    function playPayload(payload, forceRestart) {
      if (!payload || !payload.audioSrc) {
        stopAllNarration();
        return;
      }

      currentTrackDurationHint = Number(payload.durationSec) || 25;
      currentSentences = splitIntoSentences(payload.speechText || "");

      if (!forceRestart && currentTrackKey === payload.key && audioPlayer.src) {
        const dur = getEffectiveDuration();
        if (audioPlayer.ended || audioPlayer.currentTime >= dur - 0.15) {
          audioPlayer.currentTime = 0;
        }
        const resumeRatio = dur > 0 ? audioPlayer.currentTime / dur : 0;
        setRingProgress(resumeRatio);
        updateTeleprompterProgress(resumeRatio);
        updateScrubberUi(audioPlayer.currentTime, dur);
        audioPlayer.playbackRate = speedRates[currentSpeedIdx];
        setVoiceUiState(true, true);
        audioPlayer.play().catch(() => {
          /* Keep teleprompter and scrubber active even if synthetic click autoplay is restricted */
        });
        return;
      }

      currentTrackKey = payload.key;
      audioPlayer.src = payload.audioSrc;
      audioPlayer.currentTime = 0;
      audioPlayer.playbackRate = speedRates[currentSpeedIdx];
      setRingProgress(0);
      updateTeleprompterProgress(0);
      updateScrubberUi(0, currentTrackDurationHint);
      setVoiceUiState(true, true);
      audioPlayer.play().catch(() => {
        /* Keep teleprompter and scrubber active even if synthetic click autoplay is restricted */
      });
    }

    function startOrSwitchNarration(forceRestart) {
      playPayload(getTargetVoicePayload(), forceRestart);
    }

    stopSharedNarrationFn = stopAllNarration;
    playProjectNarrationFn = (proj) => {
      if (!proj) return;
      const mapped = projectAudioMap[proj.id];
      if (!mapped || !mapped.audioSrc) {
        stopAllNarration();
        return;
      }
      playPayload(
        {
          key: `modal-${proj.id}`,
          audioSrc: mapped.audioSrc,
          durationSec: mapped.durationSec,
          speechText: mapped.speechText,
        },
        true
      );
    };

    audioPlayer.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
        updateScrubberUi(audioPlayer.currentTime, audioPlayer.duration);
      }
    });

    audioPlayer.addEventListener("timeupdate", () => {
      if ((isNarrating || hasActiveTrack) && !isScrubbing) {
        const dur = getEffectiveDuration();
        if (dur > 0) {
          const ratio = Math.min(Math.max(audioPlayer.currentTime / dur, 0), 1);
          setRingProgress(ratio);
          updateTeleprompterProgress(ratio);
          updateScrubberUi(audioPlayer.currentTime, dur);
          const remSec = Math.max(0, Math.ceil(dur - audioPlayer.currentTime));
          updateDotFillBars(ratio * 100, remSec);
          if (ratio > 0.72 && stageConfigs[activeStageIdx + 1]?.audioSrc) {
            preloadAudioUrl(stageConfigs[activeStageIdx + 1].audioSrc);
          }
        }
      }
    });

    function setActiveStageUi(idx, isBelowStages) {
      activeStageIdx = idx;
      if (captionEl && stageConfigs[idx]) {
        captionEl.textContent =
          isBelowStages && !isNarrating && !hasActiveTrack
            ? "TOP OF STAGES"
            : stageConfigs[idx].label;
      }
      dotBtns.forEach((btn, i) => {
        const isAct = i === idx;
        btn.classList.toggle("active", isAct);
        btn.setAttribute("aria-selected", isAct ? "true" : "false");
      });
    }

    function scrollToStageIndex(targetIdx, forcePlayAudio) {
      const clampedIdx = Math.max(0, Math.min(stageConfigs.length - 1, targetIdx));
      const targetCfg = stageConfigs[clampedIdx];
      const targetEl = targetCfg ? document.getElementById(targetCfg.id) : null;
      if (!targetCfg || !targetEl) return;

      const shouldNarrate = Boolean(forcePlayAudio || isNarrating);
      isAutoScrolling = true;
      isAudioAutoAdvancing = true;
      if (autoScrollLockTimer) clearTimeout(autoScrollLockTimer);
      setActiveStageUi(clampedIdx, false);
      resetStageReadTimer(false);
      targetEl.scrollIntoView({ behavior: "smooth" });

      if (shouldNarrate) {
        playPayload(getTargetVoicePayload(), true);
      } else if (hasActiveTrack) {
        stopAllNarration();
      }

      autoScrollLockTimer = setTimeout(() => {
        isAutoScrolling = false;
        isAudioAutoAdvancing = false;
        lastTickTs = performance.now();
      }, 950);
    }

    audioPlayer.addEventListener("ended", () => {
      const closerOpen = document
        .getElementById("closer-look-backdrop")
        ?.classList.contains("is-open");
      if (closerOpen || currentTrackKey.startsWith("modal-")) {
        stopAllNarration();
        return;
      }
      if (activeStageIdx < stageConfigs.length - 1) {
        scrollToStageIndex(activeStageIdx + 1, true);
        return;
      }
      stopAllNarration();
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    });

    let stageScrollTicking = false;
    const stageReadCache = new Map();

    function updateStageDockOnScroll() {
      const vh = window.innerHeight || 800;
      const projectsSection = document.getElementById("projects");
      const footerEl = document.querySelector(".site-footer");
      let isBelowStages = false;
      if (projectsSection) {
        const projRect = projectsSection.getBoundingClientRect();
        isBelowStages = projRect.top < vh * 0.45;
        dock.classList.toggle("is-compact", isBelowStages);
      }
      const introEl = document.getElementById("iphone-intro");
      const introActive =
        introEl && introEl.getBoundingClientRect().bottom > vh * 0.48;
      if (footerEl || introEl) {
        const footerHidden =
          footerEl && footerEl.getBoundingClientRect().top < vh - 20;
        const shouldHide =
          (Boolean(introActive) || Boolean(footerHidden)) &&
          !isNarrating &&
          !hasActiveTrack;
        dock.classList.toggle("is-hidden", shouldHide);
      }

      if (isAutoScrolling || isAudioAutoAdvancing) {
        stageScrollTicking = false;
        return;
      }

      let bestIdx = 0;
      let bestDist = Infinity;
      stageConfigs.forEach((cfg, idx) => {
        const el = document.getElementById(cfg.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerDist = Math.abs(rect.top + rect.height * 0.45 - vh * 0.5);
        if (centerDist < bestDist) {
          bestDist = centerDist;
          bestIdx = idx;
        }
      });

      const prevIdx = activeStageIdx;
      setActiveStageUi(bestIdx, isBelowStages);

      if (prevIdx !== bestIdx) {
        resetStageReadTimer(false);
        const recentTabClick = performance.now() - lastTabInteractionTs < 650;
        if (isNarrating && !isAudioAutoAdvancing && !recentTabClick) {
          startOrSwitchNarration(true);
        } else if (!isNarrating && hasActiveTrack) {
          stopAllNarration();
        }
      }
      stageScrollTicking = false;
    }

    /* Estimate reading time of visible prose on the active stage + 10s buffer */
    const WORDS_PER_SECOND = 3.8; /* ~228 WPM average reading speed */
    const EXTRA_BUFFER_SECONDS = 10;
    let stageElapsedMs = 0;
    let lastTickTs = performance.now();
    let isAutoScrolling = false;
    let stageInteractionPaused = false;
    let currentReadEstimate = {
      wordCount: 100,
      readingSeconds: 26,
      totalSeconds: 36,
      durationMs: 36000,
    };

    function estimateStageReadDuration(stageId, forceRefresh) {
      if (!forceRefresh && stageReadCache.has(stageId)) {
        return stageReadCache.get(stageId);
      }
      const stageEl = document.getElementById(stageId);
      if (!stageEl) {
        return {
          wordCount: 100,
          readingSeconds: 26,
          totalSeconds: 36,
          durationMs: 36000,
        };
      }
      const readableNodes = stageEl.querySelectorAll(
        ".hero-copy, .about-live-story, .about-mini-bento, .bezel-top-bar, .pane-header, .telemetry-metrics, .sandbox-bar"
      );
      let combinedText = "";
      if (readableNodes.length > 0) {
        readableNodes.forEach((node) => {
          combinedText += ` ${node.textContent || ""}`;
        });
      } else {
        combinedText = stageEl.textContent || "";
      }
      const words = combinedText.trim().split(/\s+/).filter(Boolean).length;
      const readingSeconds = Math.max(8, Math.round(words / WORDS_PER_SECOND));
      const totalSeconds = readingSeconds + EXTRA_BUFFER_SECONDS;
      const est = {
        wordCount: words,
        readingSeconds,
        totalSeconds,
        durationMs: totalSeconds * 1000,
      };
      stageReadCache.set(stageId, est);
      return est;
    }

    function updateDotFillBars(progressPct, remainingSec) {
      dotBtns.forEach((btn, i) => {
        const fillEl = btn.querySelector(".stage-dot-fill");
        if (!fillEl) return;
        if (i === activeStageIdx) {
          fillEl.style.width = `${progressPct.toFixed(1)}%`;
          btn.setAttribute(
            "title",
            stageInteractionPaused
              ? `${stageConfigs[i]?.label || ""} (Auto-advance paused while interacting with stage)`
              : `${stageConfigs[i]?.label || ""}, Est. ${currentReadEstimate.readingSeconds}s read + 10s (${remainingSec}s to next stage)`
          );
        } else {
          fillEl.style.width = "0%";
        }
      });
    }

    function resetStageReadTimer(forceRefresh) {
      stageElapsedMs = 0;
      stageInteractionPaused = false;
      lastTickTs = performance.now();
      const cfg = stageConfigs[activeStageIdx] || stageConfigs[0];
      currentReadEstimate = estimateStageReadDuration(cfg.id, Boolean(forceRefresh));
      updateDotFillBars(0, currentReadEstimate.totalSeconds);
    }

    function pauseStageTimerForInteraction() {
      stageInteractionPaused = true;
      stageElapsedMs = 0;
      lastTickTs = performance.now();
      updateDotFillBars(0, currentReadEstimate.totalSeconds);
    }

    function advanceToNextStageOnBarFull() {
      if (isAutoScrolling || stageInteractionPaused) return;
      const nextStageCfg = stageConfigs[activeStageIdx + 1];
      const nextTargetEl = nextStageCfg
        ? document.getElementById(nextStageCfg.id)
        : document.getElementById("projects");
      if (!nextTargetEl) return;

      isAutoScrolling = true;
      nextTargetEl.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        isAutoScrolling = false;
        lastTickTs = performance.now();
      }, 950);
    }

    function isUserEngagedInStageOrSandbox() {
      if (stageInteractionPaused) return true;
      const activeCfg = stageConfigs[activeStageIdx];
      if (activeCfg) {
        const activeStageEl = document.getElementById(activeCfg.id);
        if (activeStageEl) {
          const rect = activeStageEl.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          if (rect.bottom < vh * 0.35 || rect.top > vh * 0.75) {
            return true;
          }
        }
      }
      if (
        activeCfg?.id === "showcase-agent-tracer" &&
        document.querySelector('#showcase-agent-tracer [data-tracer-tab="sandbox"].active')
      ) {
        return true;
      }
      const activeEl = document.activeElement;
      if (
        activeEl &&
        typeof activeEl.closest === "function" &&
        activeEl.closest(".hardware-deck, .stage-deck, #apple-stage-dock, #journey")
      ) {
        return true;
      }
      if (
        document.querySelector(
          ".hardware-deck:hover, .stage-deck:hover, #apple-stage-dock:hover, #journey:hover, #highlights-section:hover"
        )
      ) {
        return true;
      }
      return false;
    }

    setInterval(() => {
      if (document.hidden) return;
      const now = performance.now();
      const cmdOpen = document.getElementById("cmd-backdrop")?.classList.contains("is-open");
      const closerOpen = document
        .getElementById("closer-look-backdrop")
        ?.classList.contains("is-open");
      const dockHidden = dock.classList.contains("is-hidden");

      if (
        document.hidden ||
        dockHidden ||
        cmdOpen ||
        closerOpen ||
        isAutoScrolling ||
        isUserEngagedInStageOrSandbox()
      ) {
        lastTickTs = now;
        return;
      }

      const deltaMs = Math.min(Math.max(now - lastTickTs, 0), 500);
      lastTickTs = now;
      stageElapsedMs += deltaMs;

      let effectiveDurationMs = currentReadEstimate.durationMs;
      if (isNarrating || hasActiveTrack) {
        return;
      }

      const pct = Math.min(100, (stageElapsedMs / effectiveDurationMs) * 100);
      const remainingSec = Math.max(
        0,
        Math.ceil((effectiveDurationMs - stageElapsedMs) / 1000)
      );
      updateDotFillBars(pct, remainingSec);

      if (stageElapsedMs >= effectiveDurationMs) {
        stageElapsedMs = 0;
        advanceToNextStageOnBarFull();
      }
    }, 100);

    dotBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-dock-idx") || 0);
        scrollToStageIndex(idx, false);
      });
    });

    const dockPrevBtn = document.getElementById("stage-dock-prev-btn");
    const dockNextBtn = document.getElementById("stage-dock-next-btn");
    if (dockPrevBtn) {
      dockPrevBtn.addEventListener("click", () => {
        if (dock.classList.contains("is-compact")) {
          scrollToStageIndex(0, false);
          return;
        }
        const prevIdx = (activeStageIdx - 1 + stageConfigs.length) % stageConfigs.length;
        scrollToStageIndex(prevIdx, false);
      });
    }
    if (captionEl) {
      captionEl.addEventListener("click", () => {
        if (dock.classList.contains("is-compact")) {
          scrollToStageIndex(0, false);
        }
      });
    }
    if (dockNextBtn) {
      dockNextBtn.addEventListener("click", () => {
        if (activeStageIdx < stageConfigs.length - 1) {
          scrollToStageIndex(activeStageIdx + 1, false);
        } else {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    }

    document
      .querySelectorAll(
        "#about [data-about-tab], #about [data-about-card], [data-tracer-tab], [data-prep-tab], [data-uq-tab], [data-fjg-btn], [data-fstep-btn], [data-fturn-btn], [data-fprep-btn], [data-fci-btn], .about-next-tab-btn"
      )
      .forEach((el) => {
        el.addEventListener("click", () => {
          lastTabInteractionTs = performance.now();
          if (!isNarrating) {
            pauseStageTimerForInteraction();
          }
        });
      });

    ["pointerdown", "click", "keydown", "wheel", "touchstart"].forEach((evtName) => {
      document.addEventListener(
        evtName,
        (e) => {
          if (
            e.target &&
            typeof e.target.closest === "function" &&
            e.target.closest(".hardware-deck, .stage-deck")
          ) {
            pauseStageTimerForInteraction();
          }
        },
        { capture: true, passive: true }
      );
    });

    window.addEventListener("blur", () => {
      requestAnimationFrame(() => {
        const activeEl = document.activeElement;
        if (
          activeEl &&
          activeEl.tagName === "IFRAME" &&
          typeof activeEl.closest === "function" &&
          activeEl.closest(".hardware-deck, .stage-deck")
        ) {
          pauseStageTimerForInteraction();
        }
      });
    });

    function bindSandboxIframeActivity(iframeEl) {
      if (!iframeEl) return;
      const attachInner = () => {
        try {
          const win = iframeEl.contentWindow;
          const doc = iframeEl.contentDocument || win?.document;
          const target = win || doc;
          if (!target || target.__stageTimerBound) return;
          target.__stageTimerBound = true;
          ["pointerdown", "click", "keydown", "wheel", "touchstart", "mousemove"].forEach((evtName) => {
            target.addEventListener(
              evtName,
              () => {
                pauseStageTimerForInteraction();
              },
              { capture: true, passive: true }
            );
          });
        } catch (_err) {
          /* Ignore cross-origin frame access if any */
        }
      };
      iframeEl.addEventListener("load", attachInner);
      attachInner();
    }

    document
      .querySelectorAll("#tracer-embedded-iframe, #prep-embedded-iframe, #uq-embedded-iframe")
      .forEach(bindSandboxIframeActivity);

    if (playBtn) {
      playBtn.addEventListener("mouseenter", () => {
        const payload = getTargetVoicePayload();
        if (payload?.audioSrc) preloadAudioUrl(payload.audioSrc);
      });
      playBtn.addEventListener("focus", () => {
        const payload = getTargetVoicePayload();
        if (payload?.audioSrc) preloadAudioUrl(payload.audioSrc);
      });
      playBtn.addEventListener("click", () => {
        if (isNarrating) {
          pauseNarration();
        } else {
          startOrSwitchNarration(false);
        }
      });
    }

    if (inspectBtn) {
      inspectBtn.addEventListener("click", () => {
        const cfg = stageConfigs[activeStageIdx] || stageConfigs[0];
        openCloserLookModal(cfg.projectId, inspectBtn);
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!isAutoScrolling) {
          stageElapsedMs = 0;
          lastTickTs = performance.now();
        }
        if (!stageScrollTicking) {
          requestAnimationFrame(updateStageDockOnScroll);
          stageScrollTicking = true;
        }
      },
      { passive: true }
    );
    updateStageDockOnScroll();
    resetStageReadTimer(true);
  }

  /* Apple Bento Specs, Before/After Comparison, Skill Chips, Deep-Linking & Keyboard Nav */
  function initBentoSpecsAndSkillFilters() {
    const compareBtns = document.querySelectorAll("[data-compare-mode]");
    const bentoSpecComparison = {
      /* [JUMPGATE HIDDEN: UNCOMMENT ORIGINAL BENTO SPEC VALUES TO RE-ENABLE JUMPGATE] */
      after: [
        {
          statId: "bento-stat-1",
          deltaId: "bento-delta-1",
          capId: "bento-cap-1",
          stat: "200k",
          delta: "Live Visual Timeline",
          cap: "Live step-by-step agent visualiser and 200k token memory bar inside Antigravity Harness.",
        },
        {
          statId: "bento-stat-2",
          deltaId: "bento-delta-2",
          capId: "bento-cap-2",
          stat: "4,000+",
          delta: "4 Partner Institutions",
          cap: "Engineers and students trained in hands-on cloud and AI workshops across GovTech, DBS, NTU, and A*STAR.",
        },
        {
          statId: "bento-stat-3",
          deltaId: "bento-delta-3",
          capId: "bento-cap-3",
          stat: "100%",
          delta: "36 Quality Checks",
          cap: "Automated fact checks verifying every document link and speaker role before sending meeting briefings.",
        },
        {
          statId: "bento-stat-4",
          deltaId: "bento-delta-4",
          capId: "bento-cap-4",
          stat: "95.2%",
          delta: "Verified Error Range",
          cap: "Verified confidence range for deep learning battery health predictions published in IEEE Xplore.",
        },
      ],
      before: [
        {
          statId: "bento-stat-1",
          deltaId: "bento-delta-1",
          capId: "bento-cap-1",
          stat: "Blind Logs",
          delta: "Raw Text Only",
          cap: "Scrolling through thousands of raw terminal lines with zero visual step flow or memory warnings.",
        },
        {
          statId: "bento-stat-2",
          deltaId: "bento-delta-2",
          capId: "bento-cap-2",
          stat: "Manual Setup",
          delta: "Unstructured Docs",
          cap: "Scattered code folders and hours of manual cloud setup before guided hands-on workshop templates.",
        },
        {
          statId: "bento-stat-3",
          deltaId: "bento-delta-3",
          capId: "bento-cap-3",
          stat: "0 Checks",
          delta: "Unverified Text",
          cap: "One-shot AI summaries that could invent broken document links or send duplicate meeting alerts.",
        },
        {
          statId: "bento-stat-4",
          deltaId: "bento-delta-4",
          capId: "bento-cap-4",
          stat: "Single Guess",
          delta: "No Error Bounds",
          cap: "Standard neural networks outputting a single number with no confidence range or explanation of why.",
        },
      ],
    };

    if (compareBtns.length > 0) {
      compareBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.getAttribute("data-compare-mode") || "after";
          const items = bentoSpecComparison[mode] || bentoSpecComparison.after;
          compareBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", active ? "true" : "false");
          });
          document.querySelectorAll(".bento-spec-tile").forEach((tile) => {
            tile.classList.toggle("is-legacy-mode", mode === "before");
          });
          items.forEach((item) => {
            const sEl = document.getElementById(item.statId);
            const dEl = document.getElementById(item.deltaId);
            const cEl = document.getElementById(item.capId);
            if (sEl) sEl.textContent = item.stat;
            if (dEl) dEl.textContent = item.delta;
            if (cEl) cEl.textContent = item.cap;
          });
        });
      });
    }

    const bentoTiles = document.querySelectorAll("[data-bento-target]");
    bentoTiles.forEach((tile) => {
      tile.addEventListener("click", () => {
        const target = tile.getAttribute("data-bento-target") || "";
        applyDeepLinkHash(target, true);
      });
    });

    const skillChips = document.querySelectorAll(".skill-chip[data-skill-cat]");
    skillChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const cat = chip.getAttribute("data-skill-cat") || "all";
        const query = (chip.getAttribute("data-skill-query") || "").toLowerCase();
        const terms = query
          .split("|")
          .map((t) => t.trim())
          .filter(Boolean);

        skillChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        setFilterCategory(cat, true);

        const projectsSection = document.getElementById("projects");
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: "smooth" });
        }

        requestAnimationFrame(() => {
          const cards = document.querySelectorAll(".project-card");
          cards.forEach((card) => {
            const text = (card.textContent || "").toLowerCase();
            const isMatched = terms.some((term) => {
              if (/^[a-z0-9]+$/.test(term) && term.length <= 3) {
                return new RegExp(`\\b${term}\\b`, "i").test(text);
              }
              return text.includes(term);
            });
            card.classList.toggle("is-skill-matched", isMatched);
          });
        });
      });
    });

    function applyDeepLinkHash(hashStr, shouldScroll) {
      const clean = (hashStr || "").replace(/^#/, "").trim();
      if (!clean) return;

      if (clean.startsWith("projects-")) {
        const cat = clean.replace("projects-", "");
        if (["all", "agentic", "fullstack", "ml"].includes(cat)) {
          setFilterCategory(cat);
          if (shouldScroll) {
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          }
        }
      } else if (clean.startsWith("about-")) {
        const chap = clean.replace("about-", "");
        if (!["google", "grab", "astar", "beyond"].includes(chap)) return;
        const tabBtn = document.querySelector(`[data-about-tab="${chap}"]`);
        if (tabBtn) {
          tabBtn.click();
          if (shouldScroll) {
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          }
        }
      } else if (clean.startsWith("inspect-")) {
        const pid = clean.replace("inspect-", "");
        openCloserLookModal(pid);
      } else {
        const targetEl = document.getElementById(clean);
        if (targetEl && shouldScroll) {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      }
    }

    /* Update URL hash when filter buttons or about chapter buttons are clicked */
    document.querySelectorAll(".filter-btn[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.getAttribute("data-filter") || "all";
        try {
          history.replaceState(null, "", `#projects-${f}`);
        } catch (_) {}
      });
    });

    document.querySelectorAll("[data-about-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = btn.getAttribute("data-about-tab") || "google";
        try {
          history.replaceState(null, "", `#about-${t}`);
        } catch (_) {}
      });
    });

    /* Keyboard navigation: V for voice-over, Left/Right for Closer Look modal & About chapters */
    window.addEventListener("keydown", (e) => {
      const cmdOpen = document.getElementById("cmd-backdrop")?.classList.contains("is-open");
      if (cmdOpen) return;

      const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
      const isTyping =
        (tag === "input" && e.target.type !== "range") ||
        tag === "textarea" ||
        (e.target && e.target.isContentEditable);

      const closerBackdrop = document.getElementById("closer-look-backdrop");
      const closerOpen = closerBackdrop?.classList.contains("is-open");

      if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "v") {
        e.preventDefault();
        if (closerOpen) {
          document.getElementById("closer-look-listen-btn")?.click();
        } else {
          document.getElementById("stage-dock-play-btn")?.click();
        }
        return;
      }

      if (closerOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeCloserLookModal();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          document.getElementById("closer-next-btn")?.click();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          document.getElementById("closer-prev-btn")?.click();
        }
        return;
      }

      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const aboutEl = document.getElementById("about");
        if (!aboutEl) return;
        const rect = aboutEl.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (rect.top < vh * 0.65 && rect.bottom > vh * 0.35) {
          const tabs = Array.from(document.querySelectorAll("[data-about-tab]"));
          const activeIdx = tabs.findIndex((t) => t.classList.contains("active"));
          if (tabs.length > 0 && activeIdx >= 0) {
            const delta = e.key === "ArrowRight" ? 1 : -1;
            const nextTab = tabs[(activeIdx + delta + tabs.length) % tabs.length];
            if (nextTab) nextTab.click();
          }
        }
      }
    });

    if (window.location.hash) {
      setTimeout(() => applyDeepLinkHash(window.location.hash, true), 120);
    }
    window.addEventListener("hashchange", () => applyDeepLinkHash(window.location.hash, true));
  }

  /* 1. Apple "Get the Highlights." Horizontal Snap Carousel */
  function initAppleHighlightsCarousel() {
    const track = document.getElementById("highlights-track");
    const prevBtn = document.getElementById("highlights-prev");
    const nextBtn = document.getElementById("highlights-next");
    const dots = Array.from(document.querySelectorAll("#highlights-dots .highlight-dot"));
    const cards = Array.from(document.querySelectorAll("#highlights-track .highlight-card"));
    if (!track || cards.length === 0) return;

    let activeIdx = 0;
    let isProgrammaticScroll = false;
    let programmaticTimer = null;
    let scrollTicking = false;

    function updateCardPerspectiveFocus(idx) {
      cards.forEach((card, i) => {
        card.classList.toggle("is-focused", i === idx);
        card.classList.toggle("is-receded-left", i < idx);
        card.classList.toggle("is-receded-right", i > idx);
      });
    }

    function setActiveDot(idx) {
      activeIdx = idx;
      dots.forEach((d, i) => {
        const isAct = i === idx;
        d.classList.toggle("active", isAct);
        d.setAttribute("aria-selected", isAct ? "true" : "false");
      });
      updateCardPerspectiveFocus(idx);
    }

    updateCardPerspectiveFocus(0);

    function scrollToCard(idx) {
      const clamped = (idx + cards.length) % cards.length;
      setActiveDot(clamped);

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const card = cards[clamped];
      const trackPadLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
      const desiredLeft =
        clamped === cards.length - 1
          ? maxScroll
          : card
            ? Math.round(card.offsetLeft - trackPadLeft)
            : 0;
      const targetLeft = Math.max(0, Math.min(maxScroll, desiredLeft));

      isProgrammaticScroll = true;
      if (programmaticTimer) clearTimeout(programmaticTimer);
      track.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      });
      programmaticTimer = setTimeout(() => {
        isProgrammaticScroll = false;
      }, 460);
    }

    const edgePrevBtn = document.getElementById("highlights-edge-prev");
    const edgeNextBtn = document.getElementById("highlights-edge-next");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => scrollToCard(activeIdx - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => scrollToCard(activeIdx + 1));
    }
    if (edgePrevBtn) {
      edgePrevBtn.addEventListener("click", () => scrollToCard(activeIdx - 1));
    }
    if (edgeNextBtn) {
      edgeNextBtn.addEventListener("click", () => scrollToCard(activeIdx + 1));
    }
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.getAttribute("data-highlight-idx") || 0);
        scrollToCard(idx);
      });
    });

    track.addEventListener(
      "scroll",
      () => {
        if (isProgrammaticScroll || scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
          scrollTicking = false;
          if (isProgrammaticScroll) return;
          const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
          if (track.scrollLeft <= 12) {
            if (activeIdx !== 0) setActiveDot(0);
            return;
          }
          if (track.scrollLeft >= maxScroll - 12) {
            if (activeIdx !== cards.length - 1) setActiveDot(cards.length - 1);
            return;
          }
          const trackPadLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
          let best = activeIdx;
          let bestDist = Infinity;
          cards.forEach((card, i) => {
            const dist = Math.abs(card.offsetLeft - trackPadLeft - track.scrollLeft);
            if (dist < bestDist) {
              bestDist = dist;
              best = i;
            }
          });
          if (best !== activeIdx) {
            setActiveDot(best);
          }
        });
      },
      { passive: true }
    );

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const targetSel = card.getAttribute("data-highlight-target");
        if (!targetSel) return;
        if (targetSel.startsWith("#inspect-")) {
          const pid = targetSel.replace("#inspect-", "");
          openCloserLookModal(pid, card);
          return;
        }
        if (targetSel.startsWith("#about-")) {
          const chap = targetSel.replace("#about-", "");
          const tabBtn = document.querySelector(`[data-about-tab="${chap}"]`);
          if (tabBtn) tabBtn.click();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          return;
        }
        const targetEl = document.querySelector(targetSel);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  /* 2. Smooth-Gliding macOS/iOS Segmented Pill & Browser Tab Strip Indicators */
  function initSlidingSegmentedControls() {
    const selectors = ["#bento-compare-bar"];
    const updaters = [];

    selectors.forEach((sel) => {
      const bar = document.querySelector(sel);
      if (!bar) return;
      bar.classList.add("has-sliding-pill");
      let pill = bar.querySelector(".seg-glide-pill");
      if (!pill) {
        pill = document.createElement("span");
        pill.className = "seg-glide-pill";
        pill.setAttribute("aria-hidden", "true");
        bar.prepend(pill);
      }

      const updatePill = () => {
        const activeBtn = bar.querySelector("button.active");
        if (!activeBtn) return;
        const x = activeBtn.offsetLeft;
        const y = activeBtn.offsetTop;
        const w = activeBtn.offsetWidth;
        const h = activeBtn.offsetHeight;
        if (w > 0 && h > 0) {
          pill.style.width = `${w}px`;
          pill.style.height = `${h}px`;
          pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          bar.classList.add("glide-ready");
        }
      };

      bar.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          requestAnimationFrame(updatePill);
        });
      });

      updaters.push(updatePill);
      requestAnimationFrame(updatePill);
      setTimeout(updatePill, 180);
    });

    // Gliding sapphire bar across all .browser-tab-strip bars (auto-synced via MutationObserver)
    document.querySelectorAll(".browser-tab-strip").forEach((strip) => {
      strip.classList.add("has-tab-glide");
      let barEl = strip.querySelector(".tab-glide-bar");
      if (!barEl) {
        barEl = document.createElement("span");
        barEl.className = "tab-glide-bar";
        barEl.setAttribute("aria-hidden", "true");
        strip.appendChild(barEl);
      }

      const updateTabBar = () => {
        const activeTab = strip.querySelector(".browser-tab.active");
        if (!activeTab) return;
        const w = activeTab.offsetWidth;
        const x = activeTab.offsetLeft;
        if (w > 0) {
          barEl.style.width = `${w}px`;
          barEl.style.transform = `translate3d(${x}px, 0, 0)`;
          strip.classList.add("tab-glide-ready");
        }
      };

      if ("MutationObserver" in window) {
        const mo = new MutationObserver(() => requestAnimationFrame(updateTabBar));
        mo.observe(strip, { attributes: true, attributeFilter: ["class"], subtree: true });
      }
      strip.addEventListener("click", () => requestAnimationFrame(updateTabBar));

      updaters.push(updateTabBar);
      requestAnimationFrame(updateTabBar);
      setTimeout(updateTabBar, 220);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => updaters.forEach((fn) => fn())).catch(() => {});
    }

    window.addEventListener(
      "resize",
      () => {
        updaters.forEach((fn) => fn());
      },
      { passive: true }
    );
  }

  /* 2B. Scoped Object Click Momentum (jhey.dev) on #stack chips and #leadership-strip */
  function initChipClickMomentum() {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const containers = [
      document.querySelector("#stack .skills-grid"),
      document.getElementById("leadership-strip"),
    ].filter(Boolean);

    containers.forEach((container) => {
      container.addEventListener("pointerdown", (e) => {
        const chip = e.target.closest(".skill-chip, .award-row-btn");
        if (!chip || typeof chip.animate !== "function") return;
        const rect = chip.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * -8;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * -6;
        chip.animate(
          [
            { transform: "translate(0px, 0px) scale(1)" },
            {
              transform: `translate(${nx.toFixed(1)}px, ${ny.toFixed(1)}px) scale(0.96)`,
              offset: 0.42,
            },
            { transform: "translate(0px, 0px) scale(1)" },
          ],
          {
            duration: 250,
            easing: "cubic-bezier(0.23, 1, 0.32, 1)",
          }
        );
      });
    });
  }

  /* 3. Interactive "More details" Toggle inside the 6 Hardware Stage Bezels */
  function initHardwareXraySpecs() {
    const stageSpecs = {
      "hero-stage": [
        /* [JUMPGATE HIDDEN: UNCOMMENT ORIGINAL HERO SPECS TO RE-ENABLE JUMPGATE] */
        {
          label: "RUNTIME & TRANSPORT",
          val: "Go, Python & Connect-RPC",
          sub: "Streaming sidecar telemetry + Terraform infrastructure as code",
        },
        {
          label: "OBSERVABILITY",
          val: "200k Token Gauge",
          sub: "Real-time DAG trajectory spans & context compaction monitor",
        },
        {
          label: "EVALUATION GATE",
          val: "36 / 36 Checks",
          sub: "Automated multi-corpus linter verifying zero hallucinated links",
        },
        {
          label: "TECHNICAL REACH",
          val: "4,000+ Trained",
          sub: "Enterprise AI buildathons across GovTech, DBS, NTU & A*STAR",
        },
      ],
      about: [
        {
          label: "CLOUD ARCHITECTURE",
          val: "Google Singapore",
          sub: "Cloud Run & Gemini platform systems + 4,000+ engineers trained",
        },
        {
          label: "HIGH-SCALE BACKEND",
          val: "Grab Singapore",
          sub: "Golang fraud detection services, feature flags & rate limiting",
        },
        {
          label: "APPLIED ML RESEARCH",
          val: "A*STAR Singapore",
          sub: "First-author IEEE Xplore conformal UQ & SHAP/LIME explainability",
        },
        {
          label: "HONOURS & DEGREE",
          val: "Glasgow & SIT (2:1)",
          sub: "1st Place Google Agent Lab, 2nd Place LifeHack, AISG & DSTA",
        },
      ],
      "showcase-jumpgate": [
        {
          label: "INGRESS PERIMETER",
          val: "Cloud Armor + L7 LB",
          sub: "OWASP WAF rules, Serverless NEG & zero public IP exposure",
        },
        {
          label: "EGRESS ISOLATION",
          val: "Private Service Connect",
          sub: "Dedicated consumer-to-producer PSC tunnel + Secure Web Proxy",
        },
        {
          label: "AGENTIC VENDING",
          val: "14-Step ADLC Pipeline",
          sub: "Automated Discovery, Architecture, IaC & >=0.85 Judge Gate",
        },
        {
          label: "VERIFIED OUTCOME",
          val: "4-6 wks -> < 3 min",
          sub: "$1.96M realised public sector ARR (+$1.46M pipeline)",
        },
      ],
      "showcase-agent-tracer": [
        {
          label: "INGESTION ENGINE",
          val: "Go fsnotify Watcher",
          sub: "Zero-polling local JSONL trajectory tailing with sub-ms diffs",
        },
        {
          label: "STREAMING RPC",
          val: "Connect-RPC Server",
          sub: "Typed server-streaming spans for Planner, Tool & Subagent nodes",
        },
        {
          label: "CONTEXT TELEMETRY",
          val: "128k Token Gauge",
          sub: "Real-time context window saturation & cost-burn attribution",
        },
        {
          label: "FRONTEND INTERFACE",
          val: "Svelte 5 Runes DAG",
          sub: "Interactive execution graph with zero external cloud lock-in",
        },
      ],
      "showcase-meeting-prep": [
        {
          label: "CADENCE ARCHITECTURE",
          val: "Two-Stage Scheduler",
          sub: "Next-Business-Day 17:00 briefing + stateless T-1h reminder",
        },
        {
          label: "MULTI-CORPUS FUSION",
          val: "Workspace MCP Suite",
          sub: "Parallel Calendar, Gmail, Chat, Drive & Docs context synthesis",
        },
        {
          label: "VERIFICATION HARNESS",
          val: "36 / 36 Eval Checks",
          sub: "Strict URL grounding linter with 0 hallucinated citations",
        },
        {
          label: "DEDUPLICATION",
          val: "60-Min Window Lock",
          sub: "Idempotent dispatch preventing duplicate pre-meeting alerts",
        },
      ],
      "showcase-uq-xai": [
        {
          label: "UNCERTAINTY ENGINE",
          val: "Adaptive Conformal",
          sub: "Distribution-free prediction intervals under exchangeability shift",
        },
        {
          label: "CALIBRATION METRICS",
          val: "95.2% PICP, 0.012 ECE",
          sub: "Verified across McMaster and Oxford battery degradation datasets",
        },
        {
          label: "EXPLAINABILITY SUITE",
          val: "SHAP, LIME & IG",
          sub: "Consistent physical attribution across voltage, temp & capacity",
        },
        {
          label: "PUBLICATION VENUE",
          val: "IEEE Xplore (2025)",
          sub: "First Author, APSIPA ASC 2025 (Document 11249263)",
        },
      ],
    };

    Object.entries(stageSpecs).forEach(([stageId, specs]) => {
      const stageEl = document.getElementById(stageId);
      if (!stageEl) return;
      const bezel = stageEl.querySelector(".hardware-bezel");
      const topBar = stageEl.querySelector(".bezel-top-bar");
      if (!bezel || !topBar || topBar.querySelector(".bezel-xray-btn")) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bezel-xray-btn";
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "More details";
      topBar.appendChild(btn);

      const drawer = document.createElement("div");
      drawer.className = "bezel-xray-drawer";
      drawer.innerHTML = `
        <div class="xray-spec-grid">
          ${specs
            .map(
              (s) => `
            <div class="xray-spec-cell">
              <span class="xray-spec-label">${escapeHtml(s.label)}</span>
              <span class="xray-spec-val">${escapeHtml(s.val)}</span>
              <span class="xray-spec-sub">${escapeHtml(s.sub)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      bezel.appendChild(drawer);

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = bezel.classList.toggle("is-xray-open");
        btn.classList.toggle("is-active", isOpen);
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        btn.textContent = isOpen ? "Hide details" : "More details";
      });
    });
  }

  /* 4. Scroll-Triggered Number Counter Roll-Ups & Bar Fill Physics */
  function initScrollCountUpAndBars() {
    if (!("IntersectionObserver" in window)) return;

    const statTargets = [
      { id: "bento-stat-1", prefix: "", target: 200, decimals: 0, suffix: "k" },
      { id: "bento-stat-2", prefix: "", target: 4000, decimals: 0, suffix: "+", comma: true },
      { id: "bento-stat-3", prefix: "", target: 100, decimals: 0, suffix: "%" },
      { id: "bento-stat-4", prefix: "", target: 95.2, decimals: 1, suffix: "%" },
    ];

    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          statObserver.unobserve(el);
          if (el.closest(".is-legacy-mode")) return;
          const cfg = statTargets.find((s) => s.id === el.id);
          if (!cfg) return;
          const duration = 900;
          const startTs = performance.now();
          function step(now) {
            if (el.closest(".is-legacy-mode")) return;
            const p = Math.min(1, (now - startTs) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const rawNum = cfg.target * eased;
            const formatted = cfg.comma
              ? Math.round(rawNum).toLocaleString("en-GB")
              : rawNum.toFixed(cfg.decimals);
            el.textContent = `${cfg.prefix}${formatted}${cfg.suffix}`;
            if (p < 1) {
              requestAnimationFrame(step);
            }
          }
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.35 }
    );

    statTargets.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) statObserver.observe(el);
    });

    const barEls = document.querySelectorAll(".metric-fill");
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const bar = entry.target;
          barObserver.unobserve(bar);
          const targetWidth = bar.style.width || "92%";
          bar.style.width = "0%";
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              bar.style.width = targetWidth;
            });
          });
        });
      },
      { threshold: 0.25 }
    );

    barEls.forEach((bar) => barObserver.observe(bar));
  }

  /* 5. Apple-Style "Compare Systems" Side-by-Side Architecture Selector */
  function initCompareSystemsSelector() {
    const selA = document.getElementById("compare-select-a");
    const selB = document.getElementById("compare-select-b");
    const swapBtn = document.getElementById("compare-swap-btn");
    const grid = document.getElementById("compare-cards-grid");
    if (!selA || !selB || !grid || PROJECTS.length < 2) return;

    const prevValA = selA.value;
    const prevValB = selB.value;
    const optionsHtml = PROJECTS.map(
      (p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.title)}</option>`
    ).join("");
    selA.innerHTML = optionsHtml;
    selB.innerHTML = optionsHtml;

    selA.value =
      PROJECTS.some((p) => p.id === prevValA)
        ? prevValA
        : PROJECTS[0]?.id || "agent-tracer";
    selB.value =
      PROJECTS.some((p) => p.id === prevValB)
        ? prevValB
        : PROJECTS[1]?.id || "antigravity-harness";

    function renderComparison() {
      const projA = PROJECTS.find((p) => p.id === selA.value) || PROJECTS[0];
      const projB = PROJECTS.find((p) => p.id === selB.value) || PROJECTS[1];

      grid.innerHTML = [projA, projB]
        .map((p) => {
          const stackBadges = (p.stack || [])
            .map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`)
            .join("");
          return `
            <article class="compare-card">
              <div>
                <div class="compare-card-top">
                  <span class="project-category">${escapeHtml(p.categoryLabel)}</span>
                  <span class="project-year">${escapeHtml(p.year)}</span>
                </div>
                <h4 class="compare-card-title">${escapeHtml(p.title)}</h4>
                <p class="compare-card-summary">${escapeHtml(p.summary)}</p>
              </div>

              <div class="project-visual">
                ${getProjectVisual(p)}
              </div>

              <div class="compare-spec-list">
                <div class="compare-spec-row">
                  <span class="compare-spec-key">Architectural Specification &amp; Verification</span>
                  <span class="compare-spec-value">${escapeHtml(p.architecture || p.summary)}</span>
                </div>
                <div class="compare-spec-row">
                  <span class="compare-spec-key">Runtime Stack</span>
                  <div class="stack-row" style="justify-content: flex-start; margin-top: 4px;">${stackBadges}</div>
                </div>
              </div>

              <div class="promo-links" style="justify-content: flex-start; margin-top: 4px;">
                <a href="${escapeHtml(sanitizeHttpUrl(p.repoUrl))}" target="_blank" rel="noopener noreferrer" class="apple-pill solid small">
                  <span>${escapeHtml(p.repoLabel || p.linkLabel || "GitHub")} &#8599;</span>
                </a>
                <button type="button" class="apple-pill outline small" data-compare-inspect="${escapeHtml(p.id)}">
                  <span>Closer Look (+)</span>
                </button>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll("[data-compare-inspect]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pid = btn.getAttribute("data-compare-inspect");
          if (pid) openCloserLookModal(pid, btn.closest(".compare-card") || btn);
        });
      });

      attachSandboxControls();
    }

    if (!selA.dataset.bound) {
      selA.dataset.bound = "1";
      selA.addEventListener("change", renderComparison);
      selB.addEventListener("change", renderComparison);
      if (swapBtn) {
        swapBtn.addEventListener("click", () => {
          const tmp = selA.value;
          selA.value = selB.value;
          selB.value = tmp;
          renderComparison();
        });
      }
    }

    renderComparison();
  }

  /* 6. Scroll-Linked Timeline Spine, Publication Abstract Drawers & Specular Borders */
  function initTimelinePubAndSpecularEffects() {
    const timelineList = document.getElementById("timeline-list");
    const spineFill = document.getElementById("timeline-spine-fill");
    const timelineItems = Array.from(document.querySelectorAll("#timeline-list .timeline-item"));

    if (timelineList && spineFill && timelineItems.length > 0) {
      let spineTicking = false;
      function updateTimelineSpine() {
        spineTicking = false;
        const vh = window.innerHeight || 800;
        const listRect = timelineList.getBoundingClientRect();
        const triggerY = vh * 0.62;
        const rawProgress = (triggerY - listRect.top) / Math.max(1, listRect.height);
        const pct = Math.max(14, Math.min(100, rawProgress * 100));
        spineFill.style.setProperty("--spine-progress", `${pct.toFixed(1)}%`);

        timelineItems.forEach((item, idx) => {
          const itemRect = item.getBoundingClientRect();
          const isReached = idx === 0 || itemRect.top <= triggerY;
          item.classList.toggle("is-lit", isReached);
        });
      }

      function scheduleTimelineSpine() {
        if (!spineTicking) {
          requestAnimationFrame(updateTimelineSpine);
          spineTicking = true;
        }
      }

      onViewportScroll(updateTimelineSpine);
      updateTimelineSpine();
    }

    document.querySelectorAll(".pub-abstract-btn[data-pub-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const drawerId = btn.getAttribute("data-pub-drawer");
        const drawer = drawerId ? document.getElementById(drawerId) : null;
        if (!drawer) return;
        const isOpen = drawer.classList.toggle("is-open");
        btn.classList.toggle("is-active", isOpen);
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        const labelEl = btn.querySelector(".pub-abstract-label");
        if (labelEl) {
          labelEl.textContent = isOpen ? "Hide Abstract" : "Read Abstract & Results";
        }
      });
    });

    let specularRaf = 0;
    let pendingCard = null;
    let pendingClientX = 0;
    let pendingClientY = 0;

    document.addEventListener(
      "pointermove",
      (e) => {
        const target = e.target;
        if (!target || typeof target.closest !== "function") return;
        const card = target.closest(
          ".highlight-card, .project-card, .bento-spec-tile, .leadership-card, .pub-card, .timeline-item, .skill-group"
        );
        if (!card) return;
        pendingCard = card;
        pendingClientX = e.clientX;
        pendingClientY = e.clientY;
        if (specularRaf) return;
        specularRaf = requestAnimationFrame(() => {
          specularRaf = 0;
          if (!pendingCard) return;
          const rect = pendingCard.getBoundingClientRect();
          const mx = `${(pendingClientX - rect.left).toFixed(1)}px`;
          const my = `${(pendingClientY - rect.top).toFixed(1)}px`;
          pendingCard.style.setProperty("--card-mx", mx);
          pendingCard.style.setProperty("--card-my", my);
          pendingCard.style.setProperty("--mouse-x", mx);
          pendingCard.style.setProperty("--mouse-y", my);
        });
      },
      { passive: true }
    );
  }

  /* 3D Titanium iPhone Studio Intro (#iphone-intro), GPU-composited 60/120fps */
  function initIphoneStudioIntro() {
    const stage = document.getElementById("iphone-intro");
    const viewport = document.getElementById("iphone-3d-viewport");
    const rig = document.getElementById("iphone-3d-rig");
    const glint = document.getElementById("iphone-glass-glint");
    const shadow = document.getElementById("iphone-studio-shadow");
    const screen = document.getElementById("iphone-intro-screen");
    if (!stage || !viewport || !rig) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const restRx = 4;
    const restRy = -10;
    let targetRx = restRx;
    let targetRy = restRy;
    let curRx = restRx;
    let curRy = restRy;
    let scrollStraighten = 0;
    let isVisible = true;
    let isDiving = false;
    let isDragging = false;
    let activePointerId = null;
    let dragCaptured = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOriginRy = restRy;
    let dragOriginRx = restRx;
    let didDrag = false;
    let rafId = 0;
    let lastFrameTs = 0;

    let cachedRect = { left: 0, top: 0, width: 1200, height: 760, cx: 600, cy: 380 };
    function updateCachedRect() {
      const r = stage.getBoundingClientRect();
      cachedRect = {
        left: r.left,
        top: r.top,
        width: Math.max(1, r.width),
        height: Math.max(1, r.height),
        cx: r.left + r.width * 0.5,
        cy: r.top + r.height * 0.5,
      };
    }

    function applyTransforms(rx, ry, scaleVal) {
      rig.style.transform = `scale3d(${scaleVal.toFixed(3)}, ${scaleVal.toFixed(3)}, 1) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (glint) {
        const gx = (-ry * 2.6).toFixed(1);
        const gy = (-32 + rx * 2.8).toFixed(1);
        glint.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      }
      if (shadow) {
        const sx = (-ry * 0.9).toFixed(1);
        const ss = Math.max(0.76, 1 - Math.abs(ry) * 0.004).toFixed(3);
        shadow.style.transform = `translate3d(${sx}px, 0, 0) scaleX(${ss})`;
      }
    }

    function renderRig(now) {
      if (isDiving) {
        rafId = 0;
        lastFrameTs = 0;
        return;
      }

      const ts = typeof now === "number" ? now : performance.now();
      const dt = lastFrameTs ? Math.min(0.05, Math.max(0.001, (ts - lastFrameTs) / 1000)) : 0.016;
      lastFrameTs = ts;

      const speed = isDragging ? 48 : 18;
      const alpha = 1 - Math.exp(-dt * speed);
      curRx += (targetRx - curRx) * alpha;
      curRy += (targetRy - curRy) * alpha;

      const mix = 1 - scrollStraighten;
      const finalRx = curRx * mix;
      const finalRy = curRy * mix;
      const scaleVal = 1 + scrollStraighten * 0.14;

      applyTransforms(finalRx, finalRy, scaleVal);

      const settled =
        Math.abs(targetRx - curRx) < 0.025 && Math.abs(targetRy - curRy) < 0.025;
      if (isVisible && !document.hidden && (!settled || isDragging)) {
        rafId = requestAnimationFrame(renderRig);
      } else {
        if (settled) {
          curRx = targetRx;
          curRy = targetRy;
          applyTransforms(curRx * mix, curRy * mix, scaleVal);
        }
        rafId = 0;
        lastFrameTs = 0;
      }
    }

    function nudgeRender() {
      if (!reducedMotion && isVisible && !isDiving && !rafId) {
        lastFrameTs = 0;
        rafId = requestAnimationFrame(renderRig);
      }
    }

    function diveIntoTarget(targetSel) {
      if (isDiving) return;
      const cleanSel = targetSel || "#about";

      const performNavigation = () => {
        if (cleanSel.startsWith("#inspect-")) {
          const pid = cleanSel.replace("#inspect-", "");
          const projEl = document.getElementById("projects");
          if (projEl) projEl.scrollIntoView({ behavior: "instant" });
          openCloserLookModal(pid);
          return;
        }
        const targetEl = document.querySelector(cleanSel);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
      };

      if (reducedMotion) {
        performNavigation();
        return;
      }

      isDiving = true;
      rig.classList.add("is-diving");
      setTimeout(() => {
        performNavigation();
      }, 220);
      setTimeout(() => {
        rig.classList.remove("is-diving");
        isDiving = false;
        nudgeRender();
      }, 860);
    }

    if (!reducedMotion) {
      updateCachedRect();
      applyTransforms(curRx, curRy, 1);

      viewport.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        isDragging = true;
        didDrag = false;
        dragCaptured = false;
        activePointerId = e.pointerId;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragOriginRy = curRy;
        dragOriginRx = curRx;
        viewport.classList.add("is-dragging");
      });

      stage.addEventListener(
        "pointermove",
        (e) => {
          if (isDragging || !isVisible || isDiving) return;
          const halfW = Math.min(cachedRect.width * 0.36, 360);
          const halfH = Math.min(Math.max(180, cachedRect.height * 0.4), 320);
          const nx = Math.max(-1, Math.min(1, (e.clientX - cachedRect.cx) / halfW));
          const ny = Math.max(-1, Math.min(1, (e.clientY - cachedRect.cy) / halfH));
          targetRy = nx * 26;
          targetRx = -ny * 16;
          nudgeRender();
        },
        { passive: true }
      );

      window.addEventListener(
        "pointermove",
        (e) => {
          if (!isDragging) return;
          const dx = e.clientX - dragStartX;
          const dy = e.clientY - dragStartY;
          if (!didDrag && Math.hypot(dx, dy) > 5) {
            didDrag = true;
            if (!dragCaptured && activePointerId !== null && typeof viewport.setPointerCapture === "function") {
              try {
                viewport.setPointerCapture(activePointerId);
                dragCaptured = true;
              } catch (_err) {
                /* Ignore if pointer capture is unavailable */
              }
            }
          }
          if (didDrag) {
            targetRy = Math.max(-46, Math.min(46, dragOriginRy + dx * 0.28));
            targetRx = Math.max(-26, Math.min(26, dragOriginRx - dy * 0.2));
            nudgeRender();
          }
        },
        { passive: true }
      );

      function endDrag() {
        if (!isDragging) return;
        if (dragCaptured && activePointerId !== null && typeof viewport.releasePointerCapture === "function") {
          try {
            viewport.releasePointerCapture(activePointerId);
          } catch (_err) {
            /* Ignore if pointer already released */
          }
        }
        isDragging = false;
        dragCaptured = false;
        activePointerId = null;
        viewport.classList.remove("is-dragging");
        if (didDrag) {
          setTimeout(() => {
            didDrag = false;
          }, 50);
        }
      }

      window.addEventListener("pointerup", endDrag);
      window.addEventListener("pointercancel", endDrag);

      stage.addEventListener("pointerenter", updateCachedRect, { passive: true });
      stage.addEventListener("pointerleave", () => {
        if (isDragging) return;
        targetRx = restRx;
        targetRy = restRy;
        nudgeRender();
      });

      window.addEventListener("load", updateCachedRect, { passive: true });
      window.addEventListener("resize", updateCachedRect, { passive: true });

      let scrollRaf = 0;
      window.addEventListener(
        "scroll",
        () => {
          if (scrollRaf || !isVisible) return;
          scrollRaf = requestAnimationFrame(() => {
            scrollRaf = 0;
            updateCachedRect();
            const progress = Math.max(
              0,
              Math.min(1, -cachedRect.top / Math.max(1, cachedRect.height * 0.65))
            );
            scrollStraighten = progress;
            nudgeRender();
          });
        },
        { passive: true }
      );

      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              isVisible = entry.isIntersecting;
              if (isVisible) {
                updateCachedRect();
                nudgeRender();
              }
            });
          },
          { threshold: 0.02 }
        );
        io.observe(stage);
      }
    }

    stage.querySelectorAll("[data-phone-target]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (didDrag) return;
        e.stopPropagation();
        const sel = btn.getAttribute("data-phone-target") || "#about";
        diveIntoTarget(sel);
      });
    });

    if (screen) {
      screen.addEventListener("click", (e) => {
        if (didDrag) return;
        if (e.target && e.target.closest("[data-phone-target]")) return;
        diveIntoTarget("#about");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    updateFilterCounts();
    renderProjects();
    initIphoneStudioIntro();
    initAboutConsole();
    initFlagshipSandboxes();
    initHeroScrollPhysics();
    initFilters();
    initNavHighlight();
    initScrollReveal();
    initBibtexButtons();
    initLocalClock();
    initCommandPalette();
    initCloserLookModal();
    initAppleStageDock();
    initBentoSpecsAndSkillFilters();
    initAppleHighlightsCarousel();
    initSlidingSegmentedControls();
    initChipClickMomentum();
    initHardwareXraySpecs();
    initScrollCountUpAndBars();
    initCompareSystemsSelector();
    initTimelinePubAndSpecularEffects();
    initScalableProjects();
  });
})();
