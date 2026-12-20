(function () {
  "use strict";

  const PROJECTS = [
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
      id: "meeting-prep-agent",
      title: "Enterprise Meeting Briefing and Scribe Agent",
      category: "agentic",
      categoryLabel: "Agentic & DevTools",
      year: "2026",
      summary:
        "Scheduled workspace briefing agent and Manifest V3 Chrome extension (Meeting Scribe) that capture Calendar, Gmail, Chat, Drive, and stereo WebAudio streams into grounded briefings and structured minutes.",
      architecture:
        "Pairs a 5-scenario, 36-check deterministic citation grader (zero fabricated names, IDs, or URLs) with organiser-free stereo tab audio capture across Zoom, Teams, Webex, and Google Meet, automatic 3-level Drive filing, os.execv zero-downtime hot reload, and 14 concurrency and integration tests.",
      stack: ["Python", "TypeScript", "Chrome MV3", "36 Eval Checks"],
      repoUrl: "https://github.com/elim316/Antigravity-Meeting-Prep-Agent",
      repoLabel: "Repository",
      secondaryRepoUrl: "https://elim316.github.io/sandbox/meeting-prep/",
      secondaryRepoLabel: "Live Sandbox",
    },
    {
      id: "jumpgate-agentic-lz",
      title: "Jumpgate: Zero-Trust Dual-VPC Landing Zone",
      category: "fullstack",
      categoryLabel: "Cloud & Security",
      year: "2026",
      summary:
        "Co-built dual-VPC Terraform landing zone linking Cloud Run workloads privately to the Gemini platform. Cuts environment setup from 4 to 6 weeks to under 3 minutes, passes 36/36 network posture and egress checks, and supported $3.5M in deals ($2.0M ARR).",
      architecture:
        "Layered Terraform (10-platform and 20-workload) with HTTPS-only Regional External ALB, managed TLS, Cloud Armor WAF, Private Service Connect, non-root SHA-256 digest-pinned containers, and a non-bypassable Secure Web Proxy enforced by excluding the workload subnet from Cloud NAT.",
      stack: ["Terraform", "Google Cloud", "Cloud Armor", "Private Service Connect", "Secure Web Proxy"],
      repoUrl: "https://github.com/elim316/jumpgate-architecture-overview",
      repoLabel: "Overview",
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

  const PROJECT_TRADEOFFS = {
    "agent-tracer":
      "Chose passive local JSONL log tailing over runtime monkey-patching so teams can inspect any multi-agent run with zero SDK lock-in, zero latency overhead on agent execution, and clean separation between host tooling and user code.",
    "antigravity-harness":
      "Built on direct Connect-RPC token telemetry and CSS Grid panes instead of heavy Electron wrappers so engineers can monitor 200k-token context pressure across four live sessions with minimal memory footprint.",
    "meeting-prep-agent":
      "Separated deterministic post-generation citation linting (36 automated checks) from LLM synthesis instead of relying on prompt instructions alone, blocking fabricated URLs and speaker titles before delivery.",
    "jumpgate-agentic-lz":
      "Scoped Cloud NAT exclusively to the proxy subnets rather than relying on advisory proxy environment variables, guaranteeing direct outbound bypass attempts time out while keeping Google API traffic inside Private Service Connect.",
    "algo-studio":
      "Compiled Python 3 and SQLite 3 directly in browser WebAssembly (Pyodide) rather than hosting a remote code-execution backend, eliminating server cost, cold starts, and sandbox security surface while enabling full offline PWA support.",
    eduverse:
      "Deployed the frontend on Cloudflare Workers edge runtimes while isolating PyTorch knowledge-tracing inference in Python, keeping lesson interactions sub-50ms globally without over-provisioning GPU compute.",
    mindsync:
      "Standardised on PostgreSQL Row-Level Security inside Supabase instead of a bespoke multi-tenant auth layer, cutting boilerplate for four volunteer roles while enforcing strict centre-level data boundaries.",
    "multi-cloud-serverless":
      "Kept frontend hosting on Vercel while declaring AWS serverless backend primitives in reusable Terraform modules so infrastructure stays cloud-portable and reproducible through GitHub Actions.",
    "uq-xai-battery":
      "Selected distribution-free Adaptive Conformal Inference over raw Monte Carlo Dropout alone so 95.2% coverage holds even under battery degradation distribution shift across unseen McMaster and Oxford cells.",
    "semantic-segmentation":
      "Paired a single DeepLabV3+ ResNet50 segmentation backbone with lightweight BLIP captioning rather than running a heavy end-to-end multimodal transformer per frame, keeping webcam inference smooth on commodity hardware.",
    "transport-gpt":
      "Decoupled real-time YOLOv3 frame counting from LangChain natural-language synthesis so camera detection never stalls waiting on LLM token generation during peak traffic bursts.",
    "panasonic-hvac":
      "Chose Svelte compiled reactivity and persistent WebSockets over polling REST endpoints so live 3D Three.js floor plans reflect multi-floor thermal shifts without DOM diffing bottlenecks.",
    "operation-guardian":
      "Containerised Whisper ASR, structured NLP parsing, and vision-language detection into modular stages so each model could be benchmarked and swapped independently under competition latency budgets.",
    onlynotes:
      "Adopted Jetpack Compose with unidirectional MVVM state and Firestore offline caching so study groups keep annotating flashcards cleanly on flaky campus networks.",
    lobangcube:
      "Built in pure Python and Streamlit instead of a full SPA stack to prioritise rapid cashflow scenario modelling and transparent spreadsheet-free variance charts.",
    "foldrun-showcase":
      "Orchestrates GPU-heavy folding models (AlphaFold 2/3, OpenFold 3, Boltz-2) asynchronously on Google Cloud Batch and GKE while keeping interactive 3Dmol.js rendering client-side so researchers get responsive structural exploration through natural conversation.",
  };

  const SPECIAL_SHOWCASES = {
    "foldrun-showcase": {
      id: "foldrun-showcase",
      title: "FoldRun: Conversational 3D Protein Structure Prediction",
      category: "ml",
      categoryLabel: "Gemini AI for Science",
      year: "2026",
      summary:
        "Showcased at the A*STAR Champions of AI booth for 100+ scientists and researchers. Orchestrates AlphaFold 2/3, OpenFold 3, and Boltz-2 through Gemini and Google ADK with an interactive browser 3D protein viewer and automated pLDDT, PAE, and ipTM structural analysis.",
      architecture:
        "Combines a Gemini and Google Agent Development Kit (ADK) conversational agent with asynchronous Google Cloud Batch and GKE GPU folding pipelines across AlphaFold 2, AlphaFold 3, OpenFold 3, and Boltz-2. Renders predicted PDB and mmCIF structures interactively in the browser with per-residue pLDDT confidence colouring and interface PAE / ipTM diagnostics.",
      tradeoff: PROJECT_TRADEOFFS["foldrun-showcase"],
      stack: ["Gemini + ADK", "AlphaFold 2 / 3", "OpenFold 3 & Boltz-2", "3Dmol.js", "Cloud Batch"],
      repoUrl:
        "https://github.com/GoogleCloudPlatform/LifeSciences/tree/main/applications/protein-structure-prediction",
      repoLabel: "Google Cloud LifeSciences Repo",
    },
  };

  const FOLDRUN_MODELS = {
    af3: {
      name: "AlphaFold 3",
      plddt: "92.4",
      iptm: "0.89",
      pae: "1.8 \u00C5",
      readout: "AlphaFold 3: Complex + ligand diffusion (pLDDT 92.4)",
      twist: 1.0,
      pocketShift: 0,
      confBias: 4,
    },
    of3: {
      name: "OpenFold 3",
      plddt: "89.7",
      iptm: "0.84",
      pae: "2.3 \u00C5",
      readout: "OpenFold 3: Open-weights biomolecular fold (pLDDT 89.7)",
      twist: 1.12,
      pocketShift: 0.35,
      confBias: -2,
    },
    boltz2: {
      name: "Boltz-2",
      plddt: "91.1",
      iptm: "0.87",
      pae: "2.0 \u00C5",
      readout: "Boltz-2: Binding affinity & structure prediction (pLDDT 91.1)",
      twist: 0.92,
      pocketShift: -0.3,
      confBias: 1,
    },
  };

  let activeFoldRunCleanup = null;
  let activeFoldRunRedraw = null;
  let pendingFoldRunInitRaf = 0;

  function stopFoldRunViewer() {
    if (pendingFoldRunInitRaf) {
      cancelAnimationFrame(pendingFoldRunInitRaf);
      pendingFoldRunInitRaf = 0;
    }
    activeFoldRunRedraw = null;
    if (typeof activeFoldRunCleanup === "function") {
      try {
        activeFoldRunCleanup();
      } catch (_err) {
        /* Ignore cleanup error */
      }
      activeFoldRunCleanup = null;
    }
  }

  function plddtToColor(score) {
    if (score >= 90) return "#0053d6";
    if (score >= 70) return "#65cbf3";
    if (score >= 50) return "#f5c400";
    return "#ff7d45";
  }

  function initFoldRun3DViewer(container) {
    stopFoldRunViewer();
    if (!container) return;
    const canvas = container.querySelector("#foldrun-3d-canvas");
    const wrap = container.querySelector(".foldrun-canvas-wrap");
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rotY = 0.45;
    let rotX = 0.24;
    let isDragging = false;
    let pointerId = null;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;
    let disposed = false;

    function buildProteinPoints(modelKey) {
      const cfg = Object.prototype.hasOwnProperty.call(FOLDRUN_MODELS, modelKey)
        ? FOLDRUN_MODELS[modelKey]
        : FOLDRUN_MODELS.af3;
      const pts = [];
      const count = 148;
      for (let i = 0; i < count; i += 1) {
        const t = i / (count - 1);
        let x = 0;
        let y = 0;
        let z = 0;
        let plddt = 92;

        if (t < 0.38) {
          /* Alpha-helix domain A */
          const u = t / 0.38;
          const ang = u * Math.PI * 6.5 * cfg.twist;
          x = -1.58 + u * 1.1 + Math.cos(ang) * 0.26;
          y = -0.68 + u * 1.1 + Math.sin(ang) * 0.14;
          z = Math.sin(ang) * 0.32;
          plddt = 94 - Math.abs(u - 0.5) * 6 + cfg.confBias;
        } else if (t < 0.62) {
          /* Flexible catalytic linker loop */
          const u = (t - 0.38) / 0.24;
          const arc = Math.sin(u * Math.PI);
          x = -0.48 + u * 1.04;
          y = 0.42 + arc * (0.4 + cfg.pocketShift * 0.16);
          z = Math.cos(u * Math.PI * 2) * 0.38 + cfg.pocketShift * 0.26;
          plddt = 58 + (1 - arc) * 26 + cfg.confBias;
        } else {
          /* Alpha-helix + beta-hairpin domain B */
          const u = (t - 0.62) / 0.38;
          const ang = u * Math.PI * 7.2 * cfg.twist;
          x = 0.56 + u * 1.1 + Math.sin(ang) * 0.24;
          y = 0.42 - u * 1.12 + Math.cos(ang) * 0.16;
          z = Math.cos(ang) * 0.34 - 0.1;
          plddt = (u > 0.86 ? 46 : 89 - Math.abs(u - 0.45) * 14) + cfg.confBias;
        }

        pts.push({
          x,
          y,
          z,
          plddt: Math.max(32, Math.min(98, plddt)),
          isPocket: i === 74 || i === 75,
        });
      }
      return pts;
    }

    let backbone = buildProteinPoints("af3");
    let cssW = 540;
    let cssH = 248;

    function resizeCanvas() {
      const nextW = Math.max(240, Math.round(wrap.clientWidth || wrap.getBoundingClientRect().width));
      const nextH = Math.max(180, Math.round(wrap.clientHeight || wrap.getBoundingClientRect().height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(nextW * dpr);
      const targetH = Math.round(nextH * dpr);
      if (cssW !== nextW || cssH !== nextH || canvas.width !== targetW || canvas.height !== targetH) {
        cssW = nextW;
        cssH = nextH;
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    function projectPoint(pt, cosY, sinY, cosX, sinX, scale, cx, cy) {
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;
      const depth = 4.6 + z2;
      const persp = 4.2 / Math.max(1.2, depth);
      return {
        sx: cx + x1 * scale * persp,
        sy: cy + y2 * scale * persp,
        z: z2,
        persp,
        plddt: pt.plddt,
        isPocket: pt.isPocket,
      };
    }

    function drawFrame() {
      ctx.clearRect(0, 0, cssW, cssH);
      const cx = cssW * 0.5;
      const cy = cssH * 0.48;
      const scale = Math.min(cssW * 0.21, cssH * 0.36);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = backbone.map((pt) =>
        projectPoint(pt, cosY, sinY, cosX, sinX, scale, cx, cy)
      );

      const segments = [];
      for (let i = 0; i < projected.length - 1; i += 1) {
        const a = projected[i];
        const b = projected[i + 1];
        segments.push({
          a,
          b,
          z: (a.z + b.z) * 0.5,
          color: plddtToColor((a.plddt + b.plddt) * 0.5),
          width: Math.max(3.2, 6.2 * ((a.persp + b.persp) * 0.5)),
        });
      }
      segments.sort((u, v) => v.z - u.z);

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < segments.length; i += 1) {
        const seg = segments[i];
        /* Subtle outer rim for 3D depth separation */
        ctx.beginPath();
        ctx.moveTo(seg.a.sx, seg.a.sy);
        ctx.lineTo(seg.b.sx, seg.b.sy);
        ctx.strokeStyle = isDark ? "rgba(0, 0, 0, 0.42)" : "rgba(15, 23, 42, 0.14)";
        ctx.lineWidth = seg.width + 2.2;
        ctx.stroke();

        /* pLDDT confidence ribbon body */
        ctx.beginPath();
        ctx.moveTo(seg.a.sx, seg.a.sy);
        ctx.lineTo(seg.b.sx, seg.b.sy);
        ctx.strokeStyle = seg.color;
        ctx.lineWidth = seg.width;
        ctx.stroke();

        /* Top specular highlight filament */
        ctx.beginPath();
        ctx.moveTo(seg.a.sx, seg.a.sy - seg.width * 0.18);
        ctx.lineTo(seg.b.sx, seg.b.sy - seg.width * 0.18);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
        ctx.lineWidth = Math.max(1, seg.width * 0.24);
        ctx.stroke();
      }

      /* Highlight ligand pocket anchor residue */
      const pocket = projected[74];
      if (pocket) {
        ctx.beginPath();
        ctx.arc(pocket.sx, pocket.sy, 7.5 * pocket.persp, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 113, 227, 0.18)";
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = isDark ? "#60a5fa" : "#0071e3";
        ctx.stroke();
      }
    }

    function tick() {
      if (disposed) return;
      if (!isDragging && !reducedMotion && !document.hidden) {
        rotY += 0.0065;
      }
      drawFrame();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function onPointerDown(e) {
      if (e.button !== 0 || isDragging) return;
      isDragging = true;
      pointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      wrap.classList.add("is-dragging");
      if (typeof wrap.setPointerCapture === "function") {
        try {
          wrap.setPointerCapture(pointerId);
        } catch (_err) {
          /* Ignore pointer capture failure */
        }
      }
    }

    function onPointerMove(e) {
      if (!isDragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.012;
      rotX = Math.max(-1.25, Math.min(1.25, rotX + dy * 0.01));
      if (reducedMotion) drawFrame();
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      if (e && pointerId !== null && e.pointerId !== pointerId) return;
      if (pointerId !== null && typeof wrap.releasePointerCapture === "function") {
        try {
          wrap.releasePointerCapture(pointerId);
        } catch (_err) {
          /* Ignore release failure */
        }
      }
      isDragging = false;
      pointerId = null;
      wrap.classList.remove("is-dragging");
    }

    function selectModel(modelKey) {
      if (!Object.prototype.hasOwnProperty.call(FOLDRUN_MODELS, modelKey)) return;
      const cfg = FOLDRUN_MODELS[modelKey];
      backbone = buildProteinPoints(modelKey);
      container.querySelectorAll("[data-foldrun-model]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-foldrun-model") === modelKey);
      });
      const plddtEl = container.querySelector('[data-role="foldrun-plddt"]');
      const iptmEl = container.querySelector('[data-role="foldrun-iptm"]');
      const paeEl = container.querySelector('[data-role="foldrun-pae"]');
      const readoutEl = container.querySelector('[data-role="readout-foldrun"]');
      if (plddtEl) plddtEl.textContent = `pLDDT ${cfg.plddt}`;
      if (iptmEl) iptmEl.textContent = `ipTM ${cfg.iptm}`;
      if (paeEl) paeEl.textContent = `PAE ${cfg.pae}`;
      if (readoutEl) readoutEl.textContent = cfg.readout;
      drawFrame();
    }

    const modelBtns = Array.from(container.querySelectorAll("[data-foldrun-model]"));
    const btnHandlers = modelBtns.map((btn) => {
      const handler = (e) => {
        e.stopPropagation();
        selectModel(btn.getAttribute("data-foldrun-model"));
      };
      btn.addEventListener("click", handler);
      return { btn, handler };
    });

    wrap.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("resize", resizeCanvas, { passive: true });

    let ro = null;
    if (typeof ResizeObserver === "function") {
      ro = new ResizeObserver(() => {
        if (!disposed) resizeCanvas();
      });
      ro.observe(wrap);
    }

    activeFoldRunRedraw = drawFrame;
    resizeCanvas();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    activeFoldRunCleanup = () => {
      disposed = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (ro) {
        ro.disconnect();
        ro = null;
      }
      wrap.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("resize", resizeCanvas);
      btnHandlers.forEach(({ btn, handler }) => btn.removeEventListener("click", handler));
    };
  }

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
      if (parsed.protocol === "https:" && !parsed.username && !parsed.password) {
        return parsed.href;
      }
    } catch (_) {}
    return fallback;
  }

  function sanitizeGithubRepoUrl(rawUrl, expectedOwner = "") {
    try {
      const parsed = new URL(String(rawUrl || "").trim());
      if (
        parsed.origin !== "https://github.com" ||
        parsed.username ||
        parsed.password ||
        parsed.search ||
        parsed.hash
      ) {
        return "";
      }
      const segments = parsed.pathname.replace(/\/+$/, "").split("/").filter(Boolean);
      if (segments.length !== 2) return "";
      if (expectedOwner && segments[0].toLowerCase() !== String(expectedOwner).toLowerCase()) {
        return "";
      }
      if (!/^[A-Za-z0-9_.-]+$/.test(segments[0]) || !/^[A-Za-z0-9_.-]+$/.test(segments[1])) {
        return "";
      }
      return `https://github.com/${segments[0]}/${segments[1]}`;
    } catch (_) {}
    return "";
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
      case "jumpgate-agentic-lz":
        return `
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <path class="trace-edge" d="M 78 48 L 106 48" />
            <path class="trace-edge" d="M 196 32 L 228 28" />
            <path class="trace-edge" d="M 196 64 L 228 68" />
            <path class="trace-packet" d="M 78 48 L 106 48" />
            <path class="trace-packet" d="M 196 32 L 228 28" />
            <rect class="trace-node" x="10" y="24" width="68" height="48" rx="8" />
            <text x="44" y="45" text-anchor="middle" class="visual-badge">ALB + WAF</text>
            <text x="44" y="59" text-anchor="middle" class="visual-label">TLS 443</text>
            <rect class="trace-node" x="106" y="14" width="90" height="68" rx="8" />
            <text x="151" y="38" text-anchor="middle" class="visual-badge">DUAL VPC</text>
            <text x="151" y="52" text-anchor="middle" class="visual-label">Cloud Run</text>
            <text x="151" y="65" text-anchor="middle" class="visual-label">Direct Egress</text>
            <rect class="trace-node node-accent" x="228" y="10" width="82" height="34" rx="7" />
            <text x="269" y="25" text-anchor="middle" class="visual-badge">PSC</text>
            <text x="269" y="37" text-anchor="middle" class="visual-label">Gemini APIs</text>
            <rect class="trace-node" x="228" y="52" width="82" height="34" rx="7" />
            <text x="269" y="67" text-anchor="middle" class="visual-badge">SWP + NAT</text>
            <text x="269" y="79" text-anchor="middle" class="visual-label">36/36 Checks</text>
          </svg>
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
          <svg class="visual-svg" viewBox="0 0 320 96" aria-hidden="true">
            <path class="trace-edge" d="M 94 48 C 106 48, 106 27, 118 27" />
            <path class="trace-edge" d="M 94 48 C 106 48, 106 69, 118 69" />
            <path class="trace-edge" d="M 216 27 C 228 27, 228 48, 240 48" />
            <path class="trace-edge" d="M 216 69 C 228 69, 228 48, 240 48" />
            <path class="trace-packet" d="M 94 48 C 106 48, 106 27, 118 27" />
            <path class="trace-packet" d="M 94 48 C 106 48, 106 69, 118 69" />
            <path class="trace-packet" d="M 216 27 C 228 27, 228 48, 240 48" />
            <path class="trace-packet" d="M 216 69 C 228 69, 228 48, 240 48" />

            <g class="clickable-node is-selected" data-algo-mode="pwa">
              <rect class="trace-node" x="12" y="18" width="82" height="60" rx="8" />
              <text x="53" y="42" text-anchor="middle" class="visual-badge">PYODIDE</text>
              <text x="53" y="56" text-anchor="middle" class="visual-label">WASM Runtime</text>
            </g>

            <g class="clickable-node" data-algo-mode="ast">
              <rect class="trace-node" x="118" y="10" width="98" height="34" rx="7" />
              <text x="167" y="25" text-anchor="middle" class="visual-badge">AST &amp; HEAP</text>
              <text x="167" y="37" text-anchor="middle" class="visual-label">Stack + Pointers</text>
            </g>

            <g class="clickable-node" data-algo-mode="bigo">
              <rect class="trace-node" x="118" y="52" width="98" height="34" rx="7" />
              <text x="167" y="67" text-anchor="middle" class="visual-badge">BIG-O FITTER</text>
              <text x="167" y="79" text-anchor="middle" class="visual-label">Empirical Curve</text>
            </g>

            <rect class="trace-node node-accent" x="240" y="24" width="68" height="48" rx="8" />
            <text x="274" y="45" text-anchor="middle" class="visual-badge">60 / 60</text>
            <text x="274" y="59" text-anchor="middle" class="visual-label">286 Probs</text>
          </svg>
          <div class="sandbox-bar" data-sandbox="algo-studio">
            <span class="sandbox-readout" data-role="readout-algo-studio">Pyodide WASM: Python 3 &amp; SQLite offline</span>
            <div class="sandbox-pills">
              <button type="button" class="sandbox-pill active" data-algo-mode="pwa">Pyodide</button>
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
      case "foldrun-showcase":
        return `
          <div class="foldrun-viewer-shell">
            <div class="foldrun-topbar">
              <div class="foldrun-metrics-row">
                <span class="foldrun-metric-chip is-primary" data-role="foldrun-plddt">pLDDT 92.4</span>
                <span class="foldrun-metric-chip" data-role="foldrun-iptm">ipTM 0.89</span>
                <span class="foldrun-metric-chip" data-role="foldrun-pae">PAE 1.8 \u00C5</span>
              </div>
              <div class="foldrun-plddt-legend" aria-label="AlphaFold pLDDT confidence legend">
                <span class="foldrun-legend-item"><span class="foldrun-swatch sw-vhigh"></span>&gt;90 Very high</span>
                <span class="foldrun-legend-item"><span class="foldrun-swatch sw-conf"></span>70-90 Confident</span>
                <span class="foldrun-legend-item"><span class="foldrun-swatch sw-low"></span>50-70 Low</span>
                <span class="foldrun-legend-item"><span class="foldrun-swatch sw-vlow"></span>&lt;50 Very low</span>
              </div>
            </div>
            <div class="foldrun-canvas-wrap">
              <canvas id="foldrun-3d-canvas" class="foldrun-3d-canvas" aria-label="Interactive 3D protein ribbon structure coloured by pLDDT confidence"></canvas>
              <span class="foldrun-canvas-hint">Drag to spin 3D structure</span>
            </div>
          </div>
          <div class="sandbox-bar" data-sandbox="foldrun-showcase">
            <span class="sandbox-readout" data-role="readout-foldrun">AlphaFold 3: Complex + ligand diffusion (pLDDT 92.4)</span>
            <div class="sandbox-pills">
              <button type="button" class="sandbox-pill active" data-foldrun-model="af3">AlphaFold 3</button>
              <button type="button" class="sandbox-pill" data-foldrun-model="of3">OpenFold 3</button>
              <button type="button" class="sandbox-pill" data-foldrun-model="boltz2">Boltz-2</button>
            </div>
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

    const rawFiltered =
      activeFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeFilter);
    /* Pick 1 lead card when total is odd (1 + 14 = 7 even rows), or 2 when even (zero orphan cards) */
    const LEAD_IDS = new Set(
      rawFiltered.length % 2 === 1
        ? ["agent-tracer"]
        : ["agent-tracer", "algo-studio"]
    );
    const filtered =
      activeFilter === "all"
        ? [
            ...rawFiltered.filter((p) => LEAD_IDS.has(p.id)),
            ...rawFiltered.filter((p) => !LEAD_IDS.has(p.id)),
          ]
        : rawFiltered;

    grid.innerHTML = filtered
      .map(
        (p, idx) => {
          const safeSlug = sanitizeDomSlug(p.id);
          const isLead = activeFilter === "all" && LEAD_IDS.has(p.id);
          return `
      <article
        class="project-card${isLead ? " is-lead-card" : ""}${animateFilter ? " is-filter-entering" : ""}"
        id="project-${safeSlug}"
        style="--card-delay: ${Math.min(idx * 30, 240)}ms"
      >
        <div class="project-body">
          <div class="project-meta-line">
            <span class="project-category">${escapeHtml(getCategoryLabel(p.category, p.categoryLabel))}</span>
            <span class="project-year">${escapeHtml(p.year || "2026")}</span>
            ${p.pushedLabel ? `<span class="project-freshness">${escapeHtml(p.pushedLabel)}</span>` : ""}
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

    attachCardInteractions(grid);
    attachSandboxControls();
  }

  function attachCardInteractions(scopeEl) {
    const root = scopeEl || document.getElementById("projects-grid") || document;
    const toggleButtons = root.querySelectorAll(".arch-toggle-btn");
    toggleButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-drawer-target");
        const drawer = targetId ? document.getElementById(targetId) : null;
        if (!drawer) return;
        const isOpen = drawer.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });

    const closerButtons = root.querySelectorAll(".closer-look-trigger-btn");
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
        bezelTitle: "Google Cloud Singapore",
        bezelStatus: "Apr 2026 to Present",
        paneLabel: "Cloud Run, Gemini platform, and agent tooling",
        paneBadge: "Google Singapore",
        readout: "1 / 4",
        nextTabLabel: "Next: Grab \u2192",
        story:
          "I focus on the gap between an AI demo and something engineers trust in production: tracing multi-agent runs, checking outputs against real sources, and running hands-on cloud workshops across Singapore.",
        tags: [
          "1st Place, Google AI Agent Lab Hackathon",
          "FoldRun showcase (AlphaFold and Gemini)",
          "4,000+ engineers trained across SG",
        ],
      },
      grab: {
        bezelTitle: "Grab Singapore",
        bezelStatus: "Jan 2026 to Mar 2026",
        paneLabel: "Go services and fraud risk infrastructure",
        paneBadge: "Grab Singapore",
        readout: "2 / 4",
        nextTabLabel: "Next: A*STAR \u2192",
        story:
          "I worked on Grab's trust and risk backend in Go, adding feature flags, rate limits, and tests for fraud checks running at high volume.",
        tags: [
          "Go fraud-detection services",
          "Feature flags and rate limiting",
          "Petabyte-scale risk pipeline",
        ],
      },
      astar: {
        bezelTitle: "A*STAR Singapore",
        bezelStatus: "Sep 2024 to May 2025",
        paneLabel: "Battery health forecasting and explainability",
        paneBadge: "A*STAR Singapore",
        readout: "3 / 4",
        nextTabLabel: "Next: Education \u2192",
        story:
          "I built calibrated deep learning models for lithium-ion battery lifespan prediction, pairing conformal intervals with sensor-level explanations for my first-author IEEE paper.",
        tags: [
          "First author, IEEE Xplore (APSIPA 2025)",
          "95.2% empirical coverage, 0.012 ECE",
          "SHAP, LIME, IG, and counterfactuals",
        ],
      },
      beyond: {
        bezelTitle: "Education",
        bezelStatus: "Glasgow and SIT",
        paneLabel: "Computer science, hackathons, and court sports",
        paneBadge: "Glasgow & SIT",
        readout: "4 / 4",
        nextTabLabel: "Next: Google Cloud \u2192",
        story:
          "Computer science honours graduate from the University of Glasgow and SIT. Outside work, I play basketball and pickleball and hunt through vintage thrift racks.",
        tags: [
          "BSc (Hons) Computer Science, Second Upper",
          "4x hackathon awards and finals",
          "Basketball, pickleball, and vintage thrift",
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

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-about-tab");
        if (key) selectChapter(key);
      });
    });

    if (nextTabBtn) {
      nextTabBtn.addEventListener("click", () => {
        currentIdx = (currentIdx + 1) % order.length;
        selectChapter(order[currentIdx]);
      });
    }

    cardBtns.forEach((card) => {
      card.addEventListener("click", () => {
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
          selectHeroTab(btn.getAttribute("data-hero-tab"));
        });
      });

      if (hNextBtn) {
        hNextBtn.addEventListener("click", () => {
          hIdx = (hIdx + 1) % hOrder.length;
          selectHeroTab(hOrder[hIdx]);
        });
      }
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
        film: {
          label: "AGENT TRACER PRODUCT FILM (0:48)",
          readout: "0:48 narrated film",
          story:
            "Watch the 48-second product film right inside this card, then transition straight into the live interactive sandbox.",
          nextLabel: "Next tab: Interactive sandbox \u2192",
        },
        sandbox: {
          label: "INTERACTIVE AGENT TRACER WORKSPACE",
          readout: "Client-side sandbox",
          story:
            "Explore three live multi-agent execution runs inside the browser, with subagent drill-down, unified code diffs, and topology views.",
          nextLabel: "Next tab: 200k memory meter \u2192",
        },
        memory: {
          label: "FOUR-PANE WORKSPACE & 200K MEMORY METER",
          readout: "142k / 200k tokens used",
          story:
            "Tracks live memory usage across chat, subagents, step visualiser, and scheduled jobs, compacting older history before hitting 200k tokens.",
          nextLabel: "Next tab: Execution flow \u2192",
        },
        timeline: {
          label: "AGENT STEP OVERVIEW (CLICK ANY STEP)",
          readout: "Step 02: AI Planner (640ms)",
          story:
            "Turns raw background logs into an interactive visual timeline so engineers can inspect every prompt, reasoning step, and tool call.",
          nextLabel: "Next tab: Product film \u2192",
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

      const tTabOrder = ["film", "sandbox", "memory", "timeline"];
      let tTabIdx = 0;

      const tFilmBarActions = document.getElementById("tracer-film-bar-actions");
      const tFilmStage = document.getElementById("tracer-film-stage");
      const tInlineVideo = document.getElementById("tracer-inline-video");
      const tInlinePlayBtn = document.getElementById("tracer-inline-play-btn");
      const tInlineMuteBtn = document.getElementById("tracer-inline-mute-btn");
      const tInlineSkipBtn = document.getElementById("tracer-inline-skip-btn");
      const tHandoffEl = document.getElementById("tracer-film-handoff");
      const tHandoffFill = document.getElementById("tracer-handoff-progress-fill");
      const tHandoffTryBtn = document.getElementById("tracer-handoff-try-btn");
      const tHandoffReplayBtn = document.getElementById("tracer-handoff-replay-btn");
      const tracerReducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let inlineSrcLoaded = false;
      let inlineFinishedOrSkipped = false;
      let inlineHandoffOpen = false;
      let inlinePendingPlay = false;
      let inlinePendingWithSound = true;
      let inlineRetryCount = 0;
      let inlinePlayToken = 0;
      let inlineHandoffTimer = 0;
      let inlineExitTimer = 0;

      if (tInlineVideo) {
        tInlineVideo.defaultMuted = false;
        tInlineVideo.muted = false;
        tInlineVideo.playsInline = true;
        tInlineVideo.disablePictureInPicture = true;
        if (tInlineVideo.controlsList && typeof tInlineVideo.controlsList.add === "function") {
          tInlineVideo.controlsList.add("nodownload", "noremoteplayback");
        }
      }

      function ensureInlineFilmLoaded() {
        if (!tInlineVideo || inlineSrcLoaded) return;
        const srcEl = tInlineVideo.querySelector("source[data-src]");
        const targetSrc = srcEl ? srcEl.getAttribute("data-src") : tInlineVideo.getAttribute("data-src");
        if (!targetSrc) return;
        inlineSrcLoaded = true;
        tInlineVideo.preload = "auto";
        if (srcEl) {
          srcEl.setAttribute("src", targetSrc);
        } else {
          tInlineVideo.setAttribute("src", targetSrc);
        }
        tInlineVideo.load();
      }

      function hideInlineCaptionsByDefault() {
        if (!tInlineVideo || !tInlineVideo.textTracks) return;
        for (let i = 0; i < tInlineVideo.textTracks.length; i += 1) {
          tInlineVideo.textTracks[i].mode = "disabled";
        }
      }

      function updateInlineFilmUi() {
        if (!tInlineVideo) return;
        const playing = !tInlineVideo.paused && !tInlineVideo.ended;
        const atStart = tInlineVideo.currentTime <= 0.25 || tInlineVideo.ended;
        if (tInlinePlayBtn) {
          tInlinePlayBtn.hidden = playing || inlineHandoffOpen || !atStart;
        }
        if (tInlineMuteBtn) {
          tInlineMuteBtn.hidden = !playing || !tInlineVideo.muted || inlineHandoffOpen;
        }
        if (tInlineSkipBtn) {
          tInlineSkipBtn.hidden = inlineHandoffOpen;
        }
      }

      function clearInlineHandoff() {
        if (inlineHandoffTimer) {
          clearTimeout(inlineHandoffTimer);
          inlineHandoffTimer = 0;
        }
        if (inlineExitTimer) {
          clearTimeout(inlineExitTimer);
          inlineExitTimer = 0;
        }
        inlineHandoffOpen = false;
        if (tHandoffEl) {
          tHandoffEl.classList.remove("is-visible", "is-exiting");
          tHandoffEl.hidden = true;
        }
        if (tHandoffFill) {
          tHandoffFill.classList.remove("is-counting");
        }
        updateInlineFilmUi();
      }

      function pauseInlineFilmInternal() {
        if (!tInlineVideo) return;
        inlinePendingPlay = false;
        releaseVideoPlayback(tInlineVideo);
        if (!tInlineVideo.paused) {
          tInlineVideo.pause();
        }
        updateInlineFilmUi();
      }

      if (tInlineVideo) {
        registerVideoController(tInlineVideo, pauseInlineFilmInternal, {
          ambient: false,
          isPending: () => inlinePendingPlay,
        });
      }

      const retryPendingInlinePlay = () => {
        if (!inlinePendingPlay || !isCurrentVideoToken(tInlineVideo, inlinePlayToken) || tTabOrder[tTabIdx] !== "film" || document.hidden) return;
        inlinePendingPlay = false;
        startInlineFilm({ withSound: inlinePendingWithSound, fromStart: false, isRetry: true });
      };

      function startInlineFilm({ withSound = true, fromStart = false, isRetry = false } = {}) {
        if (!tInlineVideo) return;
        clearInlineHandoff();
        ensureInlineFilmLoaded();
        hideInlineCaptionsByDefault();
        if (fromStart) {
          try {
            tInlineVideo.currentTime = 0;
          } catch (_) {}
        }
        tInlineVideo.playsInline = true;
        tInlineVideo.defaultMuted = !withSound;
        tInlineVideo.muted = !withSound;
        if (!withSound) {
          tInlineVideo.setAttribute("muted", "");
        } else {
          tInlineVideo.removeAttribute("muted");
        }
        const playToken = claimVideoPlayback(tInlineVideo, { stopNarration: withSound });
        inlinePlayToken = playToken;
        inlinePendingPlay = false;
        inlinePendingWithSound = withSound;
        if (!isRetry) inlineRetryCount = 0;
        tInlineVideo.controls = true;
        const p = tInlineVideo.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            if (!isCurrentVideoToken(tInlineVideo, playToken)) {
              if (!tInlineVideo.paused) tInlineVideo.pause();
              updateInlineFilmUi();
              return;
            }
            inlinePendingPlay = false;
            inlineRetryCount = 0;
            updateInlineFilmUi();
          }).catch((err) => {
            if (!isCurrentVideoToken(tInlineVideo, playToken)) {
              updateInlineFilmUi();
              return;
            }
            const errName = err && err.name ? err.name : "";
            if (errName === "AbortError" && tTabOrder[tTabIdx] === "film" && !document.hidden && inlineRetryCount < 2) {
              inlinePendingPlay = true;
              inlineRetryCount += 1;
              if (tInlineVideo.readyState >= 3) {
                requestAnimationFrame(() => retryPendingInlinePlay());
              } else {
                updateInlineFilmUi();
              }
              return;
            }
            if (errName === "NotAllowedError" && withSound) {
              tInlineVideo.defaultMuted = true;
              tInlineVideo.muted = true;
              tInlineVideo.setAttribute("muted", "");
              inlinePendingWithSound = false;
              const retry = tInlineVideo.play();
              if (retry && typeof retry.then === "function") {
                retry.then(() => {
                  if (!isCurrentVideoToken(tInlineVideo, playToken)) {
                    if (!tInlineVideo.paused) tInlineVideo.pause();
                    updateInlineFilmUi();
                    return;
                  }
                  inlineRetryCount = 0;
                  updateInlineFilmUi();
                }).catch((retryErr) => {
                  if (!isCurrentVideoToken(tInlineVideo, playToken)) {
                    updateInlineFilmUi();
                    return;
                  }
                  if (
                    retryErr &&
                    retryErr.name === "AbortError" &&
                    tTabOrder[tTabIdx] === "film" &&
                    !document.hidden &&
                    inlineRetryCount < 2
                  ) {
                    inlinePendingPlay = true;
                    inlineRetryCount += 1;
                    if (tInlineVideo.readyState >= 3) {
                      requestAnimationFrame(() => retryPendingInlinePlay());
                    } else {
                      updateInlineFilmUi();
                    }
                    return;
                  }
                  releaseVideoPlayback(tInlineVideo);
                  if (tInlineVideo.currentTime <= 0.25) tInlineVideo.controls = false;
                  updateInlineFilmUi();
                });
              }
              updateInlineFilmUi();
              return;
            }
            releaseVideoPlayback(tInlineVideo);
            if (tInlineVideo.currentTime <= 0.25) {
              tInlineVideo.controls = false;
            }
            updateInlineFilmUi();
          });
        }
        updateInlineFilmUi();
      }

      function showInlineHandoff() {
        if (!tHandoffEl || tTabOrder[tTabIdx] !== "film") return;
        clearInlineHandoff();
        inlineHandoffOpen = true;
        if (tInlineVideo) tInlineVideo.controls = false;
        tHandoffEl.hidden = false;
        void tHandoffEl.offsetWidth;
        updateInlineFilmUi();
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!inlineHandoffOpen) return;
            tHandoffEl.classList.add("is-visible");
            if (!tracerReducedMotion && tHandoffFill) {
              void tHandoffFill.offsetWidth;
              tHandoffFill.classList.add("is-counting");
              inlineHandoffTimer = window.setTimeout(() => {
                if (!inlineHandoffOpen) return;
                tHandoffEl.classList.add("is-exiting");
                inlineExitTimer = window.setTimeout(() => {
                  if (tTabOrder[tTabIdx] === "film") {
                    selectTracerTab("sandbox");
                  }
                }, 200);
              }, 2400);
            }
          });
        });
      }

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
          : null;
      let pendingTracerAction = null;
      const embTracerFrameInit = document.getElementById("tracer-embedded-iframe");
      if (embTracerFrameInit) {
        embTracerFrameInit.addEventListener("load", () => {
          embTracerFrameInit.dataset.loaded = "1";
          const curTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
          syncSandboxIframesTheme(curTheme);
          if (pendingTracerAction && embTracerFrameInit.contentWindow) {
            const { action, arg } = pendingTracerAction;
            pendingTracerAction = null;
            setTimeout(() => {
              if (sameTargetOrigin && embTracerFrameInit.contentWindow) {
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
        if (sameTargetOrigin && embFrame.dataset.loaded === "1" && embFrame.contentWindow) {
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
        const isFilm = tabKey === "film";
        const isSandbox = tabKey === "sandbox";
        if (tFilmBarActions) tFilmBarActions.hidden = !isFilm;
        if (tDiagramHeader) tDiagramHeader.style.display = isSandbox || isFilm ? "none" : "flex";
        if (tSandboxConsole) tSandboxConsole.style.display = isSandbox ? "flex" : "none";
        if (!isFilm) {
          clearInlineHandoff();
          pauseInlineFilmInternal();
        } else if (tInlineVideo) {
          clearInlineHandoff();
          if (inlineFinishedOrSkipped || tInlineVideo.ended) {
            try {
              tInlineVideo.currentTime = 0;
            } catch (_) {}
            tInlineVideo.controls = false;
          } else if (tInlineVideo.currentTime <= 0.25) {
            tInlineVideo.controls = false;
          }
          updateInlineFilmUi();
        }
        if (isSandbox) {
          const embFrame = document.getElementById("tracer-embedded-iframe");
          if (embFrame && !embFrame.getAttribute("src") && embFrame.dataset.src) {
            embFrame.setAttribute("src", embFrame.dataset.src);
          } else {
            const curTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
            syncSandboxIframesTheme(curTheme);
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
          if (tTabOrder[tTabIdx] === "film") inlineFinishedOrSkipped = true;
          tTabIdx = (tTabIdx + 1) % tTabOrder.length;
          selectTracerTab(tTabOrder[tTabIdx]);
        });
      }

      if (tInlinePlayBtn) {
        tInlinePlayBtn.addEventListener("click", () => {
          inlineFinishedOrSkipped = false;
          startInlineFilm({ withSound: true, fromStart: Boolean(tInlineVideo && tInlineVideo.ended) });
        });
      }
      if (tInlineMuteBtn && tInlineVideo) {
        tInlineMuteBtn.addEventListener("click", () => {
          tInlineVideo.defaultMuted = false;
          tInlineVideo.muted = false;
          tInlineVideo.removeAttribute("muted");
          updateInlineFilmUi();
        });
      }
      if (tInlineSkipBtn) {
        tInlineSkipBtn.addEventListener("click", () => {
          inlineFinishedOrSkipped = true;
          selectTracerTab("sandbox");
        });
      }
      if (tHandoffTryBtn) {
        tHandoffTryBtn.addEventListener("click", () => {
          selectTracerTab("sandbox");
        });
      }
      if (tHandoffReplayBtn && tInlineVideo) {
        tHandoffReplayBtn.addEventListener("click", () => {
          inlineFinishedOrSkipped = false;
          startInlineFilm({ withSound: !tInlineVideo.muted, fromStart: true });
        });
      }
      if (tInlineVideo) {
        tInlineVideo.addEventListener("loadedmetadata", hideInlineCaptionsByDefault);
        tInlineVideo.addEventListener("canplay", retryPendingInlinePlay);
        tInlineVideo.addEventListener("loadeddata", retryPendingInlinePlay);
        tInlineVideo.addEventListener("play", () => {
          if (tInlineVideo.paused) {
            updateInlineFilmUi();
            return;
          }
          inlineFinishedOrSkipped = false;
          inlinePendingPlay = false;
          inlineRetryCount = 0;
          tInlineVideo.controls = true;
          updateInlineFilmUi();
        });
        tInlineVideo.addEventListener("pause", () => {
          updateInlineFilmUi();
        });
        tInlineVideo.addEventListener("volumechange", () => {
          updateInlineFilmUi();
        });
        tInlineVideo.addEventListener("ended", () => {
          inlineFinishedOrSkipped = true;
          showInlineHandoff();
        });

        const observeTarget = tFilmStage || fTracer;
        if (typeof IntersectionObserver === "function") {
          const pauseObs = new IntersectionObserver(
            (entries) => {
              const entry = entries[entries.length - 1];
              if (!entry) return;
              if ((!entry.isIntersecting || entry.intersectionRatio < 0.05) && (!tInlineVideo.paused || inlinePendingPlay)) {
                pauseInlineFilmInternal();
              }
            },
            { threshold: [0, 0.05] }
          );
          pauseObs.observe(observeTarget);
        }

        updateInlineFilmUi();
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
          : null;

      function postToPrepSandbox(action, arg) {
        const embFrame = document.getElementById("prep-embedded-iframe");
        if (prepTargetOrigin && embFrame && embFrame.contentWindow) {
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
        film: {
          title: "BATTERY UQ & XAI KEYNOTE FILM (1:34)",
          readout: "APSIPA ASC 2025",
          story:
            "Watch the 94-second overview film right inside this card, then explore the interactive battery digital twin.",
          nextLabel: "Next tab: Interactive lab \u2192",
        },
        sandbox: {
          title: "INTERACTIVE BATTERY UQ & XAI DIGITAL TWIN (MCMASTER & OXFORD)",
          readout: "95.2% Verified Coverage",
          story:
            "Interactive digital twin plotting CNN State-of-Health forecasts alongside calibrated Adaptive Conformal Inference safety bands and 4-method XAI sensor attributions.",
          nextLabel: "Next tab: Conformal calibration \u2192",
        },
        aci: {
          title: "CONFORMAL CALIBRATION ARCHITECTURE (MC DROPOUT + SENSOR NOISE)",
          readout: "0.012 ECE (95.2% PICP)",
          story:
            "Fuses Monte Carlo Dropout epistemic variance with aleatoric sensor uncertainty via Adaptive Conformal Inference to preserve guaranteed 95.2% empirical coverage under cell drift.",
          nextLabel: "Next tab: Pipeline \u2192",
        },
        overview: {
          title: "END-TO-END UQ & 4-METHOD XAI PIPELINE OVERVIEW",
          readout: "SHAP R\u00b2 = 0.94 Stability",
          story:
            "Rather than outputting a blind single guess, the model wraps every battery health forecast in a verified 95.2% confidence band and highlights voltage and heat impact.",
          nextLabel: "Next tab: Product film \u2192",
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
      const uFilmStage = document.getElementById("uq-film-stage");
      const uInlineVideo = document.getElementById("uq-inline-video");
      const uInlinePlayBtn = document.getElementById("uq-inline-play-btn");
      const uFilmBarActions = document.getElementById("uq-film-bar-actions");
      const uInlineMuteBtn = document.getElementById("uq-inline-mute-btn");
      const uInlineSkipBtn = document.getElementById("uq-inline-skip-btn");
      const uHandoffEl = document.getElementById("uq-film-handoff");
      const uHandoffFill = document.getElementById("uq-handoff-progress-fill");
      const uHandoffTryBtn = document.getElementById("uq-handoff-try-btn");
      const uHandoffReplayBtn = document.getElementById("uq-handoff-replay-btn");
      const uReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const uTabOrder = ["film", "sandbox", "aci", "overview"];
      let uTabIdx = 0;
      const ciOrder = ["90", "95", "99"];
      let ciIdx = 0;
      let isUqBubbleClosed = false;
      let uFilmSrcLoaded = false;
      let uFinishedOrSkipped = false;
      let uHandoffOpen = false;
      let uPendingPlay = false;
      let uPendingWithSound = true;
      let uRetryCount = 0;
      let uPlayToken = 0;
      let uHandoffTimer = 0;
      let uExitTimer = 0;

      if (uInlineVideo) {
        uInlineVideo.defaultMuted = false;
        uInlineVideo.muted = false;
        uInlineVideo.playsInline = true;
        uInlineVideo.disablePictureInPicture = true;
        if (uInlineVideo.controlsList && typeof uInlineVideo.controlsList.add === "function") {
          uInlineVideo.controlsList.add("nodownload", "noremoteplayback");
        }
      }

      const ensureUqFilmLoaded = () => {
        if (!uInlineVideo || uFilmSrcLoaded) return;
        const srcEl = uInlineVideo.querySelector("source[data-src]");
        const targetSrc = srcEl ? srcEl.getAttribute("data-src") : uInlineVideo.getAttribute("data-src");
        if (!targetSrc) return;
        uFilmSrcLoaded = true;
        uInlineVideo.preload = "auto";
        if (srcEl) {
          srcEl.setAttribute("src", targetSrc);
        } else {
          uInlineVideo.setAttribute("src", targetSrc);
        }
        uInlineVideo.load();
      };

      const hideUqCaptionsByDefault = () => {
        if (!uInlineVideo || !uInlineVideo.textTracks) return;
        for (let i = 0; i < uInlineVideo.textTracks.length; i += 1) {
          uInlineVideo.textTracks[i].mode = "disabled";
        }
      };

      const updateUqFilmUi = () => {
        if (!uInlineVideo) return;
        const playing = !uInlineVideo.paused && !uInlineVideo.ended;
        const atStart = uInlineVideo.currentTime <= 0.25 || uInlineVideo.ended;
        if (uInlinePlayBtn) {
          uInlinePlayBtn.hidden = playing || uHandoffOpen || !atStart;
        }
        if (uInlineMuteBtn) {
          uInlineMuteBtn.hidden = !playing || !uInlineVideo.muted || uHandoffOpen;
        }
        if (uInlineSkipBtn) {
          uInlineSkipBtn.hidden = uHandoffOpen;
        }
      };

      const clearUqHandoff = () => {
        if (uHandoffTimer) {
          clearTimeout(uHandoffTimer);
          uHandoffTimer = 0;
        }
        if (uExitTimer) {
          clearTimeout(uExitTimer);
          uExitTimer = 0;
        }
        uHandoffOpen = false;
        if (uHandoffEl) {
          uHandoffEl.classList.remove("is-visible", "is-exiting");
          uHandoffEl.hidden = true;
        }
        if (uHandoffFill) {
          uHandoffFill.classList.remove("is-counting");
        }
        updateUqFilmUi();
      };

      const pauseUqFilmInternal = () => {
        if (!uInlineVideo) return;
        uPendingPlay = false;
        releaseVideoPlayback(uInlineVideo);
        if (!uInlineVideo.paused) {
          uInlineVideo.pause();
        }
        updateUqFilmUi();
      };

      if (uInlineVideo) {
        registerVideoController(uInlineVideo, pauseUqFilmInternal, {
          ambient: false,
          isPending: () => uPendingPlay,
        });
      }

      const retryPendingUqPlay = () => {
        if (!uPendingPlay || !isCurrentVideoToken(uInlineVideo, uPlayToken) || uTabOrder[uTabIdx] !== "film" || document.hidden) return;
        uPendingPlay = false;
        startUqFilm({ withSound: uPendingWithSound, fromStart: false, isRetry: true });
      };

      const startUqFilm = ({ withSound = true, fromStart = false, isRetry = false } = {}) => {
        if (!uInlineVideo) return;
        clearUqHandoff();
        ensureUqFilmLoaded();
        hideUqCaptionsByDefault();
        if (fromStart) {
          try {
            uInlineVideo.currentTime = 0;
          } catch (_) {}
        }
        uInlineVideo.playsInline = true;
        uInlineVideo.defaultMuted = !withSound;
        uInlineVideo.muted = !withSound;
        if (!withSound) {
          uInlineVideo.setAttribute("muted", "");
        } else {
          uInlineVideo.removeAttribute("muted");
        }
        const playToken = claimVideoPlayback(uInlineVideo, { stopNarration: withSound });
        uPlayToken = playToken;
        uPendingPlay = false;
        uPendingWithSound = withSound;
        if (!isRetry) uRetryCount = 0;
        uInlineVideo.controls = true;
        const p = uInlineVideo.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            if (!isCurrentVideoToken(uInlineVideo, playToken)) {
              if (!uInlineVideo.paused) uInlineVideo.pause();
              updateUqFilmUi();
              return;
            }
            uPendingPlay = false;
            uRetryCount = 0;
            updateUqFilmUi();
          }).catch((err) => {
            if (!isCurrentVideoToken(uInlineVideo, playToken)) {
              updateUqFilmUi();
              return;
            }
            const errName = err && err.name ? err.name : "";
            if (errName === "AbortError" && uTabOrder[uTabIdx] === "film" && !document.hidden && uRetryCount < 2) {
              uPendingPlay = true;
              uRetryCount += 1;
              if (uInlineVideo.readyState >= 3) {
                requestAnimationFrame(() => retryPendingUqPlay());
              } else {
                updateUqFilmUi();
              }
              return;
            }
            if (errName === "NotAllowedError" && withSound) {
              uInlineVideo.defaultMuted = true;
              uInlineVideo.muted = true;
              uInlineVideo.setAttribute("muted", "");
              uPendingWithSound = false;
              const retry = uInlineVideo.play();
              if (retry && typeof retry.then === "function") {
                retry.then(() => {
                  if (!isCurrentVideoToken(uInlineVideo, playToken)) {
                    if (!uInlineVideo.paused) uInlineVideo.pause();
                    updateUqFilmUi();
                    return;
                  }
                  uRetryCount = 0;
                  updateUqFilmUi();
                }).catch((retryErr) => {
                  if (!isCurrentVideoToken(uInlineVideo, playToken)) {
                    updateUqFilmUi();
                    return;
                  }
                  if (
                    retryErr &&
                    retryErr.name === "AbortError" &&
                    uTabOrder[uTabIdx] === "film" &&
                    !document.hidden &&
                    uRetryCount < 2
                  ) {
                    uPendingPlay = true;
                    uRetryCount += 1;
                    if (uInlineVideo.readyState >= 3) {
                      requestAnimationFrame(() => retryPendingUqPlay());
                    } else {
                      updateUqFilmUi();
                    }
                    return;
                  }
                  releaseVideoPlayback(uInlineVideo);
                  if (uInlineVideo.currentTime <= 0.25) uInlineVideo.controls = false;
                  updateUqFilmUi();
                });
              }
              updateUqFilmUi();
              return;
            }
            releaseVideoPlayback(uInlineVideo);
            if (uInlineVideo.currentTime <= 0.25) {
              uInlineVideo.controls = false;
            }
            updateUqFilmUi();
          });
        }
        updateUqFilmUi();
      };

      const ensureUqIframeLoaded = () => {
        const embFrame = document.getElementById("uq-embedded-iframe");
        if (embFrame && !embFrame.getAttribute("src") && embFrame.dataset.src) {
          embFrame.setAttribute("src", embFrame.dataset.src);
        } else {
          const curTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
          syncSandboxIframesTheme(curTheme);
        }
      };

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
        const isFilm = tabKey === "film";
        const isSandbox = tabKey === "sandbox";
        if (uFilmBarActions) uFilmBarActions.hidden = !isFilm;
        if (uDiagHeader) {
          uDiagHeader.style.display = isSandbox || isFilm ? "none" : "";
        }
        if (!isFilm) {
          clearUqHandoff();
          pauseUqFilmInternal();
        } else if (uInlineVideo) {
          clearUqHandoff();
          if (uFinishedOrSkipped || uInlineVideo.ended) {
            try {
              uInlineVideo.currentTime = 0;
            } catch (_) {}
            uInlineVideo.controls = false;
          } else if (uInlineVideo.currentTime <= 0.25) {
            uInlineVideo.controls = false;
          }
          updateUqFilmUi();
        }
        if (isSandbox) {
          ensureUqIframeLoaded();
        } else if (tabKey === "overview") {
          requestAnimationFrame(() => selectUqLevel(ciOrder[ciIdx] || "90"));
        }
        if (fTitle) fTitle.textContent = cfg.title;
        if (fReadout) fReadout.textContent = cfg.readout;
        if (uStory) uStory.textContent = cfg.story;
        if (uNextLabel) uNextLabel.textContent = cfg.nextLabel;
      }

      const showUqHandoff = () => {
        if (!uHandoffEl || uTabOrder[uTabIdx] !== "film") return;
        clearUqHandoff();
        uHandoffOpen = true;
        if (uInlineVideo) uInlineVideo.controls = false;
        uHandoffEl.hidden = false;
        void uHandoffEl.offsetWidth;
        updateUqFilmUi();
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!uHandoffOpen) return;
            uHandoffEl.classList.add("is-visible");
            if (!uReduced && uHandoffFill) {
              void uHandoffFill.offsetWidth;
              uHandoffFill.classList.add("is-counting");
              uHandoffTimer = window.setTimeout(() => {
                if (!uHandoffOpen) return;
                uHandoffEl.classList.add("is-exiting");
                uExitTimer = window.setTimeout(() => {
                  if (uTabOrder[uTabIdx] === "film") {
                    selectUqTab("sandbox");
                  }
                }, 200);
              }, 2400);
            }
          });
        });
      };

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
          if (uTabOrder[uTabIdx] === "film") uFinishedOrSkipped = true;
          uTabIdx = (uTabIdx + 1) % uTabOrder.length;
          selectUqTab(uTabOrder[uTabIdx]);
        });
      }

      if (uInlinePlayBtn) {
        uInlinePlayBtn.addEventListener("click", () => {
          uFinishedOrSkipped = false;
          startUqFilm({ withSound: true, fromStart: Boolean(uInlineVideo && uInlineVideo.ended) });
        });
      }
      if (uInlineMuteBtn && uInlineVideo) {
        uInlineMuteBtn.addEventListener("click", () => {
          uInlineVideo.defaultMuted = false;
          uInlineVideo.muted = false;
          uInlineVideo.removeAttribute("muted");
          updateUqFilmUi();
        });
      }
      if (uInlineSkipBtn) {
        uInlineSkipBtn.addEventListener("click", () => {
          uFinishedOrSkipped = true;
          selectUqTab("sandbox");
        });
      }
      if (uHandoffTryBtn) {
        uHandoffTryBtn.addEventListener("click", () => {
          selectUqTab("sandbox");
        });
      }
      if (uHandoffReplayBtn && uInlineVideo) {
        uHandoffReplayBtn.addEventListener("click", () => {
          uFinishedOrSkipped = false;
          startUqFilm({ withSound: !uInlineVideo.muted, fromStart: true });
        });
      }
      if (uInlineVideo) {
        uInlineVideo.addEventListener("loadedmetadata", hideUqCaptionsByDefault);
        uInlineVideo.addEventListener("canplay", retryPendingUqPlay);
        uInlineVideo.addEventListener("loadeddata", retryPendingUqPlay);
        uInlineVideo.addEventListener("play", () => {
          if (uInlineVideo.paused) {
            updateUqFilmUi();
            return;
          }
          uFinishedOrSkipped = false;
          uPendingPlay = false;
          uRetryCount = 0;
          uInlineVideo.controls = true;
          updateUqFilmUi();
        });
        uInlineVideo.addEventListener("pause", updateUqFilmUi);
        uInlineVideo.addEventListener("volumechange", () => {
          updateUqFilmUi();
        });
        uInlineVideo.addEventListener("ended", () => {
          uFinishedOrSkipped = true;
          showUqHandoff();
        });

        const uObserveTarget = uFilmStage || fUq;
        if (typeof IntersectionObserver === "function") {
          const uFilmPauseObs = new IntersectionObserver(
            (entries) => {
              const entry = entries[entries.length - 1];
              if (!entry) return;
              if ((!entry.isIntersecting || entry.intersectionRatio < 0.05) && (!uInlineVideo.paused || uPendingPlay)) {
                pauseUqFilmInternal();
              }
            },
            { threshold: [0, 0.05] }
          );
          uFilmPauseObs.observe(uObserveTarget);
        }

        updateUqFilmUi();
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
      selectUqTab("film");
    }

    const fJumpgate = document.getElementById("flagship-jumpgate-sandbox");
    if (fJumpgate) {
      const jgTabs = Array.from(fJumpgate.querySelectorAll("[data-jg-tab]"));
      const jgScenes = Array.from(fJumpgate.querySelectorAll("[data-jg-scene]"));
      const jgTabOrder = ["topology", "film", "checks", "iam"];
      const jgStory = document.getElementById("jg-live-story");
      const jgNextBtn = document.getElementById("jg-next-tab-btn");
      const jgNextLabel = document.getElementById("jg-next-tab-label");
      const jgMeta = {
        topology: {
          story: "Pick a probe above or click any box in the diagram to trace how private Gemini traffic stays off the public internet.",
          nextLabel: "Next tab: Product film \u2192",
        },
        film: {
          story: "Watch the 55-second Jumpgate film right inside this card, then return straight to the interactive dual-VPC topology.",
          nextLabel: "Next tab: 36/36 checks \u2192",
        },
        checks: {
          story: "Static posture assertions and live egress probes run automatically across layered Terraform before an environment is handed over.",
          nextLabel: "Next tab: Zero-trust IAM \u2192",
        },
        iam: {
          story: "Real authentication and networking edge cases resolved behind the Regional External Application Load Balancer.",
          nextLabel: "Next tab: Dual-VPC topology \u2192",
        },
      };
      let jgIdx = 0;

      const jgFilmStage = document.getElementById("jg-film-stage");
      const jgInlineVideo = document.getElementById("jg-inline-video");
      const jgInlinePlayBtn = document.getElementById("jg-inline-play-btn");
      const jgFilmBarActions = document.getElementById("jg-film-bar-actions");
      const jgInlineMuteBtn = document.getElementById("jg-inline-mute-btn");
      const jgInlineSkipBtn = document.getElementById("jg-inline-skip-btn");
      const jgHandoffEl = document.getElementById("jg-film-handoff");
      const jgHandoffFill = document.getElementById("jg-handoff-progress-fill");
      const jgHandoffTryBtn = document.getElementById("jg-handoff-try-btn");
      const jgHandoffReplayBtn = document.getElementById("jg-handoff-replay-btn");
      const jgReducedMotion =
        typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let jgSrcLoaded = false;
      let jgFinishedOrSkipped = false;
      let jgHandoffOpen = false;
      let jgPendingPlay = false;
      let jgPendingWithSound = true;
      let jgRetryCount = 0;
      let jgPlayToken = 0;
      let jgHandoffTimer = 0;
      let jgExitTimer = 0;

      if (jgInlineVideo) {
        jgInlineVideo.defaultMuted = false;
        jgInlineVideo.muted = false;
        jgInlineVideo.playsInline = true;
        jgInlineVideo.disablePictureInPicture = true;
        if (jgInlineVideo.controlsList && typeof jgInlineVideo.controlsList.add === "function") {
          jgInlineVideo.controlsList.add("nodownload", "noremoteplayback");
        }
      }

      const ensureJgFilmLoaded = () => {
        if (!jgInlineVideo || jgSrcLoaded) return;
        const srcEl = jgInlineVideo.querySelector("source[data-src]");
        const targetSrc = srcEl ? srcEl.getAttribute("data-src") : jgInlineVideo.getAttribute("data-src");
        if (!targetSrc) return;
        jgSrcLoaded = true;
        jgInlineVideo.preload = "auto";
        if (srcEl) {
          srcEl.setAttribute("src", targetSrc);
        } else {
          jgInlineVideo.setAttribute("src", targetSrc);
        }
        jgInlineVideo.load();
      };

      const hideJgCaptionsByDefault = () => {
        if (!jgInlineVideo || !jgInlineVideo.textTracks) return;
        for (let i = 0; i < jgInlineVideo.textTracks.length; i += 1) {
          jgInlineVideo.textTracks[i].mode = "disabled";
        }
      };

      const updateJgFilmUi = () => {
        if (!jgInlineVideo) return;
        const playing = !jgInlineVideo.paused && !jgInlineVideo.ended;
        const atStart = jgInlineVideo.currentTime <= 0.25 || jgInlineVideo.ended;
        if (jgInlinePlayBtn) {
          jgInlinePlayBtn.hidden = playing || jgHandoffOpen || !atStart;
        }
        if (jgInlineMuteBtn) {
          jgInlineMuteBtn.hidden = !playing || !jgInlineVideo.muted || jgHandoffOpen;
        }
        if (jgInlineSkipBtn) {
          jgInlineSkipBtn.hidden = jgHandoffOpen;
        }
      };

      const clearJgHandoff = () => {
        if (jgHandoffTimer) {
          clearTimeout(jgHandoffTimer);
          jgHandoffTimer = 0;
        }
        if (jgExitTimer) {
          clearTimeout(jgExitTimer);
          jgExitTimer = 0;
        }
        jgHandoffOpen = false;
        if (jgHandoffEl) {
          jgHandoffEl.classList.remove("is-visible", "is-exiting");
          jgHandoffEl.hidden = true;
        }
        if (jgHandoffFill) {
          jgHandoffFill.classList.remove("is-counting");
        }
        updateJgFilmUi();
      };

      const pauseJgFilmInternal = () => {
        if (!jgInlineVideo) return;
        jgPendingPlay = false;
        releaseVideoPlayback(jgInlineVideo);
        if (!jgInlineVideo.paused) {
          jgInlineVideo.pause();
        }
        updateJgFilmUi();
      };

      if (jgInlineVideo) {
        registerVideoController(jgInlineVideo, pauseJgFilmInternal, {
          ambient: false,
          isPending: () => jgPendingPlay,
        });
      }

      const retryPendingJgPlay = () => {
        if (!jgPendingPlay || !isCurrentVideoToken(jgInlineVideo, jgPlayToken) || jgTabOrder[jgIdx] !== "film" || document.hidden) return;
        jgPendingPlay = false;
        startJgFilm({ withSound: jgPendingWithSound, fromStart: false, isRetry: true });
      };

      const startJgFilm = ({ withSound = true, fromStart = false, isRetry = false } = {}) => {
        if (!jgInlineVideo) return;
        clearJgHandoff();
        ensureJgFilmLoaded();
        hideJgCaptionsByDefault();
        if (fromStart) {
          try {
            jgInlineVideo.currentTime = 0;
          } catch (_) {}
        }
        jgInlineVideo.playsInline = true;
        jgInlineVideo.defaultMuted = !withSound;
        jgInlineVideo.muted = !withSound;
        if (!withSound) {
          jgInlineVideo.setAttribute("muted", "");
        } else {
          jgInlineVideo.removeAttribute("muted");
        }
        const playToken = claimVideoPlayback(jgInlineVideo, { stopNarration: withSound });
        jgPlayToken = playToken;
        jgPendingPlay = false;
        jgPendingWithSound = withSound;
        if (!isRetry) jgRetryCount = 0;
        jgInlineVideo.controls = true;
        const p = jgInlineVideo.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            if (!isCurrentVideoToken(jgInlineVideo, playToken)) {
              if (!jgInlineVideo.paused) jgInlineVideo.pause();
              updateJgFilmUi();
              return;
            }
            jgPendingPlay = false;
            jgRetryCount = 0;
            updateJgFilmUi();
          }).catch((err) => {
            if (!isCurrentVideoToken(jgInlineVideo, playToken)) {
              updateJgFilmUi();
              return;
            }
            const errName = err && err.name ? err.name : "";
            if (errName === "AbortError" && jgTabOrder[jgIdx] === "film" && !document.hidden && jgRetryCount < 2) {
              jgPendingPlay = true;
              jgRetryCount += 1;
              if (jgInlineVideo.readyState >= 3) {
                requestAnimationFrame(() => retryPendingJgPlay());
              } else {
                updateJgFilmUi();
              }
              return;
            }
            if (errName === "NotAllowedError" && withSound) {
              jgInlineVideo.defaultMuted = true;
              jgInlineVideo.muted = true;
              jgInlineVideo.setAttribute("muted", "");
              jgPendingWithSound = false;
              const retry = jgInlineVideo.play();
              if (retry && typeof retry.then === "function") {
                retry.then(() => {
                  if (!isCurrentVideoToken(jgInlineVideo, playToken)) {
                    if (!jgInlineVideo.paused) jgInlineVideo.pause();
                    updateJgFilmUi();
                    return;
                  }
                  jgRetryCount = 0;
                  updateJgFilmUi();
                }).catch((retryErr) => {
                  if (!isCurrentVideoToken(jgInlineVideo, playToken)) {
                    updateJgFilmUi();
                    return;
                  }
                  if (
                    retryErr &&
                    retryErr.name === "AbortError" &&
                    jgTabOrder[jgIdx] === "film" &&
                    !document.hidden &&
                    jgRetryCount < 2
                  ) {
                    jgPendingPlay = true;
                    jgRetryCount += 1;
                    if (jgInlineVideo.readyState >= 3) {
                      requestAnimationFrame(() => retryPendingJgPlay());
                    } else {
                      updateJgFilmUi();
                    }
                    return;
                  }
                  releaseVideoPlayback(jgInlineVideo);
                  if (jgInlineVideo.currentTime <= 0.25) jgInlineVideo.controls = false;
                  updateJgFilmUi();
                });
              }
              updateJgFilmUi();
              return;
            }
            releaseVideoPlayback(jgInlineVideo);
            if (jgInlineVideo.currentTime <= 0.25) {
              jgInlineVideo.controls = false;
            }
            updateJgFilmUi();
          });
        }
        updateJgFilmUi();
      };

      const jgSvg = document.getElementById("jg-topo-svg");
      const jgSvgWrap = fJumpgate.querySelector(".jg-topo-svg-wrap");
      const jgStatus = document.getElementById("jg-probe-status");
      const jgProbeBtns = Array.from(fJumpgate.querySelectorAll("[data-jg-probe]"));
      const jgFlowItems = jgSvg ? Array.from(jgSvg.querySelectorAll("[data-jg-flow]")) : [];
      const jgNodes = jgSvg ? Array.from(jgSvg.querySelectorAll("[data-jg-node]")) : [];
      const jgBubbleEl = document.getElementById("jg-overview-bubble");
      const jgBubbleKicker = document.getElementById("jg-bubble-kicker");
      const jgBubbleTitle = document.getElementById("jg-bubble-title");
      const jgBubbleDesc = document.getElementById("jg-bubble-desc");
      const jgBubbleCloseBtn = document.getElementById("jg-bubble-close-btn");
      const jgBubbleNextBtn = document.getElementById("jg-bubble-next-btn");
      const jgBubbleNextLabel = document.getElementById("jg-bubble-next-label");
      const jgProbeStatusMap = {
        psc: { status: "HTTP 200 (zero public egress)", cls: "is-pass", defaultNode: "alb" },
        swp: { status: "HTTP 302 via SWP (audit logged)", cls: "is-pass", defaultNode: "swp" },
        block: { status: "403 denied / bypass timeout", cls: "is-block", defaultNode: "bypass" },
      };
      const jgNodeMeta = {
        client: {
          probe: "psc",
          arrowX: "9%",
          kicker: "ENTRY POINT",
          title: "HTTPS traffic only",
          desc: "External callers connect strictly over port 443. Plain HTTP on port 80 is closed, and requests have no direct public route to the underlying Cloud Run service or private network.",
          nextLabel: "Start tour: Front door \u2192",
          nextStep: "alb",
        },
        alb: {
          probe: "psc",
          arrowX: "31%",
          kicker: "STEP 1 OF 6: FRONT DOOR",
          title: "Only encrypted HTTPS traffic gets checked in",
          desc: "Incoming requests arrive on port 443 through the Regional External Application Load Balancer (port 80 is closed). Managed TLS encrypts the connection while Cloud Armor WAF checks the canonical Host header and blocks common SQL injection and cross-site scripting attacks (HTTP 403) before traffic reaches the app.",
          nextLabel: "Next bubble: Hardened app \u2192",
          nextStep: "cloudrun",
        },
        cloudrun: {
          probe: "psc",
          arrowX: "49%",
          kicker: "STEP 2 OF 6: HARDENED APP",
          title: "The application runs locked down and pinned",
          desc: "Traffic reaches Cloud Run through a Serverless NEG. Each container is built in multiple stages, runs as a non-root user (UID 10001), and is pinned to an exact SHA-256 digest so an unreviewed image cannot slip in silently.",
          nextLabel: "Next bubble: Private AI link \u2192",
          nextStep: "psc",
        },
        psc: {
          probe: "psc",
          arrowX: "66%",
          kicker: "STEP 3 OF 6: PRIVATE AI LINK",
          title: "Gemini calls never touch the public internet",
          desc: "Instead of routing over the open web, Cloud Run sends Direct VPC Egress traffic straight into a Private Service Connect endpoint with private DNS resolution, keeping Google API and Gemini platform requests inside Google's private network.",
          nextLabel: "Next bubble: Outbound proxy \u2192",
          nextStep: "swp",
        },
        gemini: {
          probe: "psc",
          arrowX: "89%",
          kicker: "PRIVATE DESTINATION",
          title: "Gemini platform in Singapore",
          desc: "Model inference and Google API requests arrive privately over Private Service Connect in the Singapore region, keeping prompts and responses off the public internet (HTTP 200 verified).",
          nextLabel: "Next bubble: Outbound proxy \u2192",
          nextStep: "swp",
        },
        selftest: {
          probe: "swp",
          keepProbes: ["swp", "block"],
          arrowX: "9%",
          kicker: "REVISION SELF-TEST",
          title: "Automated egress check on every revision",
          desc: "Each new revision runs a startup self-test inside the isolated egress VPC, testing an allowlisted host, a blocked host, and a direct proxy-bypass attempt, then writing structured JSON evidence to Cloud Logging.",
          nextLabel: "Next bubble: Outbound proxy \u2192",
          nextStep: "swp",
        },
        egressrun: {
          probe: "swp",
          keepProbes: ["swp", "block"],
          arrowX: "31%",
          kicker: "INTERNAL WORKLOAD",
          title: "Isolated egress service with no public URL",
          desc: "Configured with ingress=internal inside the separate egress VPC so it cannot be reached from the open internet. It sits in a workload subnet that has no Cloud NAT route attached.",
          nextLabel: "Next bubble: Outbound proxy \u2192",
          nextStep: "swp",
        },
        swp: {
          probe: "swp",
          arrowX: "50%",
          kicker: "STEP 4 OF 6: OUTBOUND PROXY",
          title: "Every external request passes an allowlist checkpoint",
          desc: "A separate internal-only egress VPC handles traffic leaving Google Cloud. Outbound calls must pass through the regional Secure Web Proxy, which permits only allowlisted domains (returning HTTP 302 in verification) and logs every request in gateway audit logs.",
          nextLabel: "Next bubble: Scoped exit \u2192",
          nextStep: "nat",
        },
        nat: {
          probe: "swp",
          arrowX: "67%",
          kicker: "STEP 5 OF 6: SCOPED EXIT",
          title: "Cloud NAT serves the proxy, never the workload",
          desc: "Proxy environment variables alone are only advisory. Jumpgate scopes Cloud NAT strictly to the Secure Web Proxy and proxy-only subnets (excluding the Cloud Run workload subnet), so the only route to the public internet runs through the proxy.",
          nextLabel: "Next bubble: Blocked bypass \u2192",
          nextStep: "bypass",
        },
        bypass: {
          probe: "block",
          danger: true,
          arrowX: "58%",
          kicker: "STEP 6 OF 6: BLOCKED BYPASS",
          title: "Trying to skip the proxy fails closed",
          desc: "Unapproved domains are rejected with HTTP 403 by Secure Web Proxy. Even if code ignores proxy settings completely (trust_env=False), the connection times out because the workload subnet has no Cloud NAT route and explicit default-deny firewall policies block it.",
          nextLabel: "Close bubble",
          nextStep: "__close__",
        },
        approved: {
          probe: "swp",
          arrowX: "89%",
          kicker: "ALLOWLISTED HOST",
          title: "Approved external destinations",
          desc: "Only domains listed in the Secure Web Proxy policy can be reached after exiting through proxy-scoped Cloud NAT. The runtime probe confirms HTTP 302 along with a gateway audit log entry.",
          nextLabel: "Next bubble: Blocked bypass \u2192",
          nextStep: "bypass",
        },
        blocked: {
          probe: "block",
          danger: true,
          arrowX: "89%",
          kicker: "DENIED OR DROPPED",
          title: "Blocked domains and dropped bypasses",
          desc: "Non-allowlisted hosts get an HTTP 403 response from Secure Web Proxy (logged for audit). Direct bypass attempts without the proxy time out with no Cloud NAT path out.",
          nextLabel: "Restart tour: Front door \u2192",
          nextStep: "alb",
        },
      };
      let activeJgProbe = "psc";
      let activeJgNodeKey = "alb";
      let isJgBubbleClosed = false;

      const applyJgProbe = (probe) => {
        const cfg = jgProbeStatusMap[probe];
        if (!cfg || !jgSvg) return;
        activeJgProbe = probe;
        jgSvg.setAttribute("data-probe", probe);
        jgProbeBtns.forEach((b) => {
          const on = b.getAttribute("data-jg-probe") === probe;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        jgFlowItems.forEach((el) => {
          const flows = (el.getAttribute("data-jg-flow") || "").split(/\s+/);
          el.classList.toggle("is-active", flows.includes(probe));
        });
        if (jgStatus) {
          jgStatus.textContent = cfg.status;
          jgStatus.classList.remove("is-pass", "is-block");
          jgStatus.classList.add(cfg.cls);
        }
      };

      const positionJgBubbleArrow = () => {
        if (!jgBubbleEl || isJgBubbleClosed || jgBubbleEl.style.display === "none") return;
        const meta = jgNodeMeta[activeJgNodeKey];
        if (!meta) return;
        let arrowVal = meta.arrowX;
        const activeEl = jgNodes.find((n) => n.getAttribute("data-jg-node") === activeJgNodeKey);
        if (activeEl && typeof activeEl.getBoundingClientRect === "function") {
          const nRect = activeEl.getBoundingClientRect();
          const bRect = jgBubbleEl.getBoundingClientRect();
          if (nRect.width > 0 && bRect.width > 0) {
            const px = Math.max(24, Math.min(bRect.width - 24, nRect.left + nRect.width / 2 - bRect.left));
            arrowVal = Math.round(px) + "px";
          }
        }
        jgBubbleEl.style.setProperty("--step-arrow-x", arrowVal);
      };

      const selectJgNode = (key, opts) => {
        const meta = jgNodeMeta[key];
        if (!meta) return;
        activeJgNodeKey = key;
        if (opts && opts.reopen) isJgBubbleClosed = false;
        const keepCurrent = Array.isArray(meta.keepProbes) && meta.keepProbes.includes(activeJgProbe);
        if (!keepCurrent && activeJgProbe !== meta.probe) {
          applyJgProbe(meta.probe);
        }
        jgNodes.forEach((n) => {
          const isMatch = n.getAttribute("data-jg-node") === key;
          n.classList.toggle("is-selected", isMatch);
          n.setAttribute("aria-pressed", isMatch ? "true" : "false");
        });
        if (jgBubbleEl) {
          jgBubbleEl.classList.toggle("is-danger", Boolean(meta.danger));
          jgBubbleEl.style.display = isJgBubbleClosed ? "none" : "";
          if (jgBubbleKicker) jgBubbleKicker.textContent = meta.kicker;
          if (jgBubbleTitle) jgBubbleTitle.textContent = meta.title;
          if (jgBubbleDesc) jgBubbleDesc.textContent = meta.desc;
          if (jgBubbleNextLabel) jgBubbleNextLabel.textContent = meta.nextLabel;
          if (opts && opts.reopen && jgSvgWrap && jgSvgWrap.scrollWidth > jgSvgWrap.clientWidth + 4) {
            const activeEl = jgNodes.find((n) => n.getAttribute("data-jg-node") === key);
            if (activeEl && typeof activeEl.getBoundingClientRect === "function") {
              const nRect = activeEl.getBoundingClientRect();
              const wRect = jgSvgWrap.getBoundingClientRect();
              if (nRect.left < wRect.left + 12 || nRect.right > wRect.right - 12) {
                const prevScroll = jgSvgWrap.scrollLeft;
                const maxScroll = jgSvgWrap.scrollWidth - jgSvgWrap.clientWidth;
                const desired = prevScroll + (nRect.left + nRect.width / 2) - (wRect.left + wRect.width / 2);
                const targetScroll = Math.max(0, Math.min(maxScroll, desired));
                const reduced = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                jgSvgWrap.scrollTo({ left: targetScroll, behavior: reduced ? "auto" : "smooth" });
                const bRect = jgBubbleEl.getBoundingClientRect();
                if (bRect.width > 0) {
                  const delta = targetScroll - prevScroll;
                  const px = Math.max(24, Math.min(bRect.width - 24, nRect.left + nRect.width / 2 - delta - bRect.left));
                  jgBubbleEl.style.setProperty("--step-arrow-x", Math.round(px) + "px");
                  return;
                }
              }
            }
          }
          positionJgBubbleArrow();
        }
      };

      const selectJgTab = (key) => {
        if (!jgMeta[key]) return;
        jgIdx = Math.max(0, jgTabOrder.indexOf(key));
        jgTabs.forEach((b) => {
          const active = b.getAttribute("data-jg-tab") === key;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        jgScenes.forEach((s) => {
          s.classList.toggle("is-active", s.getAttribute("data-jg-scene") === key);
        });
        const isFilm = key === "film";
        if (jgFilmBarActions) jgFilmBarActions.hidden = !isFilm;
        if (!isFilm) {
          clearJgHandoff();
          pauseJgFilmInternal();
        } else if (jgInlineVideo) {
          clearJgHandoff();
          if (jgFinishedOrSkipped || jgInlineVideo.ended) {
            try {
              jgInlineVideo.currentTime = 0;
            } catch (_) {}
            jgInlineVideo.controls = false;
          } else if (jgInlineVideo.currentTime <= 0.25) {
            jgInlineVideo.controls = false;
          }
          updateJgFilmUi();
        }
        if (jgStory) jgStory.textContent = jgMeta[key].story;
        if (jgNextLabel) jgNextLabel.textContent = jgMeta[key].nextLabel;
        if (key === "topology" && !isJgBubbleClosed) {
          requestAnimationFrame(positionJgBubbleArrow);
        }
      };

      const showJgHandoff = () => {
        if (!jgHandoffEl || jgTabOrder[jgIdx] !== "film") return;
        clearJgHandoff();
        jgHandoffOpen = true;
        if (jgInlineVideo) jgInlineVideo.controls = false;
        jgHandoffEl.hidden = false;
        void jgHandoffEl.offsetWidth;
        updateJgFilmUi();
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!jgHandoffOpen) return;
            jgHandoffEl.classList.add("is-visible");
            if (!jgReducedMotion && jgHandoffFill) {
              void jgHandoffFill.offsetWidth;
              jgHandoffFill.classList.add("is-counting");
              jgHandoffTimer = window.setTimeout(() => {
                if (!jgHandoffOpen) return;
                jgHandoffEl.classList.add("is-exiting");
                jgExitTimer = window.setTimeout(() => {
                  if (jgTabOrder[jgIdx] === "film") {
                    selectJgTab("topology");
                  }
                }, 200);
              }, 2400);
            }
          });
        });
      };

      jgTabs.forEach((b) => b.addEventListener("click", () => selectJgTab(b.getAttribute("data-jg-tab"))));
      if (jgNextBtn) {
        jgNextBtn.addEventListener("click", () => {
          if (jgTabOrder[jgIdx] === "film") jgFinishedOrSkipped = true;
          selectJgTab(jgTabOrder[(jgIdx + 1) % jgTabOrder.length]);
        });
      }

      if (jgInlinePlayBtn) {
        jgInlinePlayBtn.addEventListener("click", () => {
          jgFinishedOrSkipped = false;
          startJgFilm({ withSound: true, fromStart: Boolean(jgInlineVideo && jgInlineVideo.ended) });
        });
      }
      if (jgInlineMuteBtn && jgInlineVideo) {
        jgInlineMuteBtn.addEventListener("click", () => {
          jgInlineVideo.defaultMuted = false;
          jgInlineVideo.muted = false;
          jgInlineVideo.removeAttribute("muted");
          updateJgFilmUi();
        });
      }
      if (jgInlineSkipBtn) {
        jgInlineSkipBtn.addEventListener("click", () => {
          jgFinishedOrSkipped = true;
          selectJgTab("topology");
        });
      }
      if (jgHandoffTryBtn) {
        jgHandoffTryBtn.addEventListener("click", () => {
          selectJgTab("topology");
        });
      }
      if (jgHandoffReplayBtn && jgInlineVideo) {
        jgHandoffReplayBtn.addEventListener("click", () => {
          jgFinishedOrSkipped = false;
          startJgFilm({ withSound: !jgInlineVideo.muted, fromStart: true });
        });
      }
      if (jgInlineVideo) {
        jgInlineVideo.addEventListener("loadedmetadata", hideJgCaptionsByDefault);
        jgInlineVideo.addEventListener("canplay", retryPendingJgPlay);
        jgInlineVideo.addEventListener("loadeddata", retryPendingJgPlay);
        jgInlineVideo.addEventListener("play", () => {
          if (jgInlineVideo.paused) {
            updateJgFilmUi();
            return;
          }
          jgFinishedOrSkipped = false;
          jgPendingPlay = false;
          jgRetryCount = 0;
          jgInlineVideo.controls = true;
          updateJgFilmUi();
        });
        jgInlineVideo.addEventListener("pause", updateJgFilmUi);
        jgInlineVideo.addEventListener("volumechange", () => {
          updateJgFilmUi();
        });
        jgInlineVideo.addEventListener("ended", () => {
          jgFinishedOrSkipped = true;
          showJgHandoff();
        });

        const jgObserveTarget = jgFilmStage || fJumpgate;
        if (typeof IntersectionObserver === "function") {
          const jgPauseObs = new IntersectionObserver(
            (entries) => {
              const entry = entries[entries.length - 1];
              if (!entry) return;
              if ((!entry.isIntersecting || entry.intersectionRatio < 0.05) && (!jgInlineVideo.paused || jgPendingPlay)) {
                pauseJgFilmInternal();
              }
            },
            { threshold: [0, 0.05] }
          );
          jgPauseObs.observe(jgObserveTarget);
        }

        updateJgFilmUi();
      }

      jgNodes.forEach((node) => {
        const key = node.getAttribute("data-jg-node");
        node.addEventListener("click", () => selectJgNode(key, { reopen: true }));
        node.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectJgNode(key, { reopen: true });
          }
        });
      });

      if (jgBubbleCloseBtn) {
        jgBubbleCloseBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          isJgBubbleClosed = true;
          if (jgBubbleEl) jgBubbleEl.style.display = "none";
        });
      }

      if (jgBubbleNextBtn) {
        jgBubbleNextBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const meta = jgNodeMeta[activeJgNodeKey];
          if (meta && meta.nextStep === "__close__") {
            isJgBubbleClosed = true;
            if (jgBubbleEl) jgBubbleEl.style.display = "none";
          } else if (meta && meta.nextStep) {
            selectJgNode(meta.nextStep, { reopen: true });
          }
        });
      }

      jgProbeBtns.forEach((b) => {
        b.addEventListener("click", () => {
          const probe = b.getAttribute("data-jg-probe");
          const cfg = jgProbeStatusMap[probe];
          if (!cfg) return;
          applyJgProbe(probe);
          selectJgNode(cfg.defaultNode, { reopen: true });
        });
      });

      if (jgSvgWrap) {
        jgSvgWrap.addEventListener("scrollend", positionJgBubbleArrow, { passive: true });
      }
      window.addEventListener("resize", positionJgBubbleArrow, { passive: true });

      const jgFilterBtns = Array.from(fJumpgate.querySelectorAll("[data-jg-check-filter]"));
      const jgCheckRows = Array.from(fJumpgate.querySelectorAll("[data-jg-check-type]"));
      jgFilterBtns.forEach((b) => {
        b.addEventListener("click", () => {
          const kind = b.getAttribute("data-jg-check-filter") || "all";
          jgFilterBtns.forEach((x) => {
            const on = x === b;
            x.classList.toggle("active", on);
            x.setAttribute("aria-pressed", on ? "true" : "false");
          });
          jgCheckRows.forEach((row) => {
            row.hidden = kind !== "all" && row.getAttribute("data-jg-check-type") !== kind;
          });
        });
      });
      selectJgTab("topology");
      applyJgProbe("psc");
      selectJgNode("alb", { reopen: false });
      requestAnimationFrame(positionJgBubbleArrow);
    }

    const fAlgo = document.getElementById("flagship-algo-sandbox");
    if (fAlgo) {
      const aTabs = Array.from(fAlgo.querySelectorAll("[data-algo-tab]"));
      const aScenes = Array.from(fAlgo.querySelectorAll("[data-algo-scene]"));
      const aTabOrder = ["demo", "film", "runtime", "metrics"];
      const aStory = document.getElementById("algo-live-story");
      const aNextBtn = document.getElementById("algo-next-tab-btn");
      const aNextLabel = document.getElementById("algo-next-tab-label");
      const aVideo = document.getElementById("algo-showcase-video");
      const aToggleBtn = document.getElementById("algo-demo-toggle-btn");
      const aToggleLabel = document.getElementById("algo-demo-toggle-label");
      const aBarActions = document.getElementById("algo-demo-bar-actions");
      const aFilmStage = document.getElementById("algo-film-stage");
      const aInlineVideo = document.getElementById("algo-inline-video");
      const aInlinePlayBtn = document.getElementById("algo-inline-play-btn");
      const aFilmBarActions = document.getElementById("algo-film-bar-actions");
      const aInlineMuteBtn = document.getElementById("algo-inline-mute-btn");
      const aInlineSkipBtn = document.getElementById("algo-inline-skip-btn");
      const aHandoffEl = document.getElementById("algo-film-handoff");
      const aHandoffFill = document.getElementById("algo-handoff-progress-fill");
      const aHandoffTryBtn = document.getElementById("algo-handoff-try-btn");
      const aHandoffReplayBtn = document.getElementById("algo-handoff-replay-btn");
      const aReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const aConn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      const aSaveData = Boolean(
        aConn && (aConn.saveData || aConn.effectiveType === "slow-2g" || aConn.effectiveType === "2g")
      );
      let aLoaded = false;
      let aUserPaused = aReduced || aSaveData;
      let aInView = false;
      let aIdx = 0;
      let aFilmSrcLoaded = false;
      let aFinishedOrSkipped = false;
      let aHandoffOpen = false;
      let aPendingPlay = false;
      let aPendingWithSound = true;
      let aRetryCount = 0;
      let aPlayToken = 0;
      let aHandoffTimer = 0;
      let aExitTimer = 0;
      const aMeta = {
        demo: {
          story: "A quick look around the live workspace. Launch the full app to run Python 3 and SQLite 3 directly in your browser, completely offline.",
          nextLabel: "Next tab: Product film \u2192",
        },
        film: {
          story: "Watch the 50-second Algo Studio film right inside this card, then inspect the WebAssembly runtime and AST pipeline.",
          nextLabel: "Next tab: AST & runtime \u2192",
        },
        runtime: {
          story: "Click any stage above to see how code execution, step tracing, and saved progress stay inside your browser.",
          nextLabel: "Next tab: Curriculum & tests \u2192",
        },
        metrics: {
          story: "Ships as both a standalone GitHub Pages web app and a local developer sidecar, checked by one shared 60-test suite.",
          nextLabel: "Next tab: Walkthrough \u2192",
        },
      };

      if (aInlineVideo) {
        aInlineVideo.defaultMuted = false;
        aInlineVideo.muted = false;
        aInlineVideo.playsInline = true;
        aInlineVideo.disablePictureInPicture = true;
        if (aInlineVideo.controlsList && typeof aInlineVideo.controlsList.add === "function") {
          aInlineVideo.controlsList.add("nodownload", "noremoteplayback");
        }
      }

      const ensureAlgoFilmLoaded = () => {
        if (!aInlineVideo || aFilmSrcLoaded) return;
        const srcEl = aInlineVideo.querySelector("source[data-src]");
        const targetSrc = srcEl ? srcEl.getAttribute("data-src") : aInlineVideo.getAttribute("data-src");
        if (!targetSrc) return;
        aFilmSrcLoaded = true;
        aInlineVideo.preload = "auto";
        if (srcEl) {
          srcEl.setAttribute("src", targetSrc);
        } else {
          aInlineVideo.setAttribute("src", targetSrc);
        }
        aInlineVideo.load();
      };

      const hideAlgoCaptionsByDefault = () => {
        if (!aInlineVideo || !aInlineVideo.textTracks) return;
        for (let i = 0; i < aInlineVideo.textTracks.length; i += 1) {
          aInlineVideo.textTracks[i].mode = "disabled";
        }
      };

      const updateAlgoFilmUi = () => {
        if (!aInlineVideo) return;
        const playing = !aInlineVideo.paused && !aInlineVideo.ended;
        const atStart = aInlineVideo.currentTime <= 0.25 || aInlineVideo.ended;
        if (aInlinePlayBtn) {
          aInlinePlayBtn.hidden = playing || aHandoffOpen || !atStart;
        }
        if (aInlineMuteBtn) {
          aInlineMuteBtn.hidden = !playing || !aInlineVideo.muted || aHandoffOpen;
        }
        if (aInlineSkipBtn) {
          aInlineSkipBtn.hidden = aHandoffOpen;
        }
      };

      const clearAlgoHandoff = () => {
        if (aHandoffTimer) {
          clearTimeout(aHandoffTimer);
          aHandoffTimer = 0;
        }
        if (aExitTimer) {
          clearTimeout(aExitTimer);
          aExitTimer = 0;
        }
        aHandoffOpen = false;
        if (aHandoffEl) {
          aHandoffEl.classList.remove("is-visible", "is-exiting");
          aHandoffEl.hidden = true;
        }
        if (aHandoffFill) {
          aHandoffFill.classList.remove("is-counting");
        }
        updateAlgoFilmUi();
      };

      const pauseAlgoFilmInternal = () => {
        if (!aInlineVideo) return;
        aPendingPlay = false;
        releaseVideoPlayback(aInlineVideo);
        if (!aInlineVideo.paused) {
          aInlineVideo.pause();
        }
        updateAlgoFilmUi();
      };

      if (aInlineVideo) {
        registerVideoController(aInlineVideo, pauseAlgoFilmInternal, {
          ambient: false,
          isPending: () => aPendingPlay,
        });
      }

      const retryPendingAlgoPlay = () => {
        if (!aPendingPlay || !isCurrentVideoToken(aInlineVideo, aPlayToken) || aTabOrder[aIdx] !== "film" || document.hidden) return;
        aPendingPlay = false;
        startAlgoFilm({ withSound: aPendingWithSound, fromStart: false, isRetry: true });
      };

      const startAlgoFilm = ({ withSound = true, fromStart = false, isRetry = false } = {}) => {
        if (!aInlineVideo) return;
        clearAlgoHandoff();
        ensureAlgoFilmLoaded();
        hideAlgoCaptionsByDefault();
        if (fromStart) {
          try {
            aInlineVideo.currentTime = 0;
          } catch (_) {}
        }
        aInlineVideo.playsInline = true;
        aInlineVideo.defaultMuted = !withSound;
        aInlineVideo.muted = !withSound;
        if (!withSound) {
          aInlineVideo.setAttribute("muted", "");
        } else {
          aInlineVideo.removeAttribute("muted");
        }
        const playToken = claimVideoPlayback(aInlineVideo, { stopNarration: withSound });
        aPlayToken = playToken;
        aPendingPlay = false;
        aPendingWithSound = withSound;
        if (!isRetry) aRetryCount = 0;
        aInlineVideo.controls = true;
        const p = aInlineVideo.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            if (!isCurrentVideoToken(aInlineVideo, playToken)) {
              if (!aInlineVideo.paused) aInlineVideo.pause();
              updateAlgoFilmUi();
              return;
            }
            aPendingPlay = false;
            aRetryCount = 0;
            updateAlgoFilmUi();
          }).catch((err) => {
            if (!isCurrentVideoToken(aInlineVideo, playToken)) {
              updateAlgoFilmUi();
              return;
            }
            const errName = err && err.name ? err.name : "";
            if (errName === "AbortError" && aTabOrder[aIdx] === "film" && !document.hidden && aRetryCount < 2) {
              aPendingPlay = true;
              aRetryCount += 1;
              if (aInlineVideo.readyState >= 3) {
                requestAnimationFrame(() => retryPendingAlgoPlay());
              } else {
                updateAlgoFilmUi();
              }
              return;
            }
            if (errName === "NotAllowedError" && withSound) {
              aInlineVideo.defaultMuted = true;
              aInlineVideo.muted = true;
              aInlineVideo.setAttribute("muted", "");
              aPendingWithSound = false;
              const retry = aInlineVideo.play();
              if (retry && typeof retry.then === "function") {
                retry.then(() => {
                  if (!isCurrentVideoToken(aInlineVideo, playToken)) {
                    if (!aInlineVideo.paused) aInlineVideo.pause();
                    updateAlgoFilmUi();
                    return;
                  }
                  aRetryCount = 0;
                  updateAlgoFilmUi();
                }).catch((retryErr) => {
                  if (!isCurrentVideoToken(aInlineVideo, playToken)) {
                    updateAlgoFilmUi();
                    return;
                  }
                  if (
                    retryErr &&
                    retryErr.name === "AbortError" &&
                    aTabOrder[aIdx] === "film" &&
                    !document.hidden &&
                    aRetryCount < 2
                  ) {
                    aPendingPlay = true;
                    aRetryCount += 1;
                    if (aInlineVideo.readyState >= 3) {
                      requestAnimationFrame(() => retryPendingAlgoPlay());
                    } else {
                      updateAlgoFilmUi();
                    }
                    return;
                  }
                  releaseVideoPlayback(aInlineVideo);
                  if (aInlineVideo.currentTime <= 0.25) aInlineVideo.controls = false;
                  updateAlgoFilmUi();
                });
              }
              updateAlgoFilmUi();
              return;
            }
            releaseVideoPlayback(aInlineVideo);
            if (aInlineVideo.currentTime <= 0.25) {
              aInlineVideo.controls = false;
            }
            updateAlgoFilmUi();
          });
        }
        updateAlgoFilmUi();
      };

      if (aVideo) {
        aVideo.defaultMuted = true;
        aVideo.muted = true;
        aVideo.playsInline = true;
        aVideo.disablePictureInPicture = true;
        if (aVideo.controlsList && typeof aVideo.controlsList.add === "function") {
          aVideo.controlsList.add("nodownload", "noremoteplayback");
        }
      }

      const syncAlgoToggleUi = (isPaused) => {
        if (!aToggleBtn) return;
        aToggleBtn.setAttribute("aria-pressed", isPaused ? "true" : "false");
        aToggleBtn.setAttribute("aria-label", isPaused ? "Play Algo Studio preview loop" : "Pause Algo Studio preview loop");
        if (aToggleLabel) aToggleLabel.textContent = isPaused ? "Play" : "Pause";
      };

      if (aVideo) {
        registerVideoController(
          aVideo,
          () => {
            releaseVideoPlayback(aVideo);
            if (!aVideo.paused) aVideo.pause();
            syncAlgoToggleUi(true);
          },
          { ambient: true }
        );
      }

      const ensureAlgoVideoLoaded = () => {
        if (!aVideo || aLoaded) return;
        const srcEl = aVideo.querySelector("source[data-src]");
        if (srcEl) {
          srcEl.setAttribute("src", srcEl.getAttribute("data-src"));
          aVideo.preload = "auto";
          aVideo.load();
          aLoaded = true;
        }
      };

      const canAlgoAutoPlay = (allowUserOverride = false) =>
        aTabOrder[aIdx] === "demo" &&
        aInView &&
        !aUserPaused &&
        !document.hidden &&
        (allowUserOverride || !hasActiveNonAmbientVideo(aVideo));

      const syncAlgoVideo = ({ userInitiated = false } = {}) => {
        if (!aVideo) return;
        const shouldPlay = canAlgoAutoPlay(userInitiated);
        if (shouldPlay) {
          ensureAlgoVideoLoaded();
          let playToken = 0;
          if (userInitiated) {
            playToken = claimVideoPlayback(aVideo, { stopNarration: false });
          }
          aVideo.defaultMuted = true;
          aVideo.muted = true;
          const p = aVideo.play();
          if (p && typeof p.then === "function") {
            p.then(() => {
              const invalidated = userInitiated
                ? !isCurrentVideoToken(aVideo, playToken) || !canAlgoAutoPlay(true)
                : !canAlgoAutoPlay(false);
              if (invalidated) {
                if (userInitiated && isCurrentVideoToken(aVideo, playToken)) {
                  releaseVideoPlayback(aVideo);
                }
                if (!aVideo.paused) aVideo.pause();
                syncAlgoToggleUi(true);
                return;
              }
              syncAlgoToggleUi(aVideo.paused);
            }).catch((err) => {
              if (err && err.name === "AbortError" && canAlgoAutoPlay(userInitiated)) {
                aVideo.addEventListener("canplay", () => syncAlgoVideo({ userInitiated }), { once: true });
                return;
              }
              if (userInitiated && isCurrentVideoToken(aVideo, playToken)) {
                releaseVideoPlayback(aVideo);
              }
              syncAlgoToggleUi(true);
            });
          } else {
            syncAlgoToggleUi(aVideo.paused);
          }
        } else {
          if (activeVideoEl === aVideo) {
            releaseVideoPlayback(aVideo);
          }
          if (!aVideo.paused) aVideo.pause();
          syncAlgoToggleUi(true);
        }
      };

      syncAlgoAmbientReel = () => syncAlgoVideo();

      if (aToggleBtn) {
        aToggleBtn.addEventListener("click", () => {
          const currentlyPaused = aVideo ? aVideo.paused : aUserPaused;
          if (currentlyPaused) {
            aUserPaused = false;
            aInView = true;
            syncAlgoVideo({ userInitiated: true });
          } else {
            aUserPaused = true;
            syncAlgoVideo({ userInitiated: false });
          }
        });
      }

      const selectAlgoTab = (key) => {
        if (!aMeta[key]) return;
        aIdx = Math.max(0, aTabOrder.indexOf(key));
        aTabs.forEach((b) => {
          const active = b.getAttribute("data-algo-tab") === key;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        aScenes.forEach((s) => {
          s.classList.toggle("is-active", s.getAttribute("data-algo-scene") === key);
        });
        const isFilm = key === "film";
        if (aBarActions) aBarActions.hidden = key !== "demo";
        if (aFilmBarActions) aFilmBarActions.hidden = !isFilm;
        if (!isFilm) {
          clearAlgoHandoff();
          pauseAlgoFilmInternal();
        } else if (aInlineVideo) {
          clearAlgoHandoff();
          if (aFinishedOrSkipped || aInlineVideo.ended) {
            try {
              aInlineVideo.currentTime = 0;
            } catch (_) {}
            aInlineVideo.controls = false;
          } else if (aInlineVideo.currentTime <= 0.25) {
            aInlineVideo.controls = false;
          }
          updateAlgoFilmUi();
        }
        if (aStory) aStory.textContent = aMeta[key].story;
        if (aNextLabel) aNextLabel.textContent = aMeta[key].nextLabel;
        syncAlgoVideo();
      };

      const showAlgoHandoff = () => {
        if (!aHandoffEl || aTabOrder[aIdx] !== "film") return;
        clearAlgoHandoff();
        aHandoffOpen = true;
        if (aInlineVideo) aInlineVideo.controls = false;
        aHandoffEl.hidden = false;
        void aHandoffEl.offsetWidth;
        updateAlgoFilmUi();
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!aHandoffOpen) return;
            aHandoffEl.classList.add("is-visible");
            if (!aReduced && aHandoffFill) {
              void aHandoffFill.offsetWidth;
              aHandoffFill.classList.add("is-counting");
              aHandoffTimer = window.setTimeout(() => {
                if (!aHandoffOpen) return;
                aHandoffEl.classList.add("is-exiting");
                aExitTimer = window.setTimeout(() => {
                  if (aTabOrder[aIdx] === "film") {
                    selectAlgoTab("runtime");
                  }
                }, 200);
              }, 2400);
            }
          });
        });
      };

      aTabs.forEach((b) => b.addEventListener("click", () => selectAlgoTab(b.getAttribute("data-algo-tab"))));
      if (aNextBtn) {
        aNextBtn.addEventListener("click", () => {
          if (aTabOrder[aIdx] === "film") aFinishedOrSkipped = true;
          selectAlgoTab(aTabOrder[(aIdx + 1) % aTabOrder.length]);
        });
      }

      if (aInlinePlayBtn) {
        aInlinePlayBtn.addEventListener("click", () => {
          aFinishedOrSkipped = false;
          startAlgoFilm({ withSound: true, fromStart: Boolean(aInlineVideo && aInlineVideo.ended) });
        });
      }
      if (aInlineMuteBtn && aInlineVideo) {
        aInlineMuteBtn.addEventListener("click", () => {
          aInlineVideo.defaultMuted = false;
          aInlineVideo.muted = false;
          aInlineVideo.removeAttribute("muted");
          updateAlgoFilmUi();
        });
      }
      if (aInlineSkipBtn) {
        aInlineSkipBtn.addEventListener("click", () => {
          aFinishedOrSkipped = true;
          selectAlgoTab("runtime");
        });
      }
      if (aHandoffTryBtn) {
        aHandoffTryBtn.addEventListener("click", () => {
          selectAlgoTab("runtime");
        });
      }
      if (aHandoffReplayBtn && aInlineVideo) {
        aHandoffReplayBtn.addEventListener("click", () => {
          aFinishedOrSkipped = false;
          startAlgoFilm({ withSound: !aInlineVideo.muted, fromStart: true });
        });
      }
      if (aInlineVideo) {
        aInlineVideo.addEventListener("loadedmetadata", hideAlgoCaptionsByDefault);
        aInlineVideo.addEventListener("canplay", retryPendingAlgoPlay);
        aInlineVideo.addEventListener("loadeddata", retryPendingAlgoPlay);
        aInlineVideo.addEventListener("play", () => {
          if (aInlineVideo.paused) {
            updateAlgoFilmUi();
            return;
          }
          aFinishedOrSkipped = false;
          aPendingPlay = false;
          aRetryCount = 0;
          aInlineVideo.controls = true;
          updateAlgoFilmUi();
        });
        aInlineVideo.addEventListener("pause", updateAlgoFilmUi);
        aInlineVideo.addEventListener("volumechange", () => {
          updateAlgoFilmUi();
        });
        aInlineVideo.addEventListener("ended", () => {
          aFinishedOrSkipped = true;
          showAlgoHandoff();
        });

        const aObserveTarget = aFilmStage || fAlgo;
        if (typeof IntersectionObserver === "function") {
          const aFilmPauseObs = new IntersectionObserver(
            (entries) => {
              const entry = entries[entries.length - 1];
              if (!entry) return;
              if ((!entry.isIntersecting || entry.intersectionRatio < 0.05) && (!aInlineVideo.paused || aPendingPlay)) {
                pauseAlgoFilmInternal();
              }
            },
            { threshold: [0, 0.05] }
          );
          aFilmPauseObs.observe(aObserveTarget);
        }

        updateAlgoFilmUi();
      }

      if (aVideo && typeof IntersectionObserver === "function") {
        const aObs = new IntersectionObserver(
          (entries) => {
            const entry = entries[entries.length - 1];
            if (!entry) return;
            aInView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
            syncAlgoVideo();
          },
          { threshold: [0, 0.15] }
        );
        aObs.observe(aVideo);
      }
      document.addEventListener("visibilitychange", () => syncAlgoVideo());

      const aStepBtns = Array.from(fAlgo.querySelectorAll("[data-algo-step]"));
      const aStepTitle = document.getElementById("algo-runtime-title");
      const aStepDesc = document.getElementById("algo-runtime-desc");
      const aSteps = {
        editor: {
          title: "1. Local editor and prompt suite",
          desc: "286 Python and SQLite problems grouped into a 120-day track, paired with starter signatures, constraints, and instant keyboard run shortcuts.",
        },
        wasm: {
          title: "2. Sandboxed Pyodide WebAssembly runtime",
          desc: "Compiles Python 3 and SQLite 3 directly in the browser instead of a remote code-execution server, eliminating backend cost, cold starts, and remote sandbox exposure.",
        },
        ast: {
          title: "3. Custom AST step tracer and Big-O fitter",
          desc: "Steps through execution frame by frame to draw call stacks, heap graphs, and object pointers alongside empirical runtime curves fitted across scaled inputs.",
        },
        sync: {
          title: "4. Offline PWA storage and private Gist sync",
          desc: "Persists progress offline with atomic 0o600 writes in the local sidecar build and optional private GitHub Gist synchronisation across browsers.",
        },
      };
      aStepBtns.forEach((b) => {
        b.addEventListener("click", () => {
          const k = b.getAttribute("data-algo-step");
          if (!aSteps[k]) return;
          aStepBtns.forEach((x) => {
            const on = x === b;
            x.classList.toggle("is-active", on);
            x.setAttribute("aria-pressed", on ? "true" : "false");
          });
          if (aStepTitle) aStepTitle.textContent = aSteps[k].title;
          if (aStepDesc) aStepDesc.textContent = aSteps[k].desc;
        });
      });

      syncAlgoToggleUi(aUserPaused);
      selectAlgoTab("demo");
    }
  }

  let sandboxDelegationReady = false;

  function attachSandboxControls() {
    if (sandboxDelegationReady) return;
    sandboxDelegationReady = true;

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
        const algoReadouts = {
          pwa: "Pyodide WASM: Python 3 & SQLite offline",
          ast: "AST Tracer: Live stack frames & heap pointers",
          bigo: "Big-O Fitter: Empirical O(n log n) curve",
        };
        box.querySelectorAll("button[data-algo-mode]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-algo-mode") === mode);
        });
        box.querySelectorAll("g[data-algo-mode]").forEach((g) => {
          g.classList.toggle("is-selected", g.getAttribute("data-algo-mode") === mode);
        });
        const readoutEl = box.querySelector('[data-role="readout-algo-studio"]');
        if (readoutEl && algoReadouts[mode]) readoutEl.textContent = algoReadouts[mode];
      }
    });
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

    const createTimeoutSignal = (ms) =>
      typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
        ? AbortSignal.timeout(ms)
        : undefined;

    try {
      const fetchOpts = { cache: "no-cache" };
      const sig = createTimeoutSignal(5000);
      if (sig) fetchOpts.signal = sig;
      const res = await fetch("./projects.json", fetchOpts);
      if (res.ok) {
        const payload = await res.json();
        if (payload && typeof payload === "object") {
          if (payload.config && typeof payload.config === "object") {
            if (typeof payload.config.githubUsername === "string") {
              config.githubUsername = payload.config.githubUsername;
            }
            if (typeof payload.config.autoDiscoverNewGithubRepos === "boolean") {
              config.autoDiscoverNewGithubRepos = payload.config.autoDiscoverNewGithubRepos;
            }
            if (Array.isArray(payload.config.excludedRepos)) {
              config.excludedRepos = payload.config.excludedRepos;
            }
          }
          if (Array.isArray(payload.projects) && payload.projects.length > 0) {
            PROJECTS.length = 0;
            payload.projects.forEach((item) => {
              if (item && typeof item === "object" && typeof item.id === "string") {
                PROJECTS.push(item);
              }
            });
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
      try {
        const cachedRaw = sessionStorage.getItem(cacheKey);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw);
          if (parsed && Array.isArray(parsed.data) && Date.now() - parsed.ts < 15 * 60 * 1000) {
            repos = parsed.data;
          }
        }
      } catch (_storageErr) {
        /* Ignore storage restrictions or malformed cache */
      }

      if (!repos) {
        const ghOpts = {};
        const ghSig = createTimeoutSignal(6000);
        if (ghSig) ghOpts.signal = ghSig;
        const ghRes = await fetch(
          `https://api.github.com/users/${encodeURIComponent(config.githubUsername)}/repos?sort=updated&per_page=100`,
          ghOpts
        );
        if (ghRes.ok) {
          const parsedGh = await ghRes.json();
          if (Array.isArray(parsedGh)) {
            repos = parsedGh;
            try {
              sessionStorage.setItem(
                cacheKey,
                JSON.stringify({ ts: Date.now(), data: repos })
              );
            } catch (_quotaErr) {
              /* Ignore storage quota or privacy-mode errors */
            }
          }
        }
      }

      if (!Array.isArray(repos)) return;

      const repoMetaByUrl = new Map();
      const monthFormatter = new Intl.DateTimeFormat("en-GB", {
        month: "short",
        year: "numeric",
      });
      repos.forEach((repo) => {
        if (!repo || !repo.html_url) return;
        const cleanUrl = sanitizeGithubRepoUrl(repo.html_url, config.githubUsername);
        if (!cleanUrl) return;
        let pushedLabel = "";
        if (repo.pushed_at) {
          const parsedDate = new Date(repo.pushed_at);
          if (!Number.isNaN(parsedDate.getTime())) {
            const stars = Number(repo.stargazers_count) || 0;
            const dateText = `Updated ${monthFormatter.format(parsedDate)}`;
            pushedLabel = stars > 0 ? `${dateText}, ${stars} ${stars === 1 ? "star" : "stars"}` : dateText;
          }
        }
        repoMetaByUrl.set(cleanUrl.toLowerCase(), { pushedLabel });
      });

      let enrichedAny = false;
      PROJECTS.forEach((proj) => {
        const key = String(proj.repoUrl || "").toLowerCase().replace(/\/+$/, "");
        const meta = repoMetaByUrl.get(key);
        if (meta && meta.pushedLabel && proj.pushedLabel !== meta.pushedLabel) {
          proj.pushedLabel = meta.pushedLabel;
          enrichedAny = true;
        }
      });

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
        const htmlUrl = sanitizeGithubRepoUrl(repo.html_url, config.githubUsername);
        if (!htmlUrl || knownUrls.has(htmlUrl.toLowerCase())) return;

        const category = inferRepoCategory(repo);
        const createdYear = repo.created_at ? new Date(repo.created_at).getFullYear() : NaN;
        const year = Number.isFinite(createdYear)
          ? String(createdYear)
          : String(new Date().getFullYear());
        const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [];
        const stack = [
          ...(repo.language ? [repo.language] : []),
          ...topics,
        ].slice(0, 4);
        if (stack.length === 0) stack.push("GitHub");

        const meta = repoMetaByUrl.get(htmlUrl.toLowerCase());
        PROJECTS.push({
          id: sanitizeDomSlug(repo.name) || "repo",
          title: formatRepoSlugToTitle(repo.name),
          category,
          categoryLabel: getCategoryLabel(category),
          year,
          pushedLabel: meta ? meta.pushedLabel : "",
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
      } else if (enrichedAny) {
        PROJECTS.forEach((proj) => {
          if (!proj.pushedLabel) return;
          const card = document.getElementById(`project-${sanitizeDomSlug(proj.id)}`);
          if (!card) return;
          const metaLine = card.querySelector(".project-meta-line");
          if (!metaLine) return;
          let badge = metaLine.querySelector(".project-freshness");
          if (!badge) {
            badge = document.createElement("span");
            badge.className = "project-freshness";
            metaLine.appendChild(badge);
          }
          badge.textContent = proj.pushedLabel;
        });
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

  const reducedMotionScrollQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  function prefersReducedMotion() {
    return Boolean(reducedMotionScrollQuery && reducedMotionScrollQuery.matches);
  }

  function getScrollBehavior(forceInstant) {
    return forceInstant || prefersReducedMotion() ? "auto" : "smooth";
  }

  function scrollToTarget(targetOrId, opts = {}) {
    const el =
      typeof targetOrId === "string"
        ? document.getElementById(targetOrId.replace(/^#/, ""))
        : targetOrId;
    if (!el || typeof el.scrollIntoView !== "function") return false;
    el.scrollIntoView({
      behavior: getScrollBehavior(Boolean(opts.instant)),
      block: opts.block || "start",
      inline: opts.inline || "nearest",
    });
    return true;
  }

  let recordScrollReturnOrigin = () => {};
  let clearScrollReturnOrigin = () => {};
  let scrollPageToTop = (fromKeyboard) => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    if (fromKeyboard) {
      document.getElementById("top")?.focus({ preventScroll: true });
    }
  };

  /* Apple-Style Scroll-Driven 3D Stage Physics Across All Stages */
  function initHeroScrollPhysics() {
    const allStages = Array.from(
      document.querySelectorAll(".hero-stage, .repo-showcase.scroll-stage")
    ).filter((stage) => !stage.classList.contains("showcase-editorial"));
    const cachedStageNodes = allStages
      .map((stage) => ({
        stage,
        deck: stage.querySelector(".hardware-deck"),
        wordmark: stage.querySelector(".metallic-wordmark"),
      }))
      .filter(({ deck, wordmark }) => Boolean(deck && wordmark));

    function updateScrollPhysics() {
      const scrollY = window.scrollY || window.pageYOffset;
      const vh = Math.max(window.innerHeight || 800, 500);

      cachedStageNodes.forEach(({ stage, deck, wordmark }, idx) => {
        const stageRect = stage.getBoundingClientRect();
        if (stageRect.bottom < -160 || stageRect.top > vh + 160) return;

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

    if (cachedStageNodes.length) {
      onViewportScroll(updateScrollPhysics);
      updateScrollPhysics();
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        let targetEl = document.getElementById(href.slice(1));
        if (!targetEl && href.startsWith("#project-")) {
          setFilterCategory("all", false);
          targetEl = document.getElementById(href.slice(1));
        }
        if (targetEl) {
          e.preventDefault();
          const isSkip = anchor.classList.contains("skip-link");
          const isTopLink = href === "#top";
          if (!isSkip && !isTopLink) {
            if (href.startsWith("#project-")) {
              const label = anchor.closest("#showcase-jumpgate")
                ? "Back to Jumpgate"
                : anchor.closest("#showcase-algo-studio")
                  ? "Back to Algo Studio"
                  : anchor.closest("#showcase-agent-tracer")
                    ? "Back to Agent Tracer"
                    : "Back";
              recordScrollReturnOrigin(label, window.scrollY || 0, targetEl);
            } else if (anchor.closest("#publications")) {
              recordScrollReturnOrigin("Back to Research", window.scrollY || 0, targetEl);
            }
          }
          if (anchor.closest(".nav-links, .nav-brand")) {
            clearScrollReturnOrigin();
          }
          if (isTopLink && !isSkip) {
            scrollPageToTop(e.detail === 0);
          } else {
            scrollToTarget(targetEl, { instant: isSkip });
            if (isSkip && typeof targetEl.focus === "function") {
              targetEl.focus({ preventScroll: true });
            }
          }
        }
      });
    });

    /* Keep stage surfaces calm without cursor-tracked wordmark glow */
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
    queueSharedScrollFrame();
  }

  function setProjectsView(mode, animate) {
    const validModes = ["showcase", "grid", "list"];
    const nextMode = validModes.includes(mode) ? mode : "list";
    const grid = document.getElementById("projects-grid");
    const switcher = document.getElementById("projects-view-switcher");
    const pill = document.getElementById("view-pill-bg");
    const buttons = document.querySelectorAll("#projects-view-switcher .view-switch-btn");

    if (grid) {
      const prevMode = grid.getAttribute("data-view");
      grid.setAttribute("data-view", nextMode);
      if (animate && prevMode && prevMode !== nextMode) {
        grid.classList.remove("is-view-switching");
        void grid.offsetWidth;
        grid.classList.add("is-view-switching");
      }
    }

    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-view-mode") === nextMode;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    const activeBtn = document.querySelector("#projects-view-switcher .view-switch-btn.active");
    syncSlidingPill(switcher, pill, activeBtn);

    try {
      localStorage.setItem("eliaslim_projects_view_pref", nextMode);
    } catch (_) {}
    queueSharedScrollFrame();
  }

  function initProjectsViewSwitcher() {
    const switcher = document.getElementById("projects-view-switcher");
    const pill = document.getElementById("view-pill-bg");
    const grid = document.getElementById("projects-grid");
    const buttons = document.querySelectorAll("#projects-view-switcher .view-switch-btn");
    if (!switcher || !grid || buttons.length === 0) return;

    let savedView = "list";
    try {
      const stored = localStorage.getItem("eliaslim_projects_view_pref");
      if (stored === "showcase" || stored === "grid" || stored === "list") {
        savedView = stored;
      }
    } catch (_) {}

    function updateActiveViewPill() {
      const activeBtn = switcher.querySelector(".view-switch-btn.active");
      syncSlidingPill(switcher, pill, activeBtn);
    }

    grid.addEventListener("animationend", (ev) => {
      if (ev.target === grid && ev.animationName === "projectViewSettle") {
        grid.classList.remove("is-view-switching");
      }
    });

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setProjectsView(btn.getAttribute("data-view-mode") || "list", true);
      });
    });

    setProjectsView(savedView, false);
    window.addEventListener("resize", updateActiveViewPill, { passive: true });
    requestAnimationFrame(updateActiveViewPill);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateActiveViewPill);
    }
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
    const mobileSectionEl = document.getElementById("nav-mobile-section");
    const mobileSectionLabels = {
      top: "Profile",
      journey: "Experience",
      featured: "Featured",
      projects: "All projects",
      publications: "Research",
      stack: "Toolkit",
    };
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
      if (mobileSectionEl) {
        const nextText = mobileSectionLabels[activeSectionId] || "Profile";
        if (mobileSectionEl.textContent !== nextText) {
          mobileSectionEl.textContent = nextText;
        }
        const showLabel = (window.scrollY || window.pageYOffset || 0) > 140;
        mobileSectionEl.classList.toggle("is-visible", showLabel);
      }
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
        }, prefersReducedMotion() ? 60 : 720);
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
        : null;
    document
      .querySelectorAll("#tracer-embedded-iframe, #prep-embedded-iframe, #uq-embedded-iframe")
      .forEach((frame) => {
        try {
          if (frame.contentDocument && frame.contentDocument.documentElement) {
            frame.contentDocument.documentElement.setAttribute("data-theme", clean);
          }
          if (targetOrigin && frame.contentWindow) {
            frame.contentWindow.postMessage({ type: "setTheme", theme: clean }, targetOrigin);
          }
        } catch (_) {}
      });
  }

  let studioCanvasController = null;

  const videoPauseHandlers = new Map();
  let activeVideoEl = null;
  let videoPlaySeq = 0;
  let isCoordinatingPause = false;
  let cachedFilmBackdropEl = null;
  let cachedCloserBackdropEl = null;
  const lastAudibleByVideo = new WeakMap();

  function registerVideoController(videoEl, pauseFn, { ambient = false, isPending = null } = {}) {
    if (!videoEl || typeof pauseFn !== "function") return;
    videoPauseHandlers.set(videoEl, {
      pause: pauseFn,
      ambient: Boolean(ambient),
      isPending: typeof isPending === "function" ? isPending : null,
    });
  }

  function unregisterVideoController(videoEl) {
    if (!videoEl) return;
    videoPauseHandlers.delete(videoEl);
    releaseVideoPlayback(videoEl);
  }

  function hasActiveNonAmbientVideo(excludeEl = null) {
    if (!cachedFilmBackdropEl) cachedFilmBackdropEl = document.getElementById("film-modal-backdrop");
    if (!cachedCloserBackdropEl) cachedCloserBackdropEl = document.getElementById("closer-look-backdrop");
    if (cachedFilmBackdropEl?.classList.contains("is-open")) {
      return true;
    }
    if (
      cachedCloserBackdropEl?.classList.contains("is-open") &&
      !(excludeEl && cachedCloserBackdropEl.contains(excludeEl))
    ) {
      return true;
    }
    for (const [v, meta] of videoPauseHandlers) {
      if (!v.isConnected) {
        videoPauseHandlers.delete(v);
        continue;
      }
      if (v === excludeEl) continue;
      if (v === activeVideoEl && meta && !meta.ambient && meta.isPending && meta.isPending()) {
        return true;
      }
      if (v.paused || v.ended) continue;
      if (!meta || !meta.ambient || v === activeVideoEl) {
        return true;
      }
    }
    return false;
  }

  function pauseOtherVideos(exceptEl = null, { stopNarration = false, includeAmbient = true } = {}) {
    if (isCoordinatingPause) return;
    isCoordinatingPause = true;
    try {
      const priorActive = activeVideoEl;
      const priorMeta = priorActive ? videoPauseHandlers.get(priorActive) : null;
      if (
        priorActive &&
        priorActive !== exceptEl &&
        (includeAmbient || !priorMeta || !priorMeta.ambient)
      ) {
        releaseVideoPlayback(priorActive);
      }
      videoPauseHandlers.forEach((meta, videoEl) => {
        if (!videoEl.isConnected) {
          videoPauseHandlers.delete(videoEl);
          return;
        }
        if (videoEl === exceptEl) return;
        if (!includeAmbient && meta.ambient) return;
        try {
          meta.pause();
        } catch (_) {}
      });
      document.querySelectorAll("video").forEach((videoEl) => {
        if (videoEl === exceptEl) return;
        const meta = videoPauseHandlers.get(videoEl);
        if (!includeAmbient && meta && meta.ambient) return;
        if (!videoEl.paused) {
          try {
            videoEl.pause();
          } catch (_) {}
        }
      });
      if (stopNarration && typeof stopSharedNarrationFn === "function") {
        stopSharedNarrationFn();
      }
    } finally {
      isCoordinatingPause = false;
    }
  }

  function claimVideoPlayback(videoEl, { stopNarration = false } = {}) {
    videoPlaySeq += 1;
    activeVideoEl = videoEl || null;
    pauseOtherVideos(videoEl || null, { stopNarration, includeAmbient: true });
    return videoPlaySeq;
  }

  function releaseVideoPlayback(videoEl) {
    if (videoEl && activeVideoEl === videoEl) {
      activeVideoEl = null;
      videoPlaySeq += 1;
    }
  }

  function isCurrentVideoToken(videoEl, token) {
    return activeVideoEl === videoEl && videoPlaySeq === token;
  }

  function initGlobalVideoCoordinator() {
    document.addEventListener(
      "play",
      (event) => {
        const target = event.target;
        if (!target || target.tagName !== "VIDEO") return;
        if (target.paused || target.ended) return;
        lastAudibleByVideo.set(target, !target.muted && target.volume > 0);
        const meta = videoPauseHandlers.get(target);
        if (meta && meta.ambient && target !== activeVideoEl) {
          if (hasActiveNonAmbientVideo(target)) {
            try {
              meta.pause();
            } catch (_) {
              target.pause();
            }
            return;
          }
          pauseOtherVideos(target, { stopNarration: false, includeAmbient: true });
          return;
        }
        if (target !== activeVideoEl) {
          videoPlaySeq += 1;
          activeVideoEl = target;
        }
        pauseOtherVideos(target, {
          stopNarration: !target.muted && target.volume > 0,
          includeAmbient: true,
        });
      },
      true
    );

    const handleStop = (event) => {
      const target = event.target;
      if (!target || target.tagName !== "VIDEO") return;
      const meta = videoPauseHandlers.get(target);
      if (event.type === "pause" && meta && meta.isPending && meta.isPending()) return;
      if (target === activeVideoEl && (target.paused || target.ended)) {
        releaseVideoPlayback(target);
      }
    };
    document.addEventListener("ended", handleStop, true);
    document.addEventListener("pause", handleStop, true);

    document.addEventListener(
      "volumechange",
      (event) => {
        const target = event.target;
        if (!target || target.tagName !== "VIDEO") return;
        const audible = !target.muted && target.volume > 0;
        const wasAudible = Boolean(lastAudibleByVideo.get(target));
        lastAudibleByVideo.set(target, audible);
        if (audible && !target.paused && !target.ended && (!wasAudible || target !== activeVideoEl)) {
          if (target !== activeVideoEl) {
            videoPlaySeq += 1;
            activeVideoEl = target;
          }
          pauseOtherVideos(target, { stopNarration: true, includeAmbient: true });
        }
      },
      true
    );

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        pauseOtherVideos(null, { stopNarration: false, includeAmbient: true });
      }
    });
  }

  function applyTheme(theme) {
    const cleanTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", cleanTheme);

    const themeMeta = document.getElementById("meta-theme-color");
    if (themeMeta) {
      themeMeta.setAttribute("content", cleanTheme === "dark" ? "#0b0d11" : "#ffffff");
    }

    try {
      localStorage.setItem("eliaslim_theme_pref", cleanTheme);
    } catch (_) {}

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        cleanTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
      );
      themeBtn.setAttribute("aria-pressed", cleanTheme === "dark" ? "true" : "false");
    }

    syncSandboxIframesTheme(cleanTheme);
    if (typeof syncHeroAmbientTheme === "function") {
      syncHeroAmbientTheme(cleanTheme);
    }
    if (typeof activeFoldRunRedraw === "function") {
      activeFoldRunRedraw();
    }
    if (studioCanvasController && typeof studioCanvasController.redraw === "function") {
      studioCanvasController.redraw();
    }
  }

  function applyStyleMode(styleMode) {
    const cleanStyle = styleMode === "studio" ? "studio" : "minimal";
    document.documentElement.setAttribute("data-style", cleanStyle);

    try {
      localStorage.setItem("eliaslim_style_pref", cleanStyle);
    } catch (_) {}

    const studioBtn = document.getElementById("studio-toggle-btn");
    if (studioBtn) {
      const isStudio = cleanStyle === "studio";
      studioBtn.classList.toggle("is-active", isStudio);
      studioBtn.setAttribute("aria-pressed", isStudio ? "true" : "false");
    }

    if (studioCanvasController && typeof studioCanvasController.setActive === "function") {
      studioCanvasController.setActive(cleanStyle === "studio");
    }
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  function toggleStudioMode() {
    const cur = document.documentElement.getAttribute("data-style");
    applyStyleMode(cur === "studio" ? "minimal" : "studio");
  }

  function initStudioBackdropCanvas() {
    const canvas = document.getElementById("studio-backdrop-canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const FACETS = [
      { pts: [[0.02, 0.06], [0.24, 0.02], [0.18, 0.36], [0.01, 0.28]], depth: 1.0, tone: "blue" },
      { pts: [[0.14, 0.18], [0.36, 0.11], [0.30, 0.48], [0.08, 0.42]], depth: 1.5, tone: "glass" },
      { pts: [[0.72, 0.04], [0.97, 0.10], [0.91, 0.42], [0.68, 0.30]], depth: 1.2, tone: "sky" },
      { pts: [[0.64, 0.22], [0.89, 0.17], [0.98, 0.56], [0.74, 0.52]], depth: 1.7, tone: "neutral" },
      { pts: [[0.35, 0.03], [0.58, 0.01], [0.51, 0.31], [0.28, 0.24]], depth: 0.85, tone: "neutral" },
      { pts: [[0.46, 0.24], [0.69, 0.16], [0.63, 0.49], [0.41, 0.41]], depth: 1.35, tone: "blue" },
      { pts: [[0.04, 0.56], [0.27, 0.50], [0.22, 0.90], [0.01, 0.82]], depth: 1.45, tone: "sky" },
      { pts: [[0.75, 0.58], [0.97, 0.52], [0.99, 0.92], [0.70, 0.84]], depth: 1.15, tone: "glass" },
    ];

    let active = false;
    let cssW = window.innerWidth || 1280;
    let cssH = window.innerHeight || 800;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let scrollDrift = 0;
    let rafId = 0;

    function resize() {
      cssW = Math.max(320, window.innerWidth || 1280);
      cssH = Math.max(400, window.innerHeight || 800);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (active) draw();
    }

    function draw() {
      ctx.clearRect(0, 0, cssW, cssH);
      if (!active) return;

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const palette = isDark
        ? {
            blue: "rgba(41, 151, 255, 0.14)",
            sky: "rgba(56, 189, 248, 0.11)",
            neutral: "rgba(148, 163, 184, 0.08)",
            glass: "rgba(255, 255, 255, 0.06)",
            stroke: "rgba(148, 163, 184, 0.16)",
            crease: "rgba(82, 168, 255, 0.18)",
          }
        : {
            blue: "rgba(0, 102, 204, 0.09)",
            sky: "rgba(14, 165, 233, 0.085)",
            neutral: "rgba(15, 23, 42, 0.05)",
            glass: "rgba(255, 255, 255, 0.62)",
            stroke: "rgba(15, 23, 42, 0.11)",
            crease: "rgba(0, 102, 204, 0.09)",
          };

      for (let i = 0; i < FACETS.length; i += 1) {
        const facet = FACETS[i];
        const dx = curX * 18 * facet.depth * (i % 2 === 0 ? 1 : -0.8);
        const dy = (curY * 12 + scrollDrift) * facet.depth;

        ctx.beginPath();
        for (let j = 0; j < facet.pts.length; j += 1) {
          const x = facet.pts[j][0] * cssW + dx;
          const y = facet.pts[j][1] * cssH + dy;
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = palette[facet.tone];
        ctx.fill();
        ctx.lineWidth = 1.15;
        ctx.strokeStyle = palette.stroke;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(facet.pts[0][0] * cssW + dx, facet.pts[0][1] * cssH + dy);
        ctx.lineTo(facet.pts[2][0] * cssW + dx, facet.pts[2][1] * cssH + dy);
        ctx.strokeStyle = palette.crease;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
    }

    function tick() {
      if (!active) {
        rafId = 0;
        return;
      }
      curX += (targetX - curX) * 0.1;
      curY += (targetY - curY) * 0.1;
      draw();
      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function onPointerMove(e) {
      if (!active || reducedMotion) return;
      targetX = (e.clientX / Math.max(1, cssW) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, cssH) - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function onScrollUpdate() {
      if (!active || reducedMotion) return;
      const y = window.scrollY || window.pageYOffset || 0;
      scrollDrift = Math.sin(y * 0.0012) * 18;
      draw();
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    onViewportScroll(onScrollUpdate);

    return {
      setActive(nextActive) {
        active = Boolean(nextActive);
        if (active) {
          resize();
        } else {
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
          ctx.clearRect(0, 0, cssW, cssH);
        }
      },
      redraw() {
        if (active) draw();
      },
    };
  }

  const MODAL_ORDER = ["cmd-backdrop", "film-modal-backdrop", "closer-look-backdrop"];
  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), video[controls]';

  function getTopOpenModal() {
    for (let i = 0; i < MODAL_ORDER.length; i += 1) {
      const el = document.getElementById(MODAL_ORDER[i]);
      if (el && el.classList.contains("is-open")) return el;
    }
    return null;
  }

  function syncModalA11y() {
    const topModal = getTopOpenModal();
    const bgTargets = [
      document.getElementById("site-header"),
      document.getElementById("top"),
      document.getElementById("apple-stage-dock"),
      document.querySelector(".site-footer"),
    ];
    bgTargets.forEach((node) => {
      if (!node) return;
      if ("inert" in node) node.inert = Boolean(topModal);
      if (topModal) {
        node.setAttribute("aria-hidden", "true");
      } else {
        node.removeAttribute("aria-hidden");
      }
    });
    MODAL_ORDER.forEach((id) => {
      const modal = document.getElementById(id);
      if (!modal) return;
      const shouldInert = Boolean(topModal && modal !== topModal);
      if ("inert" in modal) modal.inert = shouldInert;
    });
    ["featured-subnav", "back-to-top-btn", "scroll-return-chip"].forEach((id) => {
      const ctrl = document.getElementById(id);
      if (ctrl && "inert" in ctrl) {
        ctrl.inert = Boolean(topModal);
      }
    });
    queueSharedScrollFrame();
  }

  function initModalFocusTrap() {
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const topModal = getTopOpenModal();
      if (!topModal) return;
      const focusables = Array.from(topModal.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !topModal.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !topModal.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  function initPortraitAndMobilePolish() {
    const portrait = document.getElementById("about-portrait-img");
    const portraitFrame = document.getElementById("about-portrait-frame");
    const portraitTarget = portraitFrame || portrait;
    const protectedMediaSelector =
      "img, video, audio, .about-portrait-frame, .tracer-film-stage, .film-video-frame, .closer-look-demo-video, .algo-demo-stage";
    const blockProtectedMediaAction = (ev) => {
      if (ev.target && typeof ev.target.closest === "function" && ev.target.closest(protectedMediaSelector)) {
        ev.preventDefault();
      }
    };
    document.addEventListener("contextmenu", blockProtectedMediaAction);
    document.addEventListener("dragstart", blockProtectedMediaAction);
    if (portraitTarget) {
      portraitTarget.addEventListener("selectstart", (ev) => ev.preventDefault());
    }
    if (portrait) {
      const hideBrokenPortrait = () => {
        if (portraitFrame) portraitFrame.style.display = "none";
        portrait.style.display = "none";
        portrait.closest(".about-editorial-grid")?.classList.add("no-portrait");
      };
      portrait.addEventListener("error", hideBrokenPortrait, { once: true });
      if (portrait.complete && portrait.naturalWidth === 0) {
        hideBrokenPortrait();
      }
    }

    const isApple = /Mac|iPhone|iPad|iPod/i.test(
      (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || ""
    );
    const cmdLabel = document.getElementById("cmd-trigger-label");
    const cmdTrigger = document.getElementById("cmd-palette-trigger");
    if (!isApple) {
      if (cmdLabel) cmdLabel.textContent = "Ctrl K";
      if (cmdTrigger) cmdTrigger.setAttribute("aria-label", "Open menu and search (Ctrl+K)");
    }

    document.querySelectorAll(".mobile-sandbox-expand-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const scene = btn.closest(".tracer-sandbox-scene");
        if (!scene) return;
        scene.classList.add("is-mobile-expanded");
        const activeTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        syncSandboxIframesTheme(activeTheme);
      });
    });

    const strips = Array.from(document.querySelectorAll(".showcase-editorial .browser-window-bezel .browser-tab-strip"));
    strips.forEach((strip) => {
      const lastTab = strip.lastElementChild;
      if (!lastTab || typeof IntersectionObserver !== "function") {
        strip.classList.add("is-at-end");
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          strip.classList.toggle("is-at-end", Boolean(entry && entry.intersectionRatio >= 0.98));
        },
        { root: strip, threshold: [0, 0.98, 1] }
      );
      io.observe(lastTab);
    });
  }

  function initTheme() {
    studioCanvasController = initStudioBackdropCanvas();

    let savedTheme = "light";
    let savedStyle = "minimal";
    try {
      const storedTheme = localStorage.getItem("eliaslim_theme_pref");
      const storedStyle = localStorage.getItem("eliaslim_style_pref");
      const legacyAppearance = localStorage.getItem("eliaslim_appearance_pref");
      if (storedTheme === "dark" || storedTheme === "light") {
        savedTheme = storedTheme;
      } else if (legacyAppearance === "dark") {
        savedTheme = "dark";
      }
      if (storedStyle === "studio" || storedStyle === "minimal") {
        savedStyle = storedStyle;
      } else if (legacyAppearance === "cubist" || legacyAppearance === "studio") {
        savedStyle = "studio";
      }
    } catch (_) {}

    applyTheme(savedTheme);
    applyStyleMode(savedStyle);

    document
      .querySelectorAll("#tracer-embedded-iframe, #prep-embedded-iframe, #uq-embedded-iframe")
      .forEach((frame) => {
        frame.addEventListener("load", () => {
          const cur = document.documentElement.getAttribute("data-theme") || "light";
          syncSandboxIframesTheme(cur);
        });
      });

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", toggleTheme);
    }

    const studioBtn = document.getElementById("studio-toggle-btn");
    if (studioBtn) {
      studioBtn.addEventListener("click", toggleStudioMode);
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
      {
        title: "Scroll to Top",
        sub: "Return to the top of the portfolio (or press [ and ] to step sections)",
        badge: "Section",
        action: () => scrollPageToTop(false),
      },
      {
        title: "Jump to Profile & Background",
        sub: "Google Cloud, Grab, A*STAR Research, Glasgow & SIT",
        badge: "Section",
        action: () => document.getElementById("about")?.scrollIntoView({ behavior: getScrollBehavior() }),
      },
      {
        title: "Jump to Experience, Hackathons & Education",
        sub: "Google, Grab, A*STAR, 4x Hackathon Honours & 4,000+ Trained",
        badge: "Section",
        action: () => document.getElementById("journey")?.scrollIntoView({ behavior: getScrollBehavior() }),
      },
      {
        title: "Jump to Featured Demos",
        sub: "Agent Tracer, Jumpgate, Algo Studio, and Battery Conformal Prediction",
        badge: "Section",
        action: () => document.getElementById("featured")?.scrollIntoView({ behavior: getScrollBehavior() }),
      },
      {
        title: "Jump to All Projects",
        sub: "Browse and filter repositories in Showcase, Grid, or List view",
        badge: "Section",
        action: () => document.getElementById("projects")?.scrollIntoView({ behavior: getScrollBehavior() }),
      },
      {
        title: "Jump to Peer-Reviewed Research",
        sub: "IEEE Xplore papers and BibTeX citations",
        badge: "Section",
        action: () =>
          document.getElementById("publications")?.scrollIntoView({ behavior: getScrollBehavior() }),
      },
      {
        title: "Jump to Technical Toolkit",
        sub: "Filter projects by language, framework, or cloud stack",
        badge: "Section",
        action: () => document.getElementById("stack")?.scrollIntoView({ behavior: getScrollBehavior() }),
      },
      {
        title: "Toggle Light / Dark Theme",
        sub: "Switch between Alabaster Light and Obsidian OLED Dark across site and sandboxes",
        badge: "Theme",
        action: () => toggleTheme(),
      },
      {
        title: "Toggle Studio Creative UI Mode",
        sub: "Enable chamfered planes, architectural slabs, and faceted glass in Light or Dark mode",
        badge: "Studio",
        action: () => toggleStudioMode(),
      },
      {
        title: "Filter: Agentic & DevTools Projects",
        sub: "Show Agent Tracer, Antigravity Harness, and Meeting Prep Agent",
        badge: "Filter",
        action: () => {
          setFilterCategory("agentic");
          document.getElementById("projects")?.scrollIntoView({ behavior: getScrollBehavior() });
        },
      },
      {
        title: "Filter: Full-Stack & Cloud Projects",
        sub: "Show EduVerse, MINDSync, Multi-Cloud Serverless, and Panasonic HVAC",
        badge: "Filter",
        action: () => {
          setFilterCategory("fullstack");
          document.getElementById("projects")?.scrollIntoView({ behavior: getScrollBehavior() });
        },
      },
      {
        title: "Filter: ML & Research Projects",
        sub: "Show Battery UQ & XAI, Semantic Segmentation, TransportGPT, and Air Defence",
        badge: "Filter",
        action: () => {
          setFilterCategory("ml");
          document.getElementById("projects")?.scrollIntoView({ behavior: getScrollBehavior() });
        },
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
        title: "FoldRun: 3D Protein Structure Prediction Viewer",
        sub: "Interactive AlphaFold 3, OpenFold 3, and Boltz-2 3D ribbon showcase (A*STAR)",
        badge: "3D Viewer",
        action: () => openCloserLookModal("foldrun-showcase"),
      },
      {
        title: "Watch Portfolio Launch Film",
        sub: "Play the 1:18 3D keynote film covering four featured systems, impact, and chapter jumps",
        badge: "1:18",
        action: () => openFilmModal("portfolio"),
      },
      {
        title: "Watch Agent Tracer Launch Film",
        sub: "Play the 0:48 Antigravity Agent Tracer keynote film with chapter jumps, verbatim quotes, and 9 health rules",
        badge: "0:48",
        action: () => openFilmModal("agent-tracer"),
      },
      {
        title: "Watch Jumpgate Launch Film",
        sub: "Play the 0:55 Project Jumpgate keynote film covering the agent and IM8 infrastructure builder, dual-VPC WAF, and 36/36 checks",
        badge: "0:55",
        action: () => openFilmModal("jumpgate"),
      },
      {
        title: "Watch Algo Studio Launch Film",
        sub: "Play the 0:50 Algo Studio keynote film covering the step visualiser, hidden edge cases, Big-O plotting, and $0-backend WebAssembly",
        badge: "0:50",
        action: () => openFilmModal("algo-studio"),
      },
      {
        title: "Watch Battery Research Film",
        sub: "Play the 1:34 Battery UQ and XAI keynote film from phone 90% health to EV batteries, 4 XAI methods, and plain-English results",
        badge: "1:34",
        action: () => openFilmModal("research"),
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

    const qaSlot = document.getElementById("cmd-qa-slot");
    const QUICK_PROMPTS = [
      { label: "Cloud & GCP", query: "google cloud" },
      { label: "Golang", query: "golang" },
      { label: "FoldRun 3D", query: "foldrun" },
      { label: "Hackathons", query: "hackathons" },
      { label: "Publications", query: "publications" },
      { label: "Stack", query: "stack" },
    ];

    const PORTFOLIO_QA = [
      {
        topic: "Google Cloud & Current Role",
        keywords: ["google", "gcp", "cloud run", "gemini", "current", "role", "work", "experience", "customer engineer", "ce"],
        answer:
          "Elias is a Customer Engineer at Google Singapore (Apr 2026 to present), architecting secure Cloud Run and Gemini platform systems, winning 1st Place at Google's AI Agent Lab Hackathon, and training 4,000+ engineers across GovTech, DBS, NTU, and A*STAR.",
        actions: [
          { label: "View Google Cloud Tab", run: () => { document.querySelector('[data-about-tab="google"]')?.click(); document.getElementById("about")?.scrollIntoView({ behavior: getScrollBehavior() }); } },
          { label: "Experience Timeline", run: () => document.getElementById("journey")?.scrollIntoView({ behavior: getScrollBehavior() }) },
        ],
      },
      {
        topic: "Golang & Backend Systems (Grab)",
        keywords: ["golang", "go", "grab", "backend", "microservices", "fraud", "risk", "distributed", "rate limit"],
        answer:
          "At Grab Singapore (Jan to Mar 2026), Elias built high-throughput Golang microservices for real-time fraud detection across petabyte-scale risk pipelines with dynamic runtime feature flags and rate limits.",
        actions: [
          { label: "View Grab Tab", run: () => { document.querySelector('[data-about-tab="grab"]')?.click(); document.getElementById("about")?.scrollIntoView({ behavior: getScrollBehavior() }); } },
          { label: "Inspect Multi-Cloud App", run: () => openCloserLookModal("multi-cloud-serverless") },
        ],
      },
      {
        topic: "FoldRun & Gemini AI for Science",
        keywords: ["foldrun", "alphafold", "protein", "3d", "3dmol", "openfold", "boltz", "science", "bio", "plddt"],
        answer:
          "At the A*STAR Champions of AI showcase (100+ researchers), Elias demonstrated FoldRun on Google Cloud: conversational Gemini and ADK orchestration across AlphaFold 2/3, OpenFold 3, and Boltz-2 with interactive 3D protein visualisations.",
        actions: [
          { label: "Open FoldRun 3D Viewer", run: () => openCloserLookModal("foldrun-showcase") },
        ],
      },
      {
        topic: "AI Agent Observability & Tooling",
        keywords: ["tracer", "agent", "observability", "harness", "antigravity", "200k", "tokens", "subagent", "mcp"],
        answer:
          "Elias created Antigravity Agent Tracer (1st Place, Google AI Agent Lab Hackathon) and Antigravity Harness, turning raw multi-agent logs into a real-time step visualiser with live 200k-token context tracking.",
        actions: [
          { label: "Open Agent Tracer Stage", run: () => document.getElementById("showcase-agent-tracer")?.scrollIntoView({ behavior: getScrollBehavior() }) },
          { label: "Inspect Architecture", run: () => openCloserLookModal("agent-tracer") },
        ],
      },
      {
        topic: "Jumpgate Zero-Trust Landing Zone",
        keywords: ["jumpgate", "vpc", "dual-vpc", "terraform", "armor", "psc", "swp", "proxy", "arr", "landing", "zone", "security"],
        answer:
          "Jumpgate is a co-built dual-VPC Terraform landing zone linking Cloud Run workloads privately to the Gemini platform, cutting setup from 4 to 6 weeks to under 3 minutes, passing 36/36 network posture and egress checks, and supporting $3.5M in deals ($2.0M ARR).",
        actions: [
          { label: "Open Jumpgate Showcase", run: () => document.getElementById("showcase-jumpgate")?.scrollIntoView({ behavior: getScrollBehavior() }) },
          { label: "Read Overview Repo", run: () => window.open("https://github.com/elim316/jumpgate-architecture-overview", "_blank", "noopener,noreferrer") },
        ],
      },
      {
        topic: "Algo Studio Offline PWA",
        keywords: ["algo", "leetcode", "interview", "pwa", "pyodide", "wasm", "ast", "heap", "big-o"],
        answer:
          "Algo Studio is Elias's open-source 120-day coding interview coach running Python 3 and SQLite 3 offline in browser WebAssembly (Pyodide), featuring 286 problems, 596 hidden edge cases, an AST heap visualiser, and 60/60 verified tests.",
        actions: [
          { label: "Open Algo Studio Showcase", run: () => document.getElementById("showcase-algo-studio")?.scrollIntoView({ behavior: getScrollBehavior() }) },
          { label: "Open Live App", run: () => window.open("https://elim316.github.io/algo-studio/", "_blank", "noopener,noreferrer") },
        ],
      },
      {
        topic: "IEEE Xplore Publications & A*STAR Research",
        keywords: ["publication", "publications", "paper", "papers", "ieee", "scholar", "research", "astar", "a*star", "battery", "conformal", "shap", "lime", "xai", "uq"],
        answer:
          "Elias published two papers in IEEE Xplore, including first-author research from A*STAR (APSIPA ASC 2025) achieving 95.2% empirical coverage and 0.012 calibration error for battery health forecasting with SHAP and LIME explanations.",
        actions: [
          { label: "Open Research Sandbox", run: () => document.getElementById("showcase-uq-xai")?.scrollIntoView({ behavior: getScrollBehavior() }) },
          { label: "View Publications", run: () => document.getElementById("publications")?.scrollIntoView({ behavior: getScrollBehavior() }) },
        ],
      },
      {
        topic: "Hackathon Honours (4x Winner)",
        keywords: ["hackathon", "hackathons", "award", "awards", "win", "winner", "1st", "lifehack", "brainhack", "dsta", "ai singapore"],
        answer:
          "4x hackathon award winner: 1st Place at Google AI Agent Lab Hackathon 2026 (Agent Tracer), 2nd Place Overall at NUS LifeHack 2025 (EduVerse), Overall Best (Intermediate) and Most Impactful at AI Singapore 2024, and Semifinalist at DSTA BrainHack 2024 (TIL-AI).",
        actions: [
          { label: "View Honours Grid", run: () => document.getElementById("leadership-strip")?.scrollIntoView({ behavior: getScrollBehavior() }) },
        ],
      },
      {
        topic: "Multi-Cloud, AWS & Infrastructure as Code",
        keywords: ["aws", "terraform", "iac", "infra", "infrastructure", "serverless", "supabase", "cloudflare", "docker", "kubernetes"],
        answer:
          "Alongside Google Cloud (Cloud Run, Cloud Batch, IAM, VPC), Elias builds cloud-portable systems with Terraform, AWS serverless resources, Cloudflare Workers, Docker, Supabase PostgreSQL RLS, and GitHub Actions CI/CD.",
        actions: [
          { label: "Inspect Multi-Cloud App", run: () => openCloserLookModal("multi-cloud-serverless") },
          { label: "View Toolkit", run: () => document.getElementById("stack")?.scrollIntoView({ behavior: getScrollBehavior() }) },
        ],
      },
      {
        topic: "Core Engineering Stack",
        keywords: ["stack", "skills", "languages", "python", "typescript", "javascript", "kotlin", "pytorch", "react", "svelte"],
        answer:
          "Primary languages: Python, Go, TypeScript, JavaScript, SQL, and Kotlin. Frameworks and platforms: Google Cloud, AWS, Terraform, PyTorch, React, Next.js, Svelte, Pyodide WASM, and Docker.",
        actions: [
          { label: "Jump to Toolkit", run: () => document.getElementById("stack")?.scrollIntoView({ behavior: getScrollBehavior() }) },
        ],
      },
      {
        topic: "Education & Qualifications",
        keywords: ["education", "degree", "university", "glasgow", "sit", "honours", "gpa", "graduate", "school"],
        answer:
          "BSc (Hons) Computer Science (Second Upper Class) from the University of Glasgow and Singapore Institute of Technology (SIT), with published IEEE Xplore research in ML uncertainty and software engineering teamwork.",
        actions: [
          { label: "View Education Tab", run: () => { document.querySelector('[data-about-tab="beyond"]')?.click(); document.getElementById("about")?.scrollIntoView({ behavior: getScrollBehavior() }); } },
        ],
      },
      {
        topic: "Enterprise Meeting Briefing & Scribe Agent",
        keywords: ["meeting", "dossier", "scribe", "briefing", "linter", "hallucination", "calendar", "gmail", "36"],
        answer:
          "Elias built a scheduled meeting briefing agent paired with a Manifest V3 Chrome extension (Meeting Scribe) across Calendar, Gmail, Chat, Drive, and stereo WebAudio, verified by a 5-scenario, 36-check deterministic citation linter.",
        actions: [
          { label: "Open Live Sandbox", run: () => window.open("sandbox/meeting-prep/index.html", "_blank", "noopener,noreferrer") },
          { label: "Inspect Architecture", run: () => openCloserLookModal("meeting-prep-agent") },
        ],
      },
      {
        topic: "Location, Timezone & Contact",
        keywords: ["contact", "connect", "linkedin", "github", "location", "singapore", "timezone", "gmt", "hire", "available"],
        answer:
          "Based in Singapore (GMT+8). Reach out directly on LinkedIn or explore public repositories on GitHub (@elim316).",
        actions: [
          { label: "Jump to Connect Card", run: () => document.getElementById("closing-cta")?.scrollIntoView({ behavior: getScrollBehavior() }) },
          { label: "Open LinkedIn", run: () => window.open("https://linkedin.com/in/eliaslim", "_blank", "noopener,noreferrer") },
        ],
      },
    ];

    function matchPortfolioQa(query) {
      if (!query || query.length < 2) return null;
      const tokens = query.split(/[^a-z0-9*+#-]+/).filter(Boolean);
      let bestItem = null;
      let bestScore = 0;

      PORTFOLIO_QA.forEach((entry) => {
        let score = 0;
        entry.keywords.forEach((kw) => {
          if (kw.length <= 3) {
            if (tokens.includes(kw)) {
              score += 3;
            }
          } else if (query.includes(kw)) {
            score += 4;
          } else if (tokens.some((tok) => tok.length >= 3 && kw.startsWith(tok))) {
            score += 2;
          }
        });
        if (score > bestScore) {
          bestScore = score;
          bestItem = entry;
        }
      });

      return bestScore >= 2 ? bestItem : null;
    }

    function renderQaSlot(query) {
      if (!qaSlot) return;
      if (!query) {
        qaSlot.innerHTML = `
          <div class="cmd-qa-prompt-row">
            <span class="cmd-qa-prompt-label">Quick ask:</span>
            ${QUICK_PROMPTS.map(
              (chip, idx) =>
                `<button type="button" class="cmd-qa-chip" data-qa-prompt-idx="${idx}">${escapeHtml(chip.label)}</button>`
            ).join("")}
          </div>
        `;
        qaSlot.querySelectorAll("[data-qa-prompt-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-qa-prompt-idx") || 0);
            const chip = QUICK_PROMPTS[idx];
            if (chip) {
              input.value = chip.query;
              selectedIdx = 0;
              renderResults();
              input.focus();
            }
          });
        });
        return;
      }

      const match = matchPortfolioQa(query);
      if (!match) {
        qaSlot.innerHTML = "";
        return;
      }

      qaSlot.innerHTML = `
        <div class="cmd-qa-card">
          <div class="cmd-qa-header">
            <span class="cmd-qa-kicker">VERIFIED PORTFOLIO SUMMARY</span>
            <span class="cmd-qa-topic">${escapeHtml(match.topic)}</span>
          </div>
          <p class="cmd-qa-answer">${escapeHtml(match.answer)}</p>
          <div class="cmd-qa-actions">
            ${match.actions
              .map(
                (act, idx) =>
                  `<button type="button" class="cmd-qa-action-btn" data-qa-act-idx="${idx}">${escapeHtml(act.label)} &#8594;</button>`
              )
              .join("")}
          </div>
        </div>
      `;

      qaSlot.querySelectorAll("[data-qa-act-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-qa-act-idx") || 0);
          const act = match.actions[idx];
          closePalette();
          if (act) act.run();
        });
      });
    }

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
      renderQaSlot(q);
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
        resultsEl.innerHTML = qaSlot && qaSlot.innerHTML
          ? ""
          : `<div class="cmd-empty">No matching projects or actions found.</div>`;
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
          updateSelectedCommandItem(false);
        });
        el.addEventListener("click", () => {
          const idx = Number(el.getAttribute("data-cmd-idx") || 0);
          const chosen = currentItems[idx];
          closePalette();
          if (chosen) chosen.action();
        });
      });
    }

    function updateSelectedCommandItem(scrollIntoViewFlag) {
      const optionEls = resultsEl.querySelectorAll(".cmd-item");
      optionEls.forEach((opt, i) => {
        const isSel = i === selectedIdx;
        opt.classList.toggle("selected", isSel);
        opt.setAttribute("aria-selected", isSel ? "true" : "false");
        if (isSel && scrollIntoViewFlag) {
          opt.scrollIntoView({ block: "nearest" });
        }
      });
    }

    let lastPaletteTriggerEl = null;

    function openPalette() {
      lastPaletteTriggerEl =
        document.activeElement instanceof HTMLElement && document.activeElement !== document.body
          ? document.activeElement
          : triggerBtn;
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      syncModalA11y();
      input.value = "";
      selectedIdx = 0;
      renderResults();
      requestAnimationFrame(() => input.focus());
    }

    function closePalette() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      syncModalA11y();
      if (lastPaletteTriggerEl && lastPaletteTriggerEl.isConnected && typeof lastPaletteTriggerEl.focus === "function" && !getTopOpenModal()) {
        lastPaletteTriggerEl.focus();
      }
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
          updateSelectedCommandItem(true);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentItems.length > 0) {
          selectedIdx = (selectedIdx - 1 + currentItems.length) % currentItems.length;
          updateSelectedCommandItem(true);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = currentItems[selectedIdx];
        if (chosen) {
          closePalette();
          chosen.action();
        } else {
          const qaActionBtn = qaSlot?.querySelector(".cmd-qa-action-btn");
          if (qaActionBtn) {
            qaActionBtn.click();
          } else {
            closePalette();
          }
        }
      }
    });
  }

  /* Apple "Take a Closer Look" Full-Scale Architecture Sheet Modal */
  let closerLookIdx = 0;
  let activeCloserLookItem = null;
  let closerLookOriginEl = null;
  let closerLookAnim = null;
  let closerLookCloseTimer = 0;
  let isClosingCloserLook = false;
  let stopSharedNarrationFn = null;
  let playProjectNarrationFn = null;
  const HUMAN_AUDIO_PROJECT_IDS = new Set([
    "agent-tracer",
    "antigravity-harness",
    "jumpgate-agentic-lz",
    "meeting-prep-agent",
    "uq-xai-battery",
    "algo-studio",
    "foldrun-showcase",
  ]);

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

  function teardownCloserLookVideo(containerEl) {
    const existingVideo = containerEl?.querySelector("video");
    if (!existingVideo) return;
    unregisterVideoController(existingVideo);
    existingVideo.pause();
    existingVideo.querySelectorAll("source").forEach((s) => s.removeAttribute("src"));
    existingVideo.removeAttribute("src");
    try {
      existingVideo.load();
    } catch (_) {}
  }

  function openCloserLookModal(projectId, triggerEl = null) {
    const backdrop = document.getElementById("closer-look-backdrop");
    const sheet = backdrop?.querySelector(".closer-look-sheet");
    const bodyEl = backdrop?.querySelector(".closer-look-body");
    if (!backdrop || PROJECTS.length === 0) return;

    stopFoldRunViewer();

    const wasAlreadyOpen = backdrop.classList.contains("is-open") && !isClosingCloserLook;
    if (closerLookCloseTimer) {
      clearTimeout(closerLookCloseTimer);
      closerLookCloseTimer = 0;
    }
    if (closerLookAnim) {
      closerLookAnim.onfinish = null;
      closerLookAnim.oncancel = null;
      closerLookAnim.cancel();
      closerLookAnim = null;
    }
    isClosingCloserLook = false;
    backdrop.classList.remove("is-closing");
    if (sheet) sheet.classList.remove("is-morphing");

    const specialShowcase = Object.prototype.hasOwnProperty.call(SPECIAL_SHOWCASES, projectId)
      ? SPECIAL_SHOWCASES[projectId]
      : null;
    const foundIdx = specialShowcase ? -1 : PROJECTS.findIndex((p) => p.id === projectId);
    if (foundIdx >= 0) {
      closerLookIdx = foundIdx;
    }
    const p = specialShowcase || PROJECTS[closerLookIdx];
    activeCloserLookItem = p;
    if (!wasAlreadyOpen) {
      closerLookOriginEl = triggerEl || null;
    }

    const eyebrowEl = document.getElementById("closer-look-eyebrow");
    const counterEl = document.getElementById("closer-look-counter");
    const titleEl = document.getElementById("closer-look-title");
    const summaryEl = document.getElementById("closer-look-summary");
    const visualEl = document.getElementById("closer-look-visual");
    const archEl = document.getElementById("closer-look-arch");
    const tradeoffBoxEl = document.getElementById("closer-look-tradeoff-box");
    const tradeoffEl = document.getElementById("closer-look-tradeoff");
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
      const hasHumanAudio = HUMAN_AUDIO_PROJECT_IDS.has(p.id);
      listenBtnEl.style.display = hasHumanAudio ? "inline-flex" : "none";
    }
    if (counterEl) {
      counterEl.textContent = specialShowcase
        ? "SHOWCASE"
        : `${String(closerLookIdx + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}`;
    }
    if (titleEl) titleEl.textContent = p.title;
    if (summaryEl) summaryEl.textContent = p.summary;
    if (visualEl) {
      teardownCloserLookVideo(visualEl);
      pauseOtherVideos(null, { stopNarration: false, includeAmbient: true });
      if (p.id === "algo-studio") {
        const prefersReduced =
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        visualEl.classList.add("has-demo-video");
        visualEl.textContent = "";
        const demoVideo = document.createElement("video");
        demoVideo.className = "closer-look-demo-video";
        demoVideo.defaultMuted = true;
        demoVideo.muted = true;
        demoVideo.loop = true;
        demoVideo.playsInline = true;
        demoVideo.setAttribute("muted", "");
        demoVideo.setAttribute("playsinline", "");
        demoVideo.setAttribute("webkit-playsinline", "");
        demoVideo.setAttribute("controlslist", "nodownload noremoteplayback");
        demoVideo.setAttribute("disablepictureinpicture", "");
        demoVideo.setAttribute("disableremoteplayback", "");
        demoVideo.preload = "metadata";
        demoVideo.poster = "thumb-algo-studio.jpg?v=20261214b";
        demoVideo.setAttribute("aria-label", "Algo Studio workspace walkthrough preview");
        demoVideo.disablePictureInPicture = true;
        if (demoVideo.controlsList && typeof demoVideo.controlsList.add === "function") {
          demoVideo.controlsList.add("nodownload", "noremoteplayback");
        }
        const sourceNode = document.createElement("source");
        sourceNode.src = "video/algo-studio-demo.mp4?v=20261214b";
        sourceNode.type = "video/mp4";
        demoVideo.appendChild(sourceNode);
        visualEl.appendChild(demoVideo);
        registerVideoController(
          demoVideo,
          () => {
            releaseVideoPlayback(demoVideo);
            if (!demoVideo.paused) demoVideo.pause();
          },
          { ambient: true }
        );
        if (prefersReduced) {
          demoVideo.pause();
        } else {
          const playPromise = demoVideo.play();
          if (playPromise && typeof playPromise.then === "function") {
            playPromise
              .then(() => {
                if (!demoVideo.isConnected || !backdrop.classList.contains("is-open") || document.hidden) {
                  if (!demoVideo.paused) demoVideo.pause();
                }
              })
              .catch(() => {});
          }
        }
      } else {
        visualEl.classList.remove("has-demo-video");
        visualEl.innerHTML = getProjectVisual(p);
      }
      attachSandboxControls();
      if (p.id === "foldrun-showcase") {
        pendingFoldRunInitRaf = requestAnimationFrame(() => {
          pendingFoldRunInitRaf = 0;
          if (
            backdrop.classList.contains("is-open") &&
            !isClosingCloserLook &&
            activeCloserLookItem?.id === "foldrun-showcase"
          ) {
            initFoldRun3DViewer(visualEl);
          }
        });
      }
    }
    if (archEl) archEl.textContent = p.architecture || p.summary;
    const tradeoffText =
      p.tradeoff ||
      (Object.prototype.hasOwnProperty.call(PROJECT_TRADEOFFS, p.id)
        ? PROJECT_TRADEOFFS[p.id]
        : "");
    if (tradeoffBoxEl && tradeoffEl) {
      if (tradeoffText) {
        tradeoffEl.textContent = tradeoffText;
        tradeoffBoxEl.hidden = false;
      } else {
        tradeoffEl.textContent = "";
        tradeoffBoxEl.hidden = true;
      }
    }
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
    syncModalA11y();
    if (!wasAlreadyOpen) {
      const closeBtnEl = document.getElementById("closer-close-btn");
      if (closeBtnEl) requestAnimationFrame(() => closeBtnEl.focus({ preventScroll: true }));
    }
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

    stopFoldRunViewer();
    const visualEl = document.getElementById("closer-look-visual");
    teardownCloserLookVideo(visualEl);
    if (visualEl && visualEl.classList.contains("has-demo-video")) {
      visualEl.classList.remove("has-demo-video");
      visualEl.textContent = "";
    }

    if (typeof stopSharedNarrationFn === "function") {
      stopSharedNarrationFn();
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const activeProject = activeCloserLookItem || PROJECTS[closerLookIdx];
    const returnEl = resolveCloserLookReturnTarget(activeProject?.id);

    const clearInspectHash = () => {
      activeCloserLookItem = null;
      try {
        if (window.location.hash && window.location.hash.startsWith("#inspect-")) {
          history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
        }
      } catch (_) {}
    };

    if (closerLookCloseTimer) {
      clearTimeout(closerLookCloseTimer);
      closerLookCloseTimer = 0;
    }
    if (closerLookAnim) {
      closerLookAnim.onfinish = null;
      closerLookAnim.oncancel = null;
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
          if (closerLookCloseTimer) {
            clearTimeout(closerLookCloseTimer);
            closerLookCloseTimer = 0;
          }
          isClosingCloserLook = false;
          if (closerLookAnim === anim) closerLookAnim = null;
          backdrop.classList.remove("is-open", "is-closing");
          backdrop.setAttribute("aria-hidden", "true");
          sheet.classList.remove("is-morphing");
          clearInspectHash();
          syncModalA11y();
          if (typeof syncHeroAmbientReel === "function") syncHeroAmbientReel();
          if (typeof syncAlgoAmbientReel === "function") syncAlgoAmbientReel();
          if (returnEl && returnEl.isConnected && typeof returnEl.focus === "function" && !getTopOpenModal()) {
            returnEl.focus({ preventScroll: true });
          }
          anim.onfinish = null;
          anim.oncancel = null;
          anim.cancel();
        };
        anim.onfinish = finalizeClose;
        anim.oncancel = finalizeClose;
        closerLookCloseTimer = window.setTimeout(finalizeClose, 340);
        return;
      }
    }

    backdrop.classList.remove("is-open", "is-closing");
    backdrop.setAttribute("aria-hidden", "true");
    if (sheet) sheet.classList.remove("is-morphing");
    clearInspectHash();
    syncModalA11y();
    if (typeof syncHeroAmbientReel === "function") syncHeroAmbientReel();
    if (typeof syncAlgoAmbientReel === "function") syncAlgoAmbientReel();
    if (returnEl && returnEl.isConnected && typeof returnEl.focus === "function" && !getTopOpenModal()) {
      returnEl.focus({ preventScroll: true });
    }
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

    const stepCloserLook = (delta) => {
      if (PROJECTS.length === 0) return;
      const isSpecial =
        activeCloserLookItem &&
        Object.prototype.hasOwnProperty.call(SPECIAL_SHOWCASES, activeCloserLookItem.id);
      const nextIdx = isSpecial
        ? (delta > 0 ? 0 : PROJECTS.length - 1)
        : (closerLookIdx + delta + PROJECTS.length) % PROJECTS.length;
      const wasSpeaking = Boolean(listenBtn?.classList.contains("is-speaking"));
      openCloserLookModal(PROJECTS[nextIdx].id);
      if (wasSpeaking) {
        if (
          HUMAN_AUDIO_PROJECT_IDS.has(PROJECTS[nextIdx].id) &&
          typeof playProjectNarrationFn === "function"
        ) {
          playProjectNarrationFn(PROJECTS[nextIdx]);
        } else if (typeof stopSharedNarrationFn === "function") {
          stopSharedNarrationFn();
        }
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => stepCloserLook(-1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => stepCloserLook(1));
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", closeCloserLookModal);
    }
    if (listenBtn) {
      listenBtn.addEventListener("click", () => {
        const p = activeCloserLookItem || PROJECTS[closerLookIdx];
        if (!p || !HUMAN_AUDIO_PROJECT_IDS.has(p.id)) return;
        if (listenBtn.classList.contains("is-speaking")) {
          if (typeof stopSharedNarrationFn === "function") stopSharedNarrationFn();
        } else if (typeof playProjectNarrationFn === "function") {
          playProjectNarrationFn(p);
        }
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const p = activeCloserLookItem || PROJECTS[closerLookIdx];
        if (!p) return;
        const url = `${window.location.origin}${window.location.pathname}#inspect-${p.id}`;
        try {
          const copied = await copyTextToClipboard(url);
          if (copied && copyLabel) {
            copyLabel.textContent = "Copied Link";
            setTimeout(() => {
              if (copyLabel) copyLabel.textContent = "Copy Deep-Link";
            }, 1800);
          }
        } catch (_copyErr) {
          /* Ignore clipboard permission failure */
        }
      });
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeCloserLookModal();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden || !backdrop.classList.contains("is-open")) return;
      const prefersReduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;
      const demoVideo = document.querySelector("#closer-look-visual video.closer-look-demo-video");
      if (demoVideo && demoVideo.isConnected && demoVideo.paused && !hasActiveNonAmbientVideo(demoVideo)) {
        const p = demoVideo.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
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
        label: "Profile",
        projectId: "agent-tracer",
        audioSrc: "audio/stage-profile-google.mp3?v=20261214b",
        durationSec: 25.06,
        speechText:
          "About Elias Lim, Chapter 1: Google Cloud and AI. At Google in Singapore, I architect secure AI systems on Cloud Run and the Gemini platform. I built the Antigravity Agent Tracer visualiser, winning first place at Google's AI Agent Lab Hackathon 2026, showcased FoldRun for protein structure prediction at A-STAR, and trained over 4,000 engineers and students across NTU, GovTech, DBS, and A-STAR.",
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
      {
        id: "showcase-agent-tracer",
        label: "Tracer",
        projectId: "agent-tracer",
        audioSrc: "audio/stage-tracer.mp3?v=20261214b",
        durationSec: 24.75,
        speechText:
          "Antigravity Agent Tracer and Harness, winner of first place at Google's AI Agent Lab Hackathon 2026. Visualise every step an AI agent takes in real time, from user prompt and planning to Model Context Protocol tool calls and subagent delegation, paired with a two-by-two workspace tracking 200,000-token context usage and compaction.",
      },
      {
        id: "showcase-jumpgate",
        label: "Jumpgate",
        projectId: "jumpgate-agentic-lz",
        audioSrc: "audio/stage-jumpgate.mp3?v=20261215e",
        durationSec: 25.62,
        speechText:
          "Project Jumpgate. A co-built dual-VPC Terraform landing zone on Google Cloud that cuts secure proof-of-concept setup from six weeks to under three minutes, supporting $3.5M in deals and $2.0M in annual recurring revenue. Cloud Armor, Private Service Connect, and a non-bypassable Secure Web Proxy connect workloads privately to the Gemini platform and pass 36 out of 36 network posture and live egress checks.",
      },
      {
        id: "showcase-algo-studio",
        label: "Algo Studio",
        projectId: "algo-studio",
        audioSrc: "audio/project-algo-studio.mp3?v=20261214b",
        durationSec: 21.03,
        speechText:
          "Algo Studio. An interactive 120-day software engineering interview coach shipped as an offline progressive web app and developer sidecar. It runs Python locally in the browser through Pyodide WebAssembly, pairing 286 runnable problems and 596 hidden edge cases with a live heap and AST step visualiser, empirical Big-O plotting, and a Think-Aloud grader.",
      },
      {
        id: "showcase-uq-xai",
        label: "Research",
        projectId: "uq-xai-battery",
        audioSrc: "audio/stage-research.mp3?v=20261214b",
        durationSec: 25.26,
        speechText:
          "Uncertainty and Explainable AI for Battery Analytics. Published as a first-author paper in IEEE Xplore at APSIPA ASC 2025, this unified deep learning framework quantifies both model and data uncertainty using Adaptive Conformal Inference, reaching 95.2 percent empirical coverage and 0.012 expected calibration error across McMaster and Oxford datasets, paired with SHAP, LIME, Integrated Gradients, and counterfactual explanations.",
      },
    ];

    const aboutChapterAudio = {
      google: {
        audioSrc: "audio/stage-profile-google.mp3?v=20261214b",
        durationSec: 25.06,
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
        audioSrc: "audio/stage-profile-beyond.mp3?v=20261214b",
        durationSec: 29.37,
        speechText:
          "About Elias Lim, Chapter 4: Glasgow, SIT, and life outside code. I graduated with a Bachelor of Science with Honours in Computer Science, Second Upper Class, from the University of Glasgow and Singapore Institute of Technology, with hackathon awards across Google AI Agent Lab, NUS LifeHack, AI Singapore, and DSTA BrainHack. Away from the terminal, you will find me playing basketball, on the pickleball court, or thrifting for vintage pieces.",
      },
    };

    const projectAudioMap = {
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
      "jumpgate-agentic-lz": {
        audioSrc: stageConfigs[2].audioSrc,
        durationSec: stageConfigs[2].durationSec,
        speechText: stageConfigs[2].speechText,
      },
      "meeting-prep-agent": {
        audioSrc: "audio/stage-dossier.mp3?v=20261214b",
        durationSec: 21.13,
        speechText:
          "Enterprise Meeting Briefing and Scribe Agent. A two-stage scheduled agent that pulls Calendar, Gmail, Chat, Drive, and People Directory context into cited one-page briefings at 5 PM the day before and one hour prior to every meeting, checked by a five-scenario, 36-check linter with zero fabricated links.",
      },
      "uq-xai-battery": {
        audioSrc: stageConfigs[4].audioSrc,
        durationSec: stageConfigs[4].durationSec,
        speechText: stageConfigs[4].speechText,
      },
      "algo-studio": {
        audioSrc: "audio/project-algo-studio.mp3?v=20261214b",
        durationSec: 21.03,
        speechText:
          "Algo Studio. An interactive 120-day software engineering interview coach shipped as an offline progressive web app and developer sidecar. It runs Python locally in the browser through Pyodide WebAssembly, pairing 286 runnable problems and 596 hidden edge cases with a live heap and AST step visualiser, empirical Big-O plotting, and a Think-Aloud grader.",
      },
      "foldrun-showcase": {
        audioSrc: "audio/project-foldrun.mp3?v=20261214b",
        durationSec: 25.76,
        speechText:
          "FoldRun: conversational 3D protein structure prediction, showcased at the A-STAR Champions of AI booth for over 100 scientists and researchers. Built with Gemini and Google ADK, it runs AlphaFold 2, AlphaFold 3, OpenFold 3, and Boltz-2 on Google Cloud Batch and GKE, streaming interactive 3D structures directly to the browser with automated pLDDT, PAE, and ipTM analysis.",
      },
    };

    let activeStageIdx = 0;
    let isNarrating = false;
    let hasActiveTrack = false;
    let currentTrackKey = "";
    let currentTrackDurationHint = 25.06;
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

      document.querySelectorAll(".stage-listen-btn[data-listen-stage]").forEach((btn) => {
        const idx = Number(btn.getAttribute("data-listen-stage"));
        const isCurrentPlaying = speaking && idx === activeStageIdx;
        btn.classList.toggle("is-speaking", isCurrentPlaying);
        btn.setAttribute("aria-pressed", isCurrentPlaying ? "true" : "false");
        const lbl = btn.querySelector(".stage-listen-label");
        if (lbl) lbl.textContent = isCurrentPlaying ? "Pause" : "Listen";
      });
      if (!showTeleprompter) {
        dock.classList.add("is-hidden");
      } else {
        dock.classList.remove("is-hidden");
      }
    }

    function pauseNarration() {
      try {
        audioPlayer.pause();
      } catch (_) {}
      setVoiceUiState(false, true);
    }

    function stopAllNarration() {
      if (!isNarrating && !hasActiveTrack && audioPlayer.paused) return;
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

      pauseOtherVideos(null, { stopNarration: false, includeAmbient: false });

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
        audioPlayer.play().catch((err) => {
          if (err && err.name !== "NotAllowedError" && err.name !== "AbortError") {
            setVoiceUiState(false, true);
          }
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
      audioPlayer.play().catch((err) => {
        if (err && err.name !== "NotAllowedError" && err.name !== "AbortError") {
          setVoiceUiState(false, true);
        }
      });
    }

    function startOrSwitchNarration(forceRestart) {
      playPayload(getTargetVoicePayload(), forceRestart);
    }

    stopSharedNarrationFn = stopAllNarration;
    playProjectNarrationFn = (proj) => {
      if (!proj) return;
      const mapped = Object.prototype.hasOwnProperty.call(projectAudioMap, proj.id)
        ? projectAudioMap[proj.id]
        : null;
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
      targetEl.scrollIntoView({ behavior: getScrollBehavior() });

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
      document.getElementById("projects")?.scrollIntoView({ behavior: getScrollBehavior() });
    });

    const stageReadCache = new Map();

    function updateStageDockOnScroll() {
      if (!isAutoScrolling) {
        stageElapsedMs = 0;
        lastTickTs = performance.now();
      }
      const vh = window.innerHeight || 800;
      const projectsSection = document.getElementById("projects");
      let isBelowStages = false;
      if (projectsSection) {
        const projRect = projectsSection.getBoundingClientRect();
        isBelowStages = projRect.top < vh * 0.45;
        dock.classList.toggle("is-compact", isBelowStages);
      }
      /* Keep floating audio mini-player hidden until narration is active so sandboxes stay unobstructed */
      const shouldHide = !isNarrating && !hasActiveTrack;
      dock.classList.toggle("is-hidden", shouldHide);

      if (isAutoScrolling || isAudioAutoAdvancing) {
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
      if (stageInteractionPaused) return;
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
      nextTargetEl.scrollIntoView({ behavior: getScrollBehavior() });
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
      if (hasActiveNonAmbientVideo()) {
        return true;
      }
      if (
        (activeCfg?.id === "showcase-agent-tracer" &&
          document.querySelector('#showcase-agent-tracer [data-tracer-tab="sandbox"].active')) ||
        (activeCfg?.id === "showcase-uq-xai" &&
          document.querySelector('#showcase-uq-xai [data-uq-tab="sandbox"].active')) ||
        Boolean(document.querySelector(".tracer-film-handoff:not([hidden])"))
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
      if (document.hidden || isNarrating || hasActiveTrack || dock.classList.contains("is-hidden")) {
        lastTickTs = performance.now();
        return;
      }
      const now = performance.now();
      const cmdOpen = document.getElementById("cmd-backdrop")?.classList.contains("is-open");
      const closerOpen = document
        .getElementById("closer-look-backdrop")
        ?.classList.contains("is-open");

      if (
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

      const effectiveDurationMs = currentReadEstimate.durationMs;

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
          document.getElementById("projects")?.scrollIntoView({ behavior: getScrollBehavior() });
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

    document.querySelectorAll(".stage-listen-btn[data-listen-stage]").forEach((btn) => {
      const idx = Number(btn.getAttribute("data-listen-stage") || 0);
      btn.addEventListener("mouseenter", () => {
        const cfg = stageConfigs[idx];
        const src =
          cfg?.id === "about"
            ? (aboutChapterAudio[getActiveAboutChapterKey()] || aboutChapterAudio.google).audioSrc
            : cfg?.audioSrc;
        if (src) preloadAudioUrl(src);
      });
      btn.addEventListener("click", () => {
        if (isNarrating && activeStageIdx === idx) {
          pauseNarration();
          return;
        }
        const changedStage = activeStageIdx !== idx;
        setActiveStageUi(idx, false);
        dock.classList.remove("is-hidden");
        playPayload(getTargetVoicePayload(), changedStage || !hasActiveTrack);
      });
    });

    if (inspectBtn) {
      inspectBtn.addEventListener("click", () => {
        const cfg = stageConfigs[activeStageIdx] || stageConfigs[0];
        openCloserLookModal(cfg.projectId, inspectBtn);
      });
    }

    onViewportScroll(updateStageDockOnScroll);
    updateStageDockOnScroll();
    resetStageReadTimer(true);
  }

  /* Apple Bento Specs, Before/After Comparison, Skill Chips, Deep-Linking & Keyboard Nav */
  function initBentoSpecsAndSkillFilters() {
    const compareBtns = document.querySelectorAll("[data-compare-mode]");
    const bentoSpecComparison = {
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

    const allSkillChips = document.querySelectorAll(".skill-chip");
    const skillChips = document.querySelectorAll(".skill-chip[data-skill-cat]");
    skillChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const cat = chip.getAttribute("data-skill-cat") || "all";
        const query = (chip.getAttribute("data-skill-query") || "").toLowerCase();
        const terms = query
          .split("|")
          .map((t) => t.trim())
          .filter(Boolean);

        const originY = window.scrollY || window.pageYOffset || 0;
        allSkillChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        setFilterCategory(cat, true);

        const projectsSection = document.getElementById("projects");
        if (projectsSection) {
          recordScrollReturnOrigin("Back to Toolkit", originY, projectsSection);
          scrollToTarget(projectsSection);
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

    document.querySelectorAll(".skill-chip[data-skill-jump]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const target = chip.getAttribute("data-skill-jump") || "";
        const originY = window.scrollY || window.pageYOffset || 0;
        allSkillChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        if (target) {
          const destId = target.replace(/^#/, "").replace(/^about-.*$/, "about").replace(/^projects-.*$/, "projects");
          recordScrollReturnOrigin("Back to Toolkit", originY, document.getElementById(destId));
          applyDeepLinkHash(target, true);
        }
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
            document.getElementById("projects")?.scrollIntoView({ behavior: getScrollBehavior() });
          }
        }
      } else if (clean.startsWith("about-")) {
        const chap = clean.replace("about-", "");
        if (!["google", "grab", "astar", "beyond"].includes(chap)) return;
        const tabBtn = document.querySelector(`[data-about-tab="${chap}"]`);
        if (tabBtn) {
          tabBtn.click();
          if (shouldScroll) {
            document.getElementById("about")?.scrollIntoView({ behavior: getScrollBehavior() });
          }
        }
      } else if (clean.startsWith("inspect-")) {
        const pid = clean.replace("inspect-", "");
        const isValidTarget =
          Object.prototype.hasOwnProperty.call(SPECIAL_SHOWCASES, pid) ||
          PROJECTS.some((item) => item.id === pid);
        if (isValidTarget) {
          openCloserLookModal(pid);
        }
      } else {
        const targetEl = document.getElementById(clean);
        if (targetEl && shouldScroll) {
          targetEl.scrollIntoView({ behavior: getScrollBehavior() });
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
        tag === "select" ||
        (e.target && e.target.isContentEditable);

      const topModal = getTopOpenModal();
      const closerBackdrop = document.getElementById("closer-look-backdrop");
      const closerOpen = topModal === closerBackdrop;
      const filmOpen = document.getElementById("film-modal-backdrop")?.classList.contains("is-open");

      if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "v") {
        if (filmOpen) return;
        e.preventDefault();
        if (closerOpen) {
          const modalListenBtn = document.getElementById("closer-look-listen-btn");
          if (modalListenBtn && modalListenBtn.style.display !== "none") {
            modalListenBtn.click();
          }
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

      if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey && (e.key === "]" || e.key === "[")) {
        if (filmOpen || topModal) return;
        const stopIds = [
          "hero-reel-stage",
          "about",
          "journey",
          "showcase-agent-tracer",
          "showcase-jumpgate",
          "showcase-algo-studio",
          "showcase-uq-xai",
          "connect-pocket-stage",
          "projects",
          "publications",
          "stack",
        ];
        const stops = stopIds.map((id) => document.getElementById(id)).filter(Boolean);
        if (stops.length === 0) return;
        e.preventDefault();
        if (e.key === "]") {
          const next = stops.find((el) => el.getBoundingClientRect().top > 120);
          if (next) scrollToTarget(next);
        } else {
          let prev = null;
          for (let i = stops.length - 1; i >= 0; i -= 1) {
            if (stops[i].getBoundingClientRect().top < 40) {
              prev = stops[i];
              break;
            }
          }
          if (prev) {
            scrollToTarget(prev);
          } else if ((window.scrollY || 0) > 120) {
            scrollPageToTop(false);
          }
        }
        return;
      }

      if (
        !isTyping &&
        !filmOpen &&
        !topModal &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        tag !== "video" &&
        !(tag === "input" && e.target.type === "range") &&
        (e.key === "ArrowRight" || e.key === "ArrowLeft")
      ) {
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
        behavior: getScrollBehavior(),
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
          document.getElementById("about")?.scrollIntoView({ behavior: getScrollBehavior() });
          return;
        }
        const targetEl = document.querySelector(targetSel);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: getScrollBehavior() });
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
      "showcase-agent-tracer": [
        {
          label: "INGESTION ENGINE",
          val: "Python 3 Live Log Watcher",
          sub: "Zero-dependency local JSONL transcript tailing every 1.5s",
        },
        {
          label: "WORKSPACE TELEMETRY",
          val: "Connect-RPC Stream",
          sub: "Live per-turn prompt, cached-memory, and output token counts",
        },
        {
          label: "CONTEXT TELEMETRY",
          val: "200k Token Gauge",
          sub: "Real-time context window saturation & automatic compaction alerts",
        },
        {
          label: "FRONTEND INTERFACE",
          val: "Vis.js + SVG DAG",
          sub: "Interactive Timeline, Architecture & Simplified views with zero cloud lock-in",
        },
      ],
      "showcase-jumpgate": [
        {
          label: "COMMERCIAL SCALE",
          val: "$3.5M deals ($2.0M ARR)",
          sub: "Across public-sector engagements (individual organisations omitted)",
        },
        {
          label: "PROVISIONING SPEED",
          val: "Under 3 minutes",
          sub: "Layered Terraform (10-platform, 20-workload) down from 4 to 6 weeks",
        },
        {
          label: "POSTURE & EGRESS",
          val: "36 / 36 checks passed",
          sub: "Network posture and live SWP allow, deny, and bypass negative control",
        },
        {
          label: "PRIVATE MODEL PATH",
          val: "Private Service Connect",
          sub: "Zero public egress for Google APIs and the Gemini platform",
        },
      ],
      "showcase-algo-studio": [
        {
          label: "EXECUTION ENGINE",
          val: "Pyodide WebAssembly",
          sub: "Python 3 and SQLite 3 compiled locally in browser (zero backend)",
        },
        {
          label: "CURRICULUM SCOPE",
          val: "286 problems / 596 tests",
          sub: "120-day track with hidden edge cases and 20-criterion rubric grader",
        },
        {
          label: "VISUAL DEBUGGING",
          val: "AST & Heap Tracer",
          sub: "Live stack frames, pointer graphs, and empirical Big-O curve fitter",
        },
        {
          label: "VERIFICATION & SYNC",
          val: "60 / 60 tests verified",
          sub: "Offline PWA plus local Python sidecar with private GitHub Gist sync",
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
      { id: "bento-stat-3", prefix: "", target: 36, decimals: 0, suffix: "/36" },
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
      function updateTimelineSpine() {
        const vh = window.innerHeight || 800;
        const listRect = timelineList.getBoundingClientRect();
        const triggerY = vh * 0.62;
        const rawProgress = (triggerY - listRect.top) / Math.max(1, listRect.height);
        const ratio = Math.max(0.14, Math.min(1, rawProgress));
        spineFill.style.setProperty("--spine-progress", ratio.toFixed(4));

        timelineItems.forEach((item, idx) => {
          const itemRect = item.getBoundingClientRect();
          const isReached = idx === 0 || itemRect.top <= triggerY;
          item.classList.toggle("is-lit", isReached);
        });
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
          labelEl.textContent = isOpen ? "Hide abstract" : "Read abstract";
        }
      });
    });

    let specularRaf = 0;
    let pendingCard = null;
    let pendingClientX = 0;
    let pendingClientY = 0;

    return; /* Cursor-tracked radial card glow disabled for calmer surfaces */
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

  /* 3D Titanium iPhone Pocket Card (#iphone-intro inside #closing-cta), GPU-composited 60/120fps */
  function initIphoneStudioIntro() {
    const stage = document.getElementById("iphone-intro");
    const hoverZone = document.getElementById("closing-cta") || stage;
    const viewport = document.getElementById("iphone-3d-viewport");
    const rig = document.getElementById("iphone-3d-rig");
    const glint = document.getElementById("iphone-glass-glint");
    const shadow = document.getElementById("iphone-studio-shadow");
    const screen = document.getElementById("iphone-intro-screen");
    if (!stage || !viewport || !rig) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const restRx = 4;
    const restRy = -12;
    let targetRx = restRx;
    let targetRy = restRy;
    let curRx = restRx;
    let curRy = restRy;
    let isVisible = false;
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

    let cachedRect = { left: 0, top: 0, width: 320, height: 480, cx: 160, cy: 240 };
    function updateCachedRect() {
      const r = viewport.getBoundingClientRect();
      cachedRect = {
        left: r.left,
        top: r.top,
        width: Math.max(1, r.width),
        height: Math.max(1, r.height),
        cx: r.left + r.width * 0.5,
        cy: r.top + r.height * 0.5,
      };
    }

    function applyTransforms(rx, ry) {
      rig.style.transform = `scale3d(1, 1, 1) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (glint) {
        const gx = (-ry * 2.2).toFixed(1);
        const gy = (-26 + rx * 2.4).toFixed(1);
        glint.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      }
      if (shadow) {
        const sx = (-ry * 0.75).toFixed(1);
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

      applyTransforms(curRx, curRy);

      const settled =
        Math.abs(targetRx - curRx) < 0.025 && Math.abs(targetRy - curRy) < 0.025;
      if (isVisible && !document.hidden && (!settled || isDragging)) {
        rafId = requestAnimationFrame(renderRig);
      } else {
        if (settled) {
          curRx = targetRx;
          curRy = targetRy;
          applyTransforms(curRx, curRy);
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
          if (projEl) projEl.scrollIntoView({ behavior: "auto" });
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
      }, 160);
      setTimeout(() => {
        rig.classList.remove("is-diving");
        isDiving = false;
        nudgeRender();
      }, 600);
    }

    if (!reducedMotion) {
      updateCachedRect();
      applyTransforms(curRx, curRy);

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

      hoverZone.addEventListener(
        "pointermove",
        (e) => {
          if (isDragging || !isVisible || isDiving) return;
          const halfW = Math.max(200, cachedRect.width * 0.9);
          const halfH = Math.max(180, cachedRect.height * 0.55);
          const nx = Math.max(-1, Math.min(1, (e.clientX - cachedRect.cx) / halfW));
          const ny = Math.max(-1, Math.min(1, (e.clientY - cachedRect.cy) / halfH));
          targetRy = nx * 24;
          targetRx = -ny * 14;
          nudgeRender();
        },
        { passive: true }
      );

      window.addEventListener(
        "pointermove",
        (e) => {
          if (!isDragging || e.pointerId !== activePointerId) return;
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
            targetRy = Math.max(-44, Math.min(44, dragOriginRy + dx * 0.28));
            targetRx = Math.max(-24, Math.min(24, dragOriginRx - dy * 0.2));
            nudgeRender();
          }
        },
        { passive: true }
      );

      function endDrag(e) {
        if (!isDragging) return;
        if (e && activePointerId !== null && e.pointerId !== activePointerId) return;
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

      hoverZone.addEventListener("pointerenter", updateCachedRect, { passive: true });
      hoverZone.addEventListener("pointerleave", () => {
        if (isDragging) return;
        targetRx = restRx;
        targetRy = restRy;
        nudgeRender();
      });

      window.addEventListener("load", updateCachedRect, { passive: true });
      window.addEventListener("resize", updateCachedRect, { passive: true });
      onViewportScroll(() => {
        if (isVisible) updateCachedRect();
      });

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
        io.observe(hoverZone);
      } else {
        isVisible = true;
      }
    }

    stage.querySelectorAll("[data-phone-target]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (didDrag) return;
        e.stopPropagation();
        const sel = btn.getAttribute("data-phone-target") || "#about";
        if (sel.startsWith("#") && !sel.startsWith("#inspect-")) {
          recordScrollReturnOrigin("Back to Connect", window.scrollY || 0, document.querySelector(sel));
        }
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

  /* Slim 2px Scroll Progress Hairline Along Bottom Border of Sticky Navbar */
  function initScrollProgressHairline() {
    const bar = document.getElementById("nav-scroll-progress");
    if (!bar) return;

    function updateProgress() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.max(0, Math.min(1, (window.scrollY || window.pageYOffset || 0) / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    onViewportScroll(updateProgress);
    updateProgress();
  }

  function initScrollQoL() {
    const topBtn = document.getElementById("back-to-top-btn");
    const footerTopBtn = document.getElementById("footer-back-to-top");
    const subnav = document.getElementById("featured-subnav");
    const subnavCount = document.getElementById("featured-subnav-count");
    const subnavLinks = subnav ? Array.from(subnav.querySelectorAll(".featured-subnav-link")) : [];
    const featEl = document.getElementById("featured");
    const featStops = subnavLinks
      .map((a) => ({
        link: a,
        el: document.getElementById(a.getAttribute("data-featured-id") || ""),
      }))
      .filter((item) => Boolean(item.el));
    const returnChip = document.getElementById("scroll-return-chip");
    const returnGoBtn = document.getElementById("scroll-return-go");
    const returnDismissBtn = document.getElementById("scroll-return-dismiss");
    const returnLabelEl = document.getElementById("scroll-return-label");
    const dockEl = document.getElementById("apple-stage-dock");

    let lastY = window.scrollY || window.pageYOffset || 0;
    let upAccum = 0;
    let downAccum = 0;
    let showOnUp = false;
    let returnOrigin = null;
    let returnGuardUntil = 0;

    function isAnyModalOpen() {
      return Boolean(
        document.querySelector(
          ".closer-look-backdrop.is-open, .cmd-backdrop.is-open, .film-modal-backdrop.is-open"
        )
      );
    }

    function setReturnChipVisible(visible) {
      if (!returnChip) return;
      returnChip.classList.toggle("is-visible", visible);
      returnChip.setAttribute("aria-hidden", visible ? "false" : "true");
      if (returnGoBtn) returnGoBtn.tabIndex = visible ? 0 : -1;
      if (returnDismissBtn) returnDismissBtn.tabIndex = visible ? 0 : -1;
    }

    clearScrollReturnOrigin = () => {
      returnOrigin = null;
      setReturnChipVisible(false);
    };

    recordScrollReturnOrigin = (label, originY, targetEl) => {
      const destY =
        targetEl && typeof targetEl.getBoundingClientRect === "function"
          ? targetEl.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0)
          : -1;
      if (destY >= 0 && Math.abs(destY - originY) < 400) return;
      returnOrigin = { label: label || "Back", y: Math.max(0, Math.round(originY)) };
      returnGuardUntil = performance.now() + 1400;
      if (returnLabelEl) returnLabelEl.textContent = returnOrigin.label;
      queueSharedScrollFrame();
    };

    scrollPageToTop = (fromKeyboard) => {
      clearScrollReturnOrigin();
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      try {
        if (window.location.hash) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      } catch (_) {}
      if (fromKeyboard) {
        document.getElementById("top")?.focus({ preventScroll: true });
      }
    };

    if (topBtn) {
      topBtn.addEventListener("click", (e) => scrollPageToTop(e.detail === 0));
    }
    if (footerTopBtn) {
      footerTopBtn.addEventListener("click", (e) => scrollPageToTop(e.detail === 0));
    }
    if (returnGoBtn) {
      returnGoBtn.addEventListener("click", () => {
        if (!returnOrigin) return;
        const targetY = returnOrigin.y;
        clearScrollReturnOrigin();
        window.scrollTo({ top: targetY, behavior: getScrollBehavior() });
      });
    }
    if (returnDismissBtn) {
      returnDismissBtn.addEventListener("click", clearScrollReturnOrigin);
    }

    function syncScrollQoL() {
      const y = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, y / maxScroll));
      const modalOpen = isAnyModalOpen();
      const dockVisible = Boolean(dockEl && !dockEl.classList.contains("is-hidden"));

      const dy = y - lastY;
      lastY = y;
      if (dy < -1) {
        upAccum += -dy;
        downAccum = 0;
        if (upAccum >= 48) showOnUp = true;
      } else if (dy > 1) {
        downAccum += dy;
        upAccum = 0;
        if (downAccum >= 24) showOnUp = false;
      }
      if (y <= 360) {
        showOnUp = false;
        upAccum = 0;
      }

      if (topBtn) {
        const nearBottom = ratio >= 0.72 || maxScroll - y <= 480;
        const showTop = !modalOpen && !dockVisible && y > 560 && (nearBottom || showOnUp);
        topBtn.classList.toggle("is-visible", showTop);
        topBtn.setAttribute("aria-hidden", showTop ? "false" : "true");
        topBtn.tabIndex = showTop ? 0 : -1;
      }

      if (returnOrigin) {
        if (performance.now() > returnGuardUntil && Math.abs(y - returnOrigin.y) < 240) {
          returnOrigin = null;
          setReturnChipVisible(false);
        } else {
          setReturnChipVisible(!modalOpen && !dockVisible);
        }
      }

      if (subnav && featEl && featStops.length > 0) {
        const featRect = featEl.getBoundingClientRect();
        const inFeatured = !modalOpen && featRect.top <= 96 && featRect.bottom >= 160;
        subnav.classList.toggle("is-visible", inFeatured);
        subnav.setAttribute("aria-hidden", inFeatured ? "false" : "true");
        let activeIdx = 0;
        if (inFeatured) {
          for (let i = 0; i < featStops.length; i += 1) {
            if (featStops[i].el.getBoundingClientRect().top <= 160) {
              activeIdx = i;
            }
          }
          if (subnavCount) {
            const txt = `${activeIdx + 1} / ${featStops.length}`;
            if (subnavCount.textContent !== txt) subnavCount.textContent = txt;
          }
        }
        for (let i = 0; i < featStops.length; i += 1) {
          const isAct = inFeatured && i === activeIdx;
          const lnk = featStops[i].link;
          lnk.classList.toggle("active", isAct);
          lnk.tabIndex = inFeatured ? 0 : -1;
          if (isAct) {
            lnk.setAttribute("aria-current", "location");
          } else {
            lnk.removeAttribute("aria-current");
          }
        }
      }
    }

    if (dockEl && typeof MutationObserver === "function") {
      new MutationObserver(() => queueSharedScrollFrame()).observe(dockEl, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => queueSharedScrollFrame());
      ["projects-grid", "publications", "featured"].forEach((id) => {
        const node = document.getElementById(id);
        if (node) ro.observe(node);
      });
    }

    onViewportScroll(syncScrollQoL);
    syncScrollQoL();
  }

  /* Apple Cinema Lightbox Modal (Watch the Film) */
  let openFilmModal = () => {};

  function initFilmModal() {
    const heroTriggerBtn = document.getElementById("hero-watch-film-btn");
    const tracerTriggerBtn = document.getElementById("tracer-watch-film-btn");
    const jgTriggerBtn = document.getElementById("jg-watch-film-btn");
    const algoTriggerBtn = document.getElementById("algo-watch-film-btn");
    const uqTriggerBtn = document.getElementById("uq-watch-film-btn");
    const backdrop = document.getElementById("film-modal-backdrop");
    const sheetEl = document.getElementById("film-modal-sheet");
    const closeBtn = document.getElementById("film-modal-close-btn");
    const speedBtn = document.getElementById("film-speed-btn");
    const kickerEl = document.getElementById("film-modal-kicker");
    const durationEl = document.getElementById("film-modal-duration");
    const titleEl = document.getElementById("film-modal-title");
    const videoEl = document.getElementById("portfolio-film-video");
    if (videoEl) {
      videoEl.playsInline = true;
      videoEl.disablePictureInPicture = true;
      if (videoEl.controlsList && typeof videoEl.controlsList.add === "function") {
        videoEl.controlsList.add("nodownload", "noremoteplayback");
      }
    }
    const chapterBar = document.getElementById("film-chapter-bar");
    const liveCta = document.getElementById("film-live-cta");
    if (!backdrop || !videoEl) return;

    const FILMS = {
      portfolio: {
        id: "portfolio",
        kicker: "PORTFOLIO LAUNCH FILM",
        durationLabel: "1:18",
        durationSec: 78.0,
        title: "Elias Lim, Cloud and AI Engineer",
        src: "video/portfolio-film.mp4?v=20261217e",
        poster: "video/portfolio-film-poster.jpg?v=20261217e",
        vtt: "video/portfolio-film.vtt?v=20261217e",
        resumeKey: "elias_portfolio_film_resume_s",
        chapters: [
          {
            id: "profile",
            label: "Profile",
            start: 0,
            ctaLabel: "Explore Profile",
            ctaArrow: "\u2193",
            ctaHref: "#about",
            external: false,
          },
          {
            id: "tracer",
            label: "Agent Tracer",
            start: 11.68,
            ctaLabel: "Try Agent Tracer Sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/agent-tracer/index.html",
            external: true,
          },
          {
            id: "jumpgate",
            label: "Jumpgate",
            start: 22.72,
            ctaLabel: "View Jumpgate Overview",
            ctaArrow: "\u2197",
            ctaHref: "https://github.com/elim316/jumpgate-architecture-overview",
            external: true,
          },
          {
            id: "algo",
            label: "Algo Studio",
            start: 33.52,
            ctaLabel: "Launch Algo Studio",
            ctaArrow: "\u2197",
            ctaHref: "https://elim316.github.io/algo-studio/",
            external: true,
          },
          {
            id: "research",
            label: "Research",
            start: 43.82,
            ctaLabel: "Open Battery UQ Sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/uq-battery/index.html",
            external: true,
          },
          {
            id: "projects",
            label: "Impact",
            start: 56.25,
            ctaLabel: "Explore All 15 Projects",
            ctaArrow: "\u2193",
            ctaHref: "#projects",
            external: false,
          },
        ],
      },
      "agent-tracer": {
        id: "agent-tracer",
        kicker: "AGENT TRACER LAUNCH FILM",
        durationLabel: "0:48",
        durationSec: 48.0,
        title: "Antigravity Agent Tracer",
        src: "video/agent-tracer-film.mp4?v=20261220a",
        poster: "video/agent-tracer-film-poster.jpg?v=20261220a",
        vtt: "video/agent-tracer-film.vtt?v=20261220a",
        resumeKey: "elias_tracer_film_resume_s",
        chapters: [
          {
            id: "intro",
            label: "Intro",
            start: 0,
            ctaLabel: "Try Agent Tracer Sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/agent-tracer/index.html",
            external: true,
          },
          {
            id: "timeline",
            label: "Timeline",
            start: 8.8,
            ctaLabel: "Try Agent Tracer Sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/agent-tracer/index.html",
            external: true,
          },
          {
            id: "diff",
            label: "Code diff",
            start: 15.6,
            ctaLabel: "Try Agent Tracer Sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/agent-tracer/index.html",
            external: true,
          },
          {
            id: "views",
            label: "Three views",
            start: 21.8,
            ctaLabel: "Try Agent Tracer Sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/agent-tracer/index.html",
            external: true,
          },
          {
            id: "metrics",
            label: "Metrics",
            start: 31.1,
            ctaLabel: "View Agent Tracer Repo",
            ctaArrow: "\u2197",
            ctaHref: "https://github.com/elim316/Antigravity-Agent-Tracer-Plugin",
            external: true,
          },
        ],
      },
      jumpgate: {
        id: "jumpgate",
        kicker: "JUMPGATE LAUNCH FILM",
        durationLabel: "0:55",
        durationSec: 55.0,
        title: "Project Jumpgate",
        src: "video/jumpgate-film.mp4?v=20261220a",
        poster: "video/jumpgate-film-poster.jpg?v=20261220a",
        vtt: "video/jumpgate-film.vtt?v=20261220a",
        resumeKey: "elias_jumpgate_film_resume_s",
        chapters: [
          {
            id: "intro",
            label: "Intro",
            start: 0,
            ctaLabel: "Architecture overview",
            ctaArrow: "\u2197",
            ctaHref: "https://github.com/elim316/jumpgate-architecture-overview",
            external: true,
          },
          {
            id: "builder",
            label: "Agent + IM8 builder",
            start: 7.2,
            ctaLabel: "Architecture overview",
            ctaArrow: "\u2197",
            ctaHref: "https://github.com/elim316/jumpgate-architecture-overview",
            external: true,
          },
          {
            id: "topology",
            label: "Dual-VPC",
            start: 19.8,
            ctaLabel: "Architecture overview",
            ctaArrow: "\u2197",
            ctaHref: "https://github.com/elim316/jumpgate-architecture-overview",
            external: true,
          },
          {
            id: "checks",
            label: "IM8 checks",
            start: 31.6,
            ctaLabel: "Architecture overview",
            ctaArrow: "\u2197",
            ctaHref: "https://github.com/elim316/jumpgate-architecture-overview",
            external: true,
          },
          {
            id: "outcomes",
            label: "Outcomes",
            start: 42.5,
            ctaLabel: "Architecture overview",
            ctaArrow: "\u2197",
            ctaHref: "https://github.com/elim316/jumpgate-architecture-overview",
            external: true,
          },
        ],
      },
      "algo-studio": {
        id: "algo-studio",
        kicker: "ALGO STUDIO LAUNCH FILM",
        durationLabel: "0:50",
        durationSec: 50.0,
        title: "Algo Studio",
        src: "video/algo-studio-film.mp4?v=20261220a",
        poster: "video/algo-studio-film-poster.jpg?v=20261220a",
        vtt: "video/algo-studio-film.vtt?v=20261220a",
        resumeKey: "elias_algo_film_resume_s",
        chapters: [
          {
            id: "intro",
            label: "Intro",
            start: 0,
            ctaLabel: "Launch live app",
            ctaArrow: "\u2197",
            ctaHref: "https://elim316.github.io/algo-studio/",
            external: true,
          },
          {
            id: "visualiser",
            label: "Visualiser",
            start: 10.6,
            ctaLabel: "Launch live app",
            ctaArrow: "\u2197",
            ctaHref: "https://elim316.github.io/algo-studio/",
            external: true,
          },
          {
            id: "edge-cases",
            label: "Edge cases",
            start: 20.7,
            ctaLabel: "Launch live app",
            ctaArrow: "\u2197",
            ctaHref: "https://elim316.github.io/algo-studio/",
            external: true,
          },
          {
            id: "tracks-sql",
            label: "Tracks & SQL",
            start: 29.0,
            ctaLabel: "Launch live app",
            ctaArrow: "\u2197",
            ctaHref: "https://elim316.github.io/algo-studio/",
            external: true,
          },
          {
            id: "metrics",
            label: "Metrics",
            start: 38.4,
            ctaLabel: "Launch live app",
            ctaArrow: "\u2197",
            ctaHref: "https://elim316.github.io/algo-studio/",
            external: true,
          },
        ],
      },
      research: {
        id: "research",
        kicker: "RESEARCH LAUNCH FILM",
        durationLabel: "1:34",
        durationSec: 94.0,
        title: "Battery UQ & XAI",
        src: "video/research-film.mp4?v=20261220a",
        poster: "video/research-film-poster.jpg?v=20261220a",
        vtt: "video/research-film.vtt?v=20261220a",
        resumeKey: "elias_research_film_resume_s",
        chapters: [
          {
            id: "overview",
            label: "Phone to EV",
            start: 0,
            ctaLabel: "Open live sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/uq-battery/index.html",
            external: true,
          },
          {
            id: "uq-band",
            label: "UQ band",
            start: 22.7,
            ctaLabel: "Open live sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/uq-battery/index.html",
            external: true,
          },
          {
            id: "xai-explain",
            label: "4 XAI methods",
            start: 35.5,
            ctaLabel: "Open live sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/uq-battery/index.html",
            external: true,
          },
          {
            id: "new-cells",
            label: "University labs",
            start: 58.7,
            ctaLabel: "Open live sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/uq-battery/index.html",
            external: true,
          },
          {
            id: "summary",
            label: "Plain results",
            start: 69.5,
            ctaLabel: "Open live sandbox",
            ctaArrow: "\u2197",
            ctaHref: "sandbox/uq-battery/index.html",
            external: true,
          },
        ],
      },
    };

    const SPEED_STEPS = [1, 1.25, 1.5];
    const liveCtaLabelEl = liveCta ? liveCta.querySelector(".film-live-cta-label") : null;
    const liveCtaArrowEl = liveCta ? liveCta.querySelector(".film-live-cta-arrow") : null;

    let activeFilm = FILMS.portfolio;
    let loadedFilmId = "portfolio";
    let chapterBtns = [];
    let lastTriggerEl = null;
    let activeChapterId = activeFilm.chapters[0].id;
    let speedIndex = 0;
    let pendingSeekTarget = null;
    let pendingFilmMetaHandler = null;

    function clearPendingFilmMeta() {
      if (pendingFilmMetaHandler) {
        videoEl.removeEventListener("loadedmetadata", pendingFilmMetaHandler);
        pendingFilmMetaHandler = null;
      }
    }

    function readResumeTime(film) {
      try {
        const stored = parseFloat(window.sessionStorage.getItem(film.resumeKey) || "0");
        if (Number.isFinite(stored) && stored > 1.5 && stored < film.durationSec - 3) {
          return stored;
        }
      } catch {
        /* sessionStorage unavailable */
      }
      return 0;
    }

    function persistResumeTime(seconds, film = activeFilm) {
      const clean = Number.isFinite(seconds) && seconds > 1.5 ? seconds : 0;
      try {
        if (clean > 0) {
          window.sessionStorage.setItem(film.resumeKey, clean.toFixed(2));
        } else {
          window.sessionStorage.removeItem(film.resumeKey);
        }
      } catch {
        /* sessionStorage unavailable */
      }
    }

    function getChapterForTime(timeSec) {
      const t = Number.isFinite(timeSec) ? timeSec : 0;
      const list = activeFilm.chapters;
      let match = list[0];
      for (let i = 0; i < list.length; i += 1) {
        if (t + 0.15 >= list[i].start) {
          match = list[i];
        }
      }
      return match;
    }

    function renderChapterButtons(film) {
      if (!chapterBar) return;
      chapterBar.textContent = "";
      chapterBtns = film.chapters.map((ch, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.className = idx === 0 ? "film-chapter-btn is-active" : "film-chapter-btn";
        btn.dataset.chapterId = ch.id;
        btn.dataset.chapterTime = String(ch.start);
        btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
        btn.textContent = ch.label;
        btn.addEventListener("click", () => seekToChapter(ch));
        chapterBar.appendChild(btn);
        return btn;
      });
    }

    function applyChapterState(chapter) {
      if (!chapter) return;
      activeChapterId = chapter.id;

      let activeBtn = null;
      chapterBtns.forEach((btn) => {
        const isCurrent = btn.dataset.chapterId === chapter.id;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", isCurrent ? "true" : "false");
        if (isCurrent) activeBtn = btn;
      });

      if (activeBtn && chapterBar && chapterBar.scrollWidth > chapterBar.clientWidth + 4) {
        activeBtn.scrollIntoView({ behavior: getScrollBehavior(), block: "nearest", inline: "nearest" });
      }

      if (liveCta) {
        liveCta.setAttribute("href", chapter.ctaHref);
        if (chapter.external) {
          liveCta.setAttribute("target", "_blank");
          liveCta.setAttribute("rel", "noopener noreferrer");
        } else {
          liveCta.removeAttribute("target");
          liveCta.removeAttribute("rel");
        }
        if (liveCtaLabelEl) {
          liveCtaLabelEl.textContent = chapter.ctaLabel;
        }
        if (liveCtaArrowEl) {
          liveCtaArrowEl.textContent = chapter.ctaArrow;
        }
      }
    }

    function syncChapterFromVideo() {
      if (pendingSeekTarget) {
        const nearTarget = Math.abs((videoEl.currentTime || 0) - pendingSeekTarget.time) < 1.5;
        if (nearTarget || performance.now() > pendingSeekTarget.expiresAt) {
          pendingSeekTarget = null;
        } else {
          return;
        }
      }
      const chapter = getChapterForTime(videoEl.currentTime);
      if (chapter.id !== activeChapterId) {
        applyChapterState(chapter);
      }
    }

    function applyPlaybackRate(rate) {
      videoEl.playbackRate = rate;
      if (speedBtn) {
        const label = `${rate}x`;
        speedBtn.textContent = label;
        speedBtn.classList.toggle("is-fast", rate > 1);
        speedBtn.setAttribute("aria-label", `Playback speed ${label}`);
      }
    }

    function loadFilmIntoPlayer(film) {
      activeFilm = film;
      if (kickerEl) kickerEl.textContent = film.kicker;
      if (durationEl) durationEl.textContent = film.durationLabel;
      if (titleEl) titleEl.textContent = film.title;
      renderChapterButtons(film);

      if (loadedFilmId !== film.id) {
        videoEl.preload = "auto";
        videoEl.pause();
        videoEl.setAttribute("poster", film.poster);
        const sourceEl = videoEl.querySelector("source");
        if (sourceEl) {
          sourceEl.setAttribute("src", film.src);
        } else {
          videoEl.setAttribute("src", film.src);
        }
        const trackEl = videoEl.querySelector("track");
        if (trackEl) {
          trackEl.setAttribute("src", film.vtt);
        }
        loadedFilmId = film.id;
        videoEl.load();
      }
      if (videoEl.textTracks) {
        for (let i = 0; i < videoEl.textTracks.length; i += 1) {
          videoEl.textTracks[i].mode = "disabled";
        }
      }
    }

    function seekToChapter(chapter) {
      if (!chapter) return;
      pendingSeekTarget = {
        id: chapter.id,
        time: chapter.start,
        expiresAt: performance.now() + 2000,
      };
      applyChapterState(chapter);
      clearPendingFilmMeta();
      const seekToken = claimVideoPlayback(videoEl, { stopNarration: true });
      const performSeek = () => {
        if (!isCurrentVideoToken(videoEl, seekToken) || !backdrop.classList.contains("is-open")) return;
        videoEl.currentTime = chapter.start;
        videoEl.playbackRate = SPEED_STEPS[speedIndex];
        persistResumeTime(chapter.start);
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              if (!isCurrentVideoToken(videoEl, seekToken) || !backdrop.classList.contains("is-open")) {
                if (!videoEl.paused) videoEl.pause();
              }
            })
            .catch(() => {
              if (isCurrentVideoToken(videoEl, seekToken)) releaseVideoPlayback(videoEl);
            });
        }
      };

      if (videoEl.readyState >= 1) {
        performSeek();
      } else {
        videoEl.preload = "auto";
        pendingFilmMetaHandler = () => {
          pendingFilmMetaHandler = null;
          performSeek();
        };
        videoEl.addEventListener("loadedmetadata", pendingFilmMetaHandler, { once: true });
        videoEl.load();
      }
    }

    function open(filmId = "portfolio", originEl = null) {
      const film = Object.prototype.hasOwnProperty.call(FILMS, filmId) ? FILMS[filmId] : FILMS.portfolio;
      clearPendingFilmMeta();
      pendingSeekTarget = null;
      const defaultTrigger =
        film.id === "agent-tracer"
          ? (tracerTriggerBtn || heroTriggerBtn)
          : film.id === "jumpgate"
            ? (jgTriggerBtn || heroTriggerBtn)
            : film.id === "algo-studio"
              ? (algoTriggerBtn || heroTriggerBtn)
              : film.id === "research"
                ? (uqTriggerBtn || heroTriggerBtn)
                : heroTriggerBtn;
      lastTriggerEl = originEl || document.activeElement || defaultTrigger;
      const switchingFilm = loadedFilmId !== film.id;
      loadFilmIntoPlayer(film);
      const openToken = claimVideoPlayback(videoEl, { stopNarration: true });

      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      syncModalA11y();

      const targetTime = readResumeTime(film);
      applyChapterState(getChapterForTime(targetTime));
      applyPlaybackRate(SPEED_STEPS[speedIndex]);

      if (sheetEl) {
        requestAnimationFrame(() => sheetEl.focus({ preventScroll: true }));
      } else if (closeBtn) {
        requestAnimationFrame(() => closeBtn.focus());
      }

      const startPlayback = () => {
        if (!isCurrentVideoToken(videoEl, openToken) || !backdrop.classList.contains("is-open")) return;
        if (targetTime > 1.5) {
          const maxSeek = Number.isFinite(videoEl.duration) && videoEl.duration > 4
            ? Math.min(targetTime, videoEl.duration - 3)
            : targetTime;
          if (Math.abs(videoEl.currentTime - maxSeek) > 0.4) {
            videoEl.currentTime = maxSeek;
          }
        } else if (switchingFilm && videoEl.currentTime > 0.4) {
          videoEl.currentTime = 0;
        }
        videoEl.playbackRate = SPEED_STEPS[speedIndex];
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              if (!isCurrentVideoToken(videoEl, openToken) || !backdrop.classList.contains("is-open")) {
                if (!videoEl.paused) videoEl.pause();
              }
            })
            .catch(() => {
              if (isCurrentVideoToken(videoEl, openToken)) releaseVideoPlayback(videoEl);
            });
        }
      };

      if ((switchingFilm || targetTime > 1.5) && videoEl.readyState < 1) {
        videoEl.preload = "auto";
        pendingFilmMetaHandler = () => {
          pendingFilmMetaHandler = null;
          startPlayback();
        };
        videoEl.addEventListener("loadedmetadata", pendingFilmMetaHandler, { once: true });
        if (!switchingFilm) {
          videoEl.load();
        }
      } else {
        videoEl.preload = "auto";
        startPlayback();
      }
    }

    function close() {
      if (!backdrop.classList.contains("is-open")) return;
      clearPendingFilmMeta();
      const cur = videoEl.currentTime;
      const dur = videoEl.duration;
      if (videoEl.ended || (Number.isFinite(dur) && cur >= dur - 3)) {
        persistResumeTime(0);
      } else if (cur > 1.5) {
        persistResumeTime(cur);
      }
      releaseVideoPlayback(videoEl);
      videoEl.pause();
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      if (!getTopOpenModal()) {
        document.body.style.overflow = "";
      }
      syncModalA11y();
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function" && lastTriggerEl.isConnected) {
        lastTriggerEl.focus();
      }
      if (typeof syncHeroAmbientReel === "function") {
        syncHeroAmbientReel();
      }
      if (typeof syncAlgoAmbientReel === "function") {
        syncAlgoAmbientReel();
      }
    }

    openFilmModal = (filmId = "portfolio", originEl = null) => open(filmId, originEl);

    if (heroTriggerBtn) {
      heroTriggerBtn.addEventListener("click", () => open("portfolio", heroTriggerBtn));
    }
    if (tracerTriggerBtn) {
      tracerTriggerBtn.addEventListener("click", () => open("agent-tracer", tracerTriggerBtn));
    }
    if (jgTriggerBtn) {
      jgTriggerBtn.addEventListener("click", () => open("jumpgate", jgTriggerBtn));
    }
    if (algoTriggerBtn) {
      algoTriggerBtn.addEventListener("click", () => open("algo-studio", algoTriggerBtn));
    }
    if (uqTriggerBtn) {
      uqTriggerBtn.addEventListener("click", () => open("research", uqTriggerBtn));
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", close);
    }
    if (speedBtn) {
      speedBtn.addEventListener("click", () => {
        speedIndex = (speedIndex + 1) % SPEED_STEPS.length;
        applyPlaybackRate(SPEED_STEPS[speedIndex]);
      });
    }

    if (liveCta) {
      liveCta.addEventListener("click", (e) => {
        const chapter = activeFilm.chapters.find((item) => item.id === activeChapterId) || activeFilm.chapters[0];
        if (!chapter.external) {
          e.preventDefault();
          close();
          const targetEl = document.querySelector(chapter.ctaHref);
          if (targetEl) {
            const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            targetEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
          }
        } else {
          if (videoEl.currentTime > 1.5) {
            persistResumeTime(videoEl.currentTime);
          }
          releaseVideoPlayback(videoEl);
          videoEl.pause();
        }
      });
    }

    videoEl.addEventListener("loadedmetadata", () => {
      if (videoEl.textTracks) {
        for (let i = 0; i < videoEl.textTracks.length; i += 1) {
          videoEl.textTracks[i].mode = "disabled";
        }
      }
    });
    videoEl.addEventListener("timeupdate", syncChapterFromVideo);
    videoEl.addEventListener("seeked", syncChapterFromVideo);
    videoEl.addEventListener("ended", () => {
      persistResumeTime(0);
      applyChapterState(activeFilm.chapters[activeFilm.chapters.length - 1]);
    });

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });

    window.addEventListener("keydown", (e) => {
      if (!backdrop.classList.contains("is-open") || getTopOpenModal() !== backdrop) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const activeEl = document.activeElement;
      const activeTag = activeEl && activeEl.tagName ? activeEl.tagName.toUpperCase() : "";
      if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT" || (activeEl && activeEl.isContentEditable)) {
        return;
      }

      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }

      if (e.code === "Space" || e.key === " ") {
        if (activeEl === videoEl) return;
        e.preventDefault();
        if (videoEl.paused) {
          const spaceToken = claimVideoPlayback(videoEl, { stopNarration: !videoEl.muted });
          const playPromise = videoEl.play();
          if (playPromise && typeof playPromise.then === "function") {
            playPromise
              .then(() => {
                if (!isCurrentVideoToken(videoEl, spaceToken) || !backdrop.classList.contains("is-open")) {
                  if (!videoEl.paused) videoEl.pause();
                }
              })
              .catch(() => {
                if (isCurrentVideoToken(videoEl, spaceToken)) releaseVideoPlayback(videoEl);
              });
          }
        } else {
          releaseVideoPlayback(videoEl);
          videoEl.pause();
        }
        return;
      }

      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        if (activeEl === videoEl) return;
        e.preventDefault();
        const delta = e.key === "ArrowRight" ? 5 : -5;
        const maxDur = Number.isFinite(videoEl.duration) ? videoEl.duration : activeFilm.durationSec;
        const nextTime = Math.max(0, Math.min(maxDur, (videoEl.currentTime || 0) + delta));
        videoEl.currentTime = nextTime;
        syncChapterFromVideo();
        return;
      }

      if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        videoEl.muted = !videoEl.muted;
        return;
      }

      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        try {
          if (document.fullscreenElement) {
            if (typeof document.exitFullscreen === "function") {
              document.exitFullscreen().catch(() => {});
            }
          } else if (typeof videoEl.requestFullscreen === "function") {
            videoEl.requestFullscreen().catch(() => {});
          }
        } catch {
          /* Fullscreen API unavailable */
        }
      }
    });

    registerVideoController(
      videoEl,
      () => {
        clearPendingFilmMeta();
        releaseVideoPlayback(videoEl);
        if (!videoEl.paused) videoEl.pause();
      },
      { ambient: false }
    );

    renderChapterButtons(FILMS.portfolio);
    applyChapterState(FILMS.portfolio.chapters[0]);
    applyPlaybackRate(SPEED_STEPS[0]);
  }

  let syncHeroAmbientReel = () => {};
  let syncHeroAmbientTheme = () => {};
  let syncAlgoAmbientReel = () => {};

  function initHeroAmbientVideo() {
    const stageEl = document.getElementById("hero-reel-stage");
    const videoEl = document.getElementById("hero-ambient-video");
    if (!stageEl || !videoEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.disablePictureInPicture = true;
    if (videoEl.controlsList && typeof videoEl.controlsList.add === "function") {
      videoEl.controlsList.add("nodownload", "noremoteplayback");
    }

    const HERO_MEDIA = {
      light: {
        src: "video/hero-ambient.mp4?v=20261213a",
        poster: "video/hero-ambient-poster.jpg?v=20261214b",
      },
      dark: {
        src: "video/hero-ambient-dark.mp4?v=20261214b",
        poster: "video/hero-ambient-dark-poster.jpg?v=20261214b",
      },
    };
    const sourceEl = videoEl.querySelector("source");
    let activeHeroTheme = "light";
    let pendingMetaHandler = null;
    let heroSourceDirty = false;

    const reducedMotionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(conn && (conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g"));
    let playbackPaused = Boolean((reducedMotionQuery && reducedMotionQuery.matches) || saveData);
    let inViewport = true;

    function syncPlayback() {
      const shouldPlay =
        !playbackPaused &&
        inViewport &&
        !document.hidden &&
        !hasActiveNonAmbientVideo(videoEl);
      if (shouldPlay) {
        if (videoEl.preload !== "auto") {
          videoEl.preload = "auto";
        }
        if (heroSourceDirty) {
          heroSourceDirty = false;
          videoEl.load();
        }
        videoEl.defaultMuted = true;
        videoEl.muted = true;
        videoEl.playsInline = true;
        const p = videoEl.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            if (playbackPaused || !inViewport || document.hidden || hasActiveNonAmbientVideo(videoEl)) {
              if (!videoEl.paused) videoEl.pause();
            }
          }).catch((err) => {
            if (
              err &&
              err.name === "AbortError" &&
              !playbackPaused &&
              inViewport &&
              !document.hidden &&
              !hasActiveNonAmbientVideo(videoEl)
            ) {
              videoEl.addEventListener("canplay", syncPlayback, { once: true });
            }
          });
        }
      } else {
        videoEl.pause();
      }
    }

    const pauseHeroAmbient = () => {
      videoEl.pause();
    };
    syncHeroAmbientReel = syncPlayback;
    registerVideoController(videoEl, pauseHeroAmbient, { ambient: true });

    function applyHeroTheme(theme) {
      const nextTheme = theme === "dark" ? "dark" : "light";
      if (nextTheme === activeHeroTheme) return;
      activeHeroTheme = nextTheme;
      const media = HERO_MEDIA[nextTheme];
      const resumeAt = Number.isFinite(videoEl.currentTime) ? videoEl.currentTime : 0;
      if (pendingMetaHandler) {
        videoEl.removeEventListener("loadedmetadata", pendingMetaHandler);
        pendingMetaHandler = null;
      }
      videoEl.setAttribute("poster", media.poster);
      if (sourceEl) {
        sourceEl.setAttribute("src", media.src);
      } else {
        videoEl.setAttribute("src", media.src);
      }
      const canLoadNow =
        !saveData &&
        !playbackPaused &&
        inViewport &&
        !document.hidden &&
        !hasActiveNonAmbientVideo(videoEl);
      if (!canLoadNow) {
        videoEl.preload = "none";
        heroSourceDirty = true;
        if (videoEl.readyState > 0) videoEl.load();
        return;
      }
      heroSourceDirty = false;
      videoEl.preload = "auto";
      pendingMetaHandler = () => {
        pendingMetaHandler = null;
        if (activeHeroTheme !== nextTheme) return;
        if (resumeAt > 0.1 && Number.isFinite(videoEl.duration) && resumeAt < videoEl.duration) {
          videoEl.currentTime = resumeAt;
        }
        syncPlayback();
      };
      videoEl.addEventListener("loadedmetadata", pendingMetaHandler, { once: true });
      videoEl.load();
    }
    syncHeroAmbientTheme = applyHeroTheme;

    if (typeof IntersectionObserver === "function") {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          if (!entry) return;
          inViewport = entry.isIntersecting;
          syncPlayback();
        },
        { threshold: 0.08 }
      );
      observer.observe(stageEl);
    }

    document.addEventListener("visibilitychange", syncPlayback);

    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", (ev) => {
        playbackPaused = ev.matches || saveData;
        syncPlayback();
      });
    }

    if (document.documentElement.getAttribute("data-theme") === "dark") {
      applyHeroTheme("dark");
    } else {
      syncPlayback();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initGlobalVideoCoordinator();
    initModalFocusTrap();
    initPortraitAndMobilePolish();
    initHeroAmbientVideo();
    updateFilterCounts();
    renderProjects();
    initScrollProgressHairline();
    initScrollQoL();
    initIphoneStudioIntro();
    initAboutConsole();
    initFlagshipSandboxes();
    initHeroScrollPhysics();
    initFilters();
    initProjectsViewSwitcher();
    initNavHighlight();
    initScrollReveal();
    initBibtexButtons();
    initLocalClock();
    initFilmModal();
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
