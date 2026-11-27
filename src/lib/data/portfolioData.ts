import spatialkitImg from "../../images/spatialkit-preview.png";
import patchpilotImg from "../../images/patchpilot.png";
import yezirPortfolioImg from "../../images/yezir-portfolio.png";
import laborieKiwiImg from "../../images/laborie-kiwi.png";
import diasporaHealthImg from "../../images/diaspora-health-cover.png";
import hackathon1Img from "../../images/hackathon1.jpg";
import hackathon2Img from "../../images/hackthon2.jpg";
import leapilityImg from "../../images/leapility.jpg";
import room14Img from "../../images/4krender.png";
import donutImg from "../../images/content.jpg";

export interface SelectedProject {
  id: string;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  image: string;
}

export interface ProductionDelivery {
  id: string;
  name: string;
  role: string;
  summary: string;
  tags: string[];
  liveUrl: string;
  liveLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  image: string;
  imageContain?: boolean;
}

export interface OpenSourceRepo {
  repo: string;
  count: number;
  summary: string;
  prsUrl: string;
}

export interface HackathonWin {
  id: string;
  placement: string;
  name: string;
  event: string;
  summary: string;
  image: string;
  tweetUrl: string;
  repoUrl?: string;
}

export interface Render3D {
  id: string;
  name: string;
  tool: string;
  image: string;
  instagramUrl: string;
  behanceUrl: string;
}

export const selectedProjects: SelectedProject[] = [
  {
    id: "spatialkit",
    name: "SpatialKit",
    tagline: "Interactive 3D playground, model inspector & tactile control kit",
    category: "3d toolkit",
    summary:
      "Extracted directly from my production 3D component work on the Laborie Kiwi clinical simulator into a standalone toolkit and client-side playground for React Three Fiber.",
    highlights: [
      "Upload any local .glb / .gltf model directly in the browser with zero server round-trips.",
      "Includes 7 interactive staging rigs (Material Lab, Spotlight, Gimbal, Spatial Rig, Part Split, Studio, Slicer) plus accessible tactile primitives (DialControl, JoystickControl, TimelineScrubber).",
      "Pin exact 3D surface hotspots, fly guided camera tours, measure distances with 3D calipers, and export ready-to-run React Three Fiber code in one click."
    ],
    stack: ["TypeScript", "Three.js", "React Three Fiber"],
    liveUrl: "https://spatialkit.netlify.app/",
    repoUrl: "https://github.com/grzdev/spatialkit",
    image: spatialkitImg
  },
  {
    id: "patchpilot",
    name: "PatchPilot",
    tagline: "Open-source issue screening & verified PR preparation workbench",
    category: "dev tool",
    summary:
      "Full-stack mission control that helps developers discover active open-source repos, inspect folder trees, screen out stale/duplicate issues, and prepare evidence-backed pull requests.",
    highlights: [
      "Curated repository discovery across 100+ projects plus instant folder-tree inspection for any public GitHub repo.",
      "GitHub OAuth session flow, heuristic issue screening, streaming source analysis, and deterministic line-citation verification.",
      "Backed by 45 passing automated tests covering screening, ranking, OAuth, and scan validation."
    ],
    stack: ["Next.js 16", "React 19", "TypeScript"],
    liveUrl: "https://patchpiilot.netlify.app/",
    repoUrl: "https://github.com/grzdev/patchpilot",
    image: patchpilotImg
  },
  {
    id: "yezir-hasan",
    name: "Yezir Hasan",
    tagline: "Custom client portfolio built with Svelte & Tailwind CSS",
    category: "client site",
    summary:
      "Responsive, fast-loading personal portfolio engineered in Svelte and Tailwind CSS with tailored motion, clean typography, and crisp mobile ergonomics.",
    highlights: [
      "Built end-to-end in Svelte + Tailwind CSS, demonstrating practical fluency shipping clean web experiences outside React.",
      "Focused on snappy page loads, smooth micro-interactions, and responsive visual hierarchy across screen sizes."
    ],
    stack: ["Svelte", "JavaScript", "Tailwind CSS"],
    liveUrl: "https://yezirhasan.netlify.app/",
    repoUrl: "https://github.com/grzdev/yezirhasan",
    image: yezirPortfolioImg
  }
];

export const productionWork: ProductionDelivery[] = [
  {
    id: "laborie-kiwi",
    name: "Laborie Kiwi 3D Clinical E-Simulation",
    role: "Core Frontend & 3D Interaction Contributor",
    summary:
      "Interactive clinical training simulation for Laborie's Kiwi Vacuum-Assisted Delivery System guiding medical professionals through 6 delivery scenarios with custom WebGL/Three.js controls—work that directly inspired SpatialKit.",
    tags: ["React", "TypeScript", "Three.js / 3D", "Clinical Simulation"],
    liveUrl: "https://www.laborie.com/product/kiwi/",
    liveLabel: "laborie.com/product/kiwi",
    image: laborieKiwiImg,
    imageContain: true
  },
  {
    id: "diaspora-health-cover",
    name: "Diaspora Health Cover (NEM Health)",
    role: "Frontend Web Engineer",
    summary:
      "Cross-border digital health insurance platform enabling Nigerians in the diaspora to compare plans, enroll family beneficiaries, and pay securely online from overseas. Also contributed to the companion NEM Insurance Plc site.",
    tags: ["Cross-Border Payments", "Responsive UI", "Production Web"],
    liveUrl: "https://diasporahealthcover.com/",
    liveLabel: "diasporahealthcover.com",
    secondaryUrl: "https://nem-insurance.com/",
    secondaryLabel: "nem-insurance.com",
    image: diasporaHealthImg
  }
];

export const openSourceRepos: OpenSourceRepo[] = [
  {
    repo: "pnpm/pnpm",
    count: 26,
    summary: "CLI config validation, workspace manifest hardening & env-var edge cases.",
    prsUrl: "https://github.com/pnpm/pnpm/pulls?q=is%3Apr+author%3Agrzdev+is%3Amerged"
  },
  {
    repo: "TanStack/query",
    count: 23,
    summary: "Upstream fixes across vue-query-devtools, svelte-query-devtools, angular, solid & react.",
    prsUrl: "https://github.com/TanStack/query/pulls?q=is%3Apr+author%3Agrzdev+is%3Amerged"
  },
  {
    repo: "use-agent-os/agent-os",
    count: 18,
    summary: "Python WebSocket reply serialization, proxy headers, Slack/Teams streaming & tools.",
    prsUrl: "https://github.com/use-agent-os/agent-os/pulls?q=is%3Apr+author%3Agrzdev+is%3Amerged"
  },
  {
    repo: "autonomys (drive / sdk / portal)",
    count: 20,
    summary: "Payment-intent error polling, connect-app API key flow, BigInt pricing & test suites.",
    prsUrl: "https://github.com/autonomys/auto-drive/pulls?q=is%3Apr+author%3Agrzdev+is%3Amerged"
  },
  {
    repo: "vitejs/vite",
    count: 8,
    summary: "CLI help flags, build defaults, template documentation & test coverage.",
    prsUrl: "https://github.com/vitejs/vite/pulls?q=is%3Apr+author%3Agrzdev+is%3Amerged"
  },
  {
    repo: "lucide-icons/lucide",
    count: 6,
    summary: "Windows path build fixes, shared a11y guards, bundle deduplication & unit tests.",
    prsUrl: "https://github.com/lucide-icons/lucide/pulls?q=is%3Apr+author%3Agrzdev+is%3Amerged"
  },
  {
    repo: "actualbudget/actual",
    count: 3,
    summary: "Windows backend build fix, IPv4 bind fallback & report restoration timing.",
    prsUrl: "https://github.com/actualbudget/actual/pulls?q=is%3Apr+author%3Agrzdev+is%3Amerged"
  },
  {
    repo: "TestSprite/testsprite-cli",
    count: 3,
    summary: "CLI validation error guards, schedule column checks & dry-run output fixes.",
    prsUrl: "https://github.com/TestSprite/testsprite-cli/pulls?q=is%3Apr+author%3Agrzdev+is%3Amerged"
  },
  {
    repo: "remix-run/react-router",
    count: 1,
    summary: "Upstream fix merged into React Router.",
    prsUrl: "https://github.com/remix-run/react-router/pulls?q=is%3Apr+author%3Agrzdev+is%3Amerged"
  }
];

export const hackathonWins: HackathonWin[] = [
  {
    id: "skillsheet",
    placement: "1st place",
    name: "SkillSheet",
    event: "Z.ai × Roo Code Hackathon",
    summary: "Prompt-driven CV generator with live multi-template rendering and PDF export.",
    image: hackathon1Img,
    tweetUrl: "https://x.com/Zai_org/status/1960326809515696535?s=20",
    repoUrl: "https://github.com/grzdev/skillsheet"
  },
  {
    id: "learn-from-anything",
    placement: "3rd place",
    name: "Learn from Anything",
    event: "Leapility Hackathon",
    summary: "AI learning playbook turning videos, articles, and text into structured guides.",
    image: leapilityImg,
    tweetUrl: "https://x.com/leapility/status/2039670636805607633?s=20"
  },
  {
    id: "webgrabber",
    placement: "6th place",
    name: "WebGrabber",
    event: "CreaoAI Hackathon",
    summary: "Real-time image color extractor with live cursor sampling and HEX/RGB export.",
    image: hackathon2Img,
    tweetUrl: "https://x.com/CreaoAI/status/2018740778680701096?s=20"
  }
];

export const renders3D: Render3D[] = [
  {
    id: "room-14",
    name: "Room 14",
    tool: "Blender 3D",
    image: room14Img,
    instagramUrl: "https://www.instagram.com/p/DPG9JWlDIrj/?igsh=MXU5ejZsbjJpZm50OA==",
    behanceUrl: "https://www.behance.net/gallery/235695887/room-14"
  },
  {
    id: "3d-donut",
    name: "3D Donut",
    tool: "Blender 3D",
    image: donutImg,
    instagramUrl: "https://www.instagram.com/share/BAMGK-fYZ9",
    behanceUrl: "https://www.behance.net/gallery/235695171/donut"
  }
];
