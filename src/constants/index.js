import {
  mobile,
  backend,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  git,
  docker,
} from "../assets";

export const profileUrls = {
  linkedIn: "https://www.linkedin.com/in/ahunem-nigussie-a5a486366/",
  gitHub: "https://github.com/ahita1",
  upwork: "https://www.upwork.com/freelancers/~0139d158a09317394c",
};

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-stack Web Applications",
    icon: web,
  },
  {
    title: "Healthcare AI Integration",
    icon: backend,
  },
  {
    title: "Cloud Infrastructure & DevOps",
    icon: backend,
  },
  {
    title: "Cross-platform Mobile Apps",
    icon: mobile,
  },
];

const makeSkillIcon = (label, color) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" rx="24" fill="${color}"/><text x="64" y="78" text-anchor="middle" font-family="Arial,sans-serif" font-size="${label.length > 3 ? 32 : 44}" font-weight="700" fill="#fff">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const technologies = [
  { name: "Python", icon: makeSkillIcon("Py", "#3776AB") },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "SQL", icon: makeSkillIcon("SQL", "#4479A1") },
  { name: "HTML", icon: html },
  { name: "CSS", icon: css },
  { name: "React", icon: reactjs },
  { name: "Vue.js", icon: makeSkillIcon("Vue", "#42B883") },
  { name: "Flutter", icon: makeSkillIcon("Fl", "#02569B") },
  { name: "FastAPI", icon: makeSkillIcon("API", "#009688") },
  { name: "Django", icon: makeSkillIcon("Dj", "#092E20") },
  { name: "Express.js", icon: makeSkillIcon("Ex", "#444444") },
  { name: "PostgreSQL", icon: makeSkillIcon("Pg", "#4169E1") },
  { name: "Google Cloud", icon: makeSkillIcon("GCP", "#4285F4") },
  { name: "Docker", icon: docker },
  { name: "Kubernetes", icon: makeSkillIcon("K8s", "#326CE5") },
  { name: "Terraform", icon: makeSkillIcon("Tf", "#7B42BC") },
  { name: "Cloud Run", icon: makeSkillIcon("Run", "#4285F4") },
  { name: "GKE", icon: makeSkillIcon("GKE", "#326CE5") },
  { name: "CI/CD", icon: makeSkillIcon("CI/CD", "#326CE5") },
  { name: "LLM Integration", icon: makeSkillIcon("LLM", "#915EFF") },
  { name: "Generative AI", icon: makeSkillIcon("GenAI", "#915EFF") },
  { name: "NLP", icon: makeSkillIcon("NLP", "#00A896") },
  { name: "AI Inference", icon: makeSkillIcon("AI", "#00A896") },
  { name: "Git", icon: git },
  { name: "Linux", icon: makeSkillIcon("Lin", "#FCC624") },
];

const experiences = [
  {
    title: "Full-Stack & DevOps Engineer",
    company_name: "Ethix",
    icon: backend,
    iconBg: "#383E56",
    date: "Feb 2024 - Present · Remote, Addis Ababa",
    points: [
      "Build healthcare web features with React, Python, FastAPI, Django, PostgreSQL, and REST APIs.",
      "Contribute to a medical imaging AI engine for pathology detection and measurements in DICOM images, and to an imaging review tool that compares human and AI analyses.",
      "Designed a hospital-facing API platform for securely delivering AI inference services to medical networks.",
      "Deploy and automate services on Google Cloud with GKE, Cloud Run, Terraform, and CI/CD improvements.",
      "Build internal tools for billing, real estate, and promotional media workflows.",
    ],
  },
  {
    title: "Freelance Full-Stack AI Software Engineer",
    company_name: "Upwork",
    profileUrl: profileUrls.upwork,
    icon: web,
    iconBg: "#E6DEDD",
    date: "Nov 2023 - Apr 2026 · Remote",
    points: [
      "Built an AI video production pipeline with Python and Remotion.",
      "Fixed a Python workflow for downloading YouTube videos and set up a WhatsApp chatbot with Twilio.",
      "Completed 7 contracts and earned a 100% Job Success Score on Upwork.",
    ],
  },
  {
    title: "Mobile Application Developer · Flutter",
    company_name: "Origin Technologies",
    icon: mobile,
    iconBg: "#383E56",
    date: "Apr 2024 - Jul 2024 · Addis Ababa",
    points: [
      "Developed a cross-platform real estate app for iOS and Android with live property listings, agency portals, and account management.",
      "Built adaptive interfaces and integrated REST services for real-time synchronization.",
      "Improved responsiveness, state management, and app stability across platforms.",
    ],
  },
  {
    title: "Full-Stack Developer Intern",
    company_name: "SantimPay Financial Solutions",
    icon: backend,
    iconBg: "#E6DEDD",
    date: "Feb 2023 - Jul 2024 · Addis Ababa",
    points: [
      "Built fintech features for payment gateway integrations and digital banking with Express.js, PostgreSQL, and Vue.js.",
      "Implemented secure transaction workflows and responsive interfaces for financial operations.",
    ],
  },
];

const videoPipelineDiagram = "/ai-video-production-pipeline.png";

const projects = [
  {
    id: "bidbeam-ai",
    name: "BidBeam AI",
    description:
      "BidBeam AI turns contractors’ jobsite photos, videos, and voice notes into scopes of work, editable estimates, and client proposals. I built backend features, integrated AI-powered estimation, deployed the backend to Google Cloud Run, and published the app on Google Play and the Apple App Store.",
    tags: [
      { name: "Backend", color: "blue-text-gradient" },
      { name: "AI Estimation", color: "green-text-gradient" },
      { name: "Cloud Run", color: "pink-text-gradient" },
    ],
    website: "https://bidbeam.ai/",
    screenshots: [
      { src: "/bidbeam/capture.webp", alt: "Capture a renovation site with the BidBeam phone camera" },
      { src: "/bidbeam/scope.webp", alt: "Use AI to turn jobsite details into a scope of work" },
      { src: "/bidbeam/price.webp", alt: "Estimate labor and materials using local pricing" },
    ],
  },
  {
    id: "ai-video-production-pipeline",
    name: "AI Video Production Pipeline",
    description:
      "For a freelance project, I built a Python pipeline that automates video production and uses Remotion to render finished videos from AI-generated content.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "Remotion", color: "green-text-gradient" },
      { name: "Video Automation", color: "pink-text-gradient" },
    ],
    image: videoPipelineDiagram,
    imageAlt: "Workflow diagram showing AI-generated content fed into a Python workflow and rendered with Remotion",
    imageFit: "contain",
    website: videoPipelineDiagram,
    websiteLabel: "View full-size diagram",
  },
  {
    id: "hospital-ai-integration",
    name: "Hospital AI Integration",
    description:
      "Designed a hospital-facing API platform for securely delivering AI inference services to medical networks.",
    tags: [
      { name: "REST APIs", color: "blue-text-gradient" },
      { name: "Medical Imaging", color: "green-text-gradient" },
      { name: "AI Integration", color: "pink-text-gradient" },
    ],
    image: "/hospital-ai-illustration.jpg",
    imageAlt: "Illustration of translucent violet imaging layers",
  },
  {
    id: "scenestate-ai",
    name: "SceneState AI",
    description:
      "I built SceneState AI with my team at Ethix. It turns property photos, walkthrough footage, and listing details into virtual tours by selecting highlights, sequencing rooms, and rendering the final video.",
    tags: [
      { name: "Gemini API", color: "blue-text-gradient" },
      { name: "Video Automation", color: "green-text-gradient" },
      { name: "Google Cloud", color: "pink-text-gradient" },
    ],
    image: "/scenestate-preview.webp",
    imageAlt: "A presenter in a kitchen from the SceneState virtual tour demo",
    website: "https://scenestate.ai/",
    demoUrl: "https://ethix.io/static/images/work/scenestate-tour.mp4",
  },
  {
    id: "fintech-digital-banking",
    name: "Fintech & Digital Banking",
    description:
      "At SantimPay, I built payment gateway and digital banking features, including secure transaction workflows and responsive interfaces.",
    tags: [
      { name: "Express.js", color: "blue-text-gradient" },
      { name: "PostgreSQL", color: "green-text-gradient" },
      { name: "Vue.js", color: "pink-text-gradient" },
    ],
    image: "/santimpay-website.jpg",
    imageAlt: "SantimPay's official homepage showing a payment terminal, a mobile payment, and an electronic receipt",
    imageFit: "contain",
    website: "https://santimpay.com/",
    websiteLabel: "Visit SantimPay",
  },
  {
    id: "sebat-travel",
    name: "Sebat Travel",
    description:
      "I worked across the frontend and backend of a travel and visa consultation platform. Travelers can browse curated packages, request visa guidance, and manage bookings through their accounts.",
    tags: [
      { name: "Django", color: "blue-text-gradient" },
      { name: "React", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "pink-text-gradient" },
    ],
    image: "/sebat-travel-preview.jpg",
    imageAlt: "Sebat Travel homepage collage of destinations including Greece, Turkey, and Dubai",
    website: "https://sebat-travel-front.vercel.app/",
  },
  {
    id: "university-inventory-management",
    name: "University Inventory Management",
    description:
      "Final project: an inventory tracking platform for university department assets, with administrative workflows and REST APIs for campus-wide updates and record keeping.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "Django", color: "green-text-gradient" },
      { name: "SQL", color: "pink-text-gradient" },
    ],
    image: "/university-inventory-management.jpg",
    imageAlt: "DMU Inventory dashboard with stock totals, search and filters, and a table of sample inventory records",
    imageFit: "contain",
  },
];

export { services, technologies, experiences, projects };
