export const SITE_NAME = "Automation AI";
export const SITE_DESCRIPTION =
  "Enterprise-grade AI automation bots for every industry. Automate workflows, reduce costs, and scale operations with our marketplace of pre-built AI solutions.";
export const SITE_URL = "https://automation-ai.com";
export const SITE_LOGO = "/images/logo.svg";

export const INDUSTRIES = [
  { slug: "ecommerce-automation", name: "E-Commerce", icon: "shopping-cart" },
  { slug: "finance-automation", name: "Finance", icon: "building" },
  { slug: "healthcare-automation", name: "Healthcare", icon: "heart-pulse" },
  { slug: "education-automation", name: "Education", icon: "graduation-cap" },
  { slug: "travel-automation", name: "Travel", icon: "plane" },
  { slug: "real-estate-automation", name: "Real Estate", icon: "building" },
  { slug: "marketing-automation", name: "Marketing", icon: "megaphone" },
  { slug: "social-media-automation", name: "Social Media", icon: "share-2" },
  { slug: "hr-automation", name: "HR", icon: "users" },
  { slug: "legal-automation", name: "Legal", icon: "scale" },
  { slug: "manufacturing-automation", name: "Manufacturing", icon: "factory" },
  { slug: "automotive-automation", name: "Automotive", icon: "car" },
] as const;

export const FEATURED_BOTS = [
  {
    slug: "product-scraping-bot",
    name: "Product Scraping Bot",
    industry: "ecommerce-automation",
    description: "Automated price & data extraction for e-commerce retailers.",
  },
  {
    slug: "fraud-detection-bot",
    name: "Fraud Detection Bot",
    industry: "finance-automation",
    description: "Real-time transaction monitoring and fraud prevention.",
  },
  {
    slug: "inventory-prediction-bot",
    name: "Inventory Prediction Bot",
    industry: "ecommerce-automation",
    description: "AI-driven inventory forecasting and stock optimization.",
  },
  {
    slug: "ai-trading-bot",
    name: "AI Trading Bot",
    industry: "finance-automation",
    description: "Automated algorithmic trading with machine learning.",
  },
  {
    slug: "medical-triage-bot",
    name: "Medical Triage Bot",
    industry: "healthcare-automation",
    description: "AI-powered patient intake and symptom assessment.",
  },
  {
    slug: "virtual-fitting-bot",
    name: "Virtual Fitting Bot",
    industry: "ecommerce-automation",
    description: "AR-powered virtual try-on for fashion retailers.",
  },
] as const;

export const PHONE_NUMBER = "+1 (800) 555-AUTO";
export const EMAIL = "hello@automation-ai.com";
export const CALENDLY_URL = "https://calendly.com/automation-ai/consultation";
