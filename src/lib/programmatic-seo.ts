export interface ProgrammaticPage {
  path: string;
  title: string;
  description: string;
  h1: string;
  content: string;
  industry: string;
}

const industries = [
  { slug: "ecommerce", label: "E-Commerce" },
  { slug: "banking", label: "Banking" },
  { slug: "healthcare", label: "Healthcare" },
  { slug: "real-estate", label: "Real Estate" },
  { slug: "education", label: "Education" },
  { slug: "travel", label: "Travel" },
  { slug: "manufacturing", label: "Manufacturing" },
  { slug: "legal", label: "Legal" },
  { slug: "hr", label: "HR" },
  { slug: "marketing", label: "Marketing" },
];

const audiences = [
  { slug: "startups", label: "Startups" },
  { slug: "enterprises", label: "Enterprises" },
  { slug: "agencies", label: "Agencies" },
  { slug: "sme", label: "SMEs" },
];

function generateBotsForPages(): ProgrammaticPage[] {
  return industries.map((ind) => ({
    path: `bots-for-${ind.slug}`,
    title: `${ind.label} Automation Bots | AI Bots for ${ind.label}`,
    description: `Discover AI automation bots for ${ind.label.toLowerCase()}. Deploy pre-built bots for ${ind.label.toLowerCase()} workflows, data processing, and customer automation.`,
    h1: `AI Bots for ${ind.label}`,
    content: `Explore our marketplace of AI automation bots built specifically for the ${ind.label.toLowerCase()} industry. From workflow automation to intelligent data processing, our pre-built bots help ${ind.label.toLowerCase()} businesses reduce costs, improve accuracy, and scale operations.`,
    industry: ind.slug,
  }));
}

function generateAiBotsForPages(): ProgrammaticPage[] {
  return industries.map((ind) => ({
    path: `ai-bots-for-${ind.slug}`,
    title: `AI Bots for ${ind.label} | Intelligent Automation Solutions`,
    description: `AI-powered bots for ${ind.label.toLowerCase()}. Automate complex workflows with machine learning, natural language processing, and computer vision.`,
    h1: `AI Bots for ${ind.label}`,
    content: `Leverage cutting-edge AI technology for your ${ind.label.toLowerCase()} business. Our AI bots use machine learning, natural language processing, and computer vision to automate the most complex ${ind.label.toLowerCase()} workflows.`,
    industry: ind.slug,
  }));
}

function generateAutomationForPages(): ProgrammaticPage[] {
  return industries.map((ind) => ({
    path: `automation-for-${ind.slug}`,
    title: `${ind.label} Automation | AI-Powered Workflow Automation`,
    description: `Automate your ${ind.label.toLowerCase()} business with AI. End-to-end workflow automation for ${ind.label.toLowerCase()} companies of all sizes.`,
    h1: `${ind.label} Automation`,
    content: `Transform your ${ind.label.toLowerCase()} operations with comprehensive AI automation. Our platform connects you with pre-built and custom automation solutions designed specifically for the ${ind.label.toLowerCase()} industry.`,
    industry: ind.slug,
  }));
}

function generateCustomBotsForPages(): ProgrammaticPage[] {
  return audiences.map((aud) => ({
    path: `custom-ai-bots-for-${aud.slug}`,
    title: `Custom AI Bots for ${aud.label} | Tailored Automation Solutions`,
    description: `Get custom AI bots built for ${aud.label.toLowerCase()}. Our team designs, builds, and deploys tailored automation solutions for ${aud.label.toLowerCase()} needs.`,
    h1: `Custom AI Bots for ${aud.label}`,
    content: `Need a custom automation solution for your ${aud.label.toLowerCase()}? Our team of AI engineers builds tailored bots that integrate seamlessly with your existing stack and address your unique business challenges.`,
    industry: "custom",
  }));
}

export function getAllProgrammaticPages(): ProgrammaticPage[] {
  return [
    ...generateBotsForPages(),
    ...generateAiBotsForPages(),
    ...generateAutomationForPages(),
    ...generateCustomBotsForPages(),
  ];
}
