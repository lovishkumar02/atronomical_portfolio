import type { Domain } from "@/lib/types";

export const domains = [
  {
    slug: "devops-cloud",
    label: "Infrastructure",
    title: "DevOps & Cloud",
    pitch:
      "From Python APIs to the digital platform behind Climate Cadets Collective.",
    href: "/domains/devops-cloud",
    pose: "engineer",
    activities: [
      {
        title: "Connect AI models to applications",
        description:
          "At Ruhil Future Technologies, I built Flask and FastAPI routes that let applications use model outputs through production endpoints.",
      },
      {
        title: "Lead platform development",
        description:
          "I coordinate backend development, interface design and content for the C-Cubes platform, built with Next.js, Flask and Supabase.",
      },
      {
        title: "Deploy a shop application",
        description:
          "For Narula Electronics, I took a lending records system from database design to deployment.",
      },
    ],
    skills: [
      "REST APIs",
      "Backend development",
      "Responsive web design",
      "UI/UX design",
      "Graphic design",
      "Deployment",
      "Azure PaaS and SaaS",
    ],
    tools: [
      "Flask",
      "FastAPI",
      "Next.js",
      "Supabase",
      "TypeScript",
      "Figma",
      "HTML",
      "CSS",
      "JavaScript",
      "Microsoft Azure",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
    ],
  },
  {
    slug: "data",
    label: "Analytics",
    title: "Data Science & Data Engineering",
    pitch:
      "I turn paper records and operational data into searchable databases and dashboards.",
    href: "/domains/data",
    pose: "scientist",
    activities: [
      {
        title: "Digitise lending records",
        description:
          "I structured ten years of paper records for Narula Electronics in a SQL database that staff can search and update.",
      },
      {
        title: "Build dashboards",
        description:
          "At HEyeOne, I used Power BI to show business trends and explain key metrics to colleagues outside the data team.",
      },
      {
        title: "Explore data with Python",
        description:
          "I use pandas and NumPy to explore datasets and scikit-learn to build machine learning models.",
      },
    ],
    skills: [
      "Data collection",
      "Exploratory data analysis",
      "Data visualisation",
      "Machine learning",
      "Database design",
      "LLM evaluation",
      "Retrieval-augmented generation (basics)",
      "Model Context Protocol (MCP)",
    ],
    tools: [
      "Python",
      "SQL",
      "Power BI",
      "pandas",
      "NumPy",
      "scikit-learn",
      "Claude",
      "OpenAI",
      "LangChain",
      "Hugging Face",
      "Chroma DB",
    ],
  },
  {
    slug: "speaking",
    label: "Communication",
    title: "Public Speaking",
    pitch:
      "Climate education, technical talks and youth programmes across cultures.",
    href: "/domains/speaking",
    pose: "speaker",
    activities: [
      {
        title: "Speak about AI and climate",
        description:
          "As a panelist at IIT Roorkee, I discussed how AI and data can help address climate challenges.",
      },
      {
        title: "Design workshops",
        description:
          "I designed and facilitated workshops, learning modules and school programmes that reached over 600 students through C-Cube.",
      },
      {
        title: "Coordinate speakers",
        description:
          "I led speaker coordination and on-stage operations at the 2nd Russian-Indian Youth Fest in 2026.",
      },
    ],
    skills: [
      "Public speaking",
      "Workshop facilitation",
      "Training and capacity building",
      "Learning content development",
      "Programme coordination",
      "Stakeholder engagement",
      "Cross-cultural collaboration",
    ],
    tools: ["Learning modules", "School programmes", "Workshops"],
  },
] satisfies readonly Domain[];

export function getDomain(slug: string) {
  return domains.find((domain) => domain.slug === slug);
}

export function nextDomain(domain: Domain) {
  const index = domains.findIndex(({ slug }) => slug === domain.slug);
  return domains[(index + 1) % domains.length];
}
