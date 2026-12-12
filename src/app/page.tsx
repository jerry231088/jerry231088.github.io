"use client";

import { motion, MotionConfig } from "framer-motion";
import React from "react";
import {
  Mail, Phone, Youtube, MapPin, Award, Briefcase, Clock, Cloud, Compass, Cpu, Database, Code2, Layers,
  GitBranch, Activity, BarChart3, FileText, ShieldCheck, GraduationCap, ArrowRight, ArrowUpRight, Copy, Check,
  Menu, X, type LucideIcon,
} from 'lucide-react';
import dynamic from 'next/dynamic';

import type { ResumeDownloadButtonProps } from '@/components/ResumeDownloadButton';
import { boldSegments } from '@/lib/boldSegments';

const renderBold = (text: string) =>
  boldSegments(text).map((seg, i) =>
    seg.bold ? <strong key={i} className="font-semibold text-zinc-100">{seg.text}</strong> : <React.Fragment key={i}>{seg.text}</React.Fragment>
  );

const ResumeDownloadButton = dynamic<ResumeDownloadButtonProps>(
  () => import('@/components/ResumeDownloadButton'),
  { ssr: false }
);

const CoverLetterDownloadLink = dynamic(
  () => import('@/components/CoverLetter').then((mod) => mod.CoverLetterDownloadLink),
  { ssr: false }
);

type ExperienceJob = {
  designation: string;
  company: string;
  location: string;
  period: string;
  // In the PDF resume, list each project under its own heading (otherwise bullets sit directly under the job).
  showProjectsInResume?: boolean;
  projects: {
    role: string;
    name: string;
    details: string[];
    tools?: string[];
    youtubeUrl?: string;
  }[];
};

const EMAIL = 'jerry231088@gmail.com';
const PHONE = '+91 96117 24567';
const LINKEDIN = 'https://www.linkedin.com/in/neerajksingh231088/';

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "impact", label: "Impact" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const SKILL_META: Record<string, { icon: LucideIcon; tagline: string }> = {
  "Data Engineering": { icon: Database, tagline: "Lakes, pipelines, warehousing & streaming" },
  "Solutions Architecture": { icon: Layers, tagline: "Cloud-native, cost-aware system design" },
  "Security & Governance": { icon: ShieldCheck, tagline: "Zero-trust access & privacy by design" },
  "AWS Services": { icon: Cloud, tagline: "Hands-on across the AWS platform" },
  "Programming & Scripting": { icon: Code2, tagline: "Languages & automation tooling" },
  "Infrastructure as Code & DevOps": { icon: GitBranch, tagline: "Reproducible infra & CI/CD" },
  "Analytics & BI": { icon: BarChart3, tagline: "Querying, reporting & self-serve BI" },
  "Monitoring & Observability": { icon: Activity, tagline: "Operational insight & auditing" },
  "Gen-AI for Data Platforms": { icon: Cpu, tagline: "LLMs applied to data workflows" },
  "Project Management & Documentation": { icon: FileText, tagline: "Planning & knowledge management" },
};

// The tools that recur across the projects in `experiences`, most-used first.
const PRIMARY_STACK = [
  "Python",
  "AWS",
  "Terraform",
  "Serverless (Lambda, EventBridge)",
  "Kinesis & MSK (Kafka)",
  "Glue, Athena & Lake Formation",
  "DynamoDB",
  "FastAPI",
  "Amazon Bedrock & RAG",
];

const DOMAINS = ["Defense", "Healthcare", "FinTech", "Sports Tech", "Enterprise AI"];

// Headline results lifted from the experience bullets below; keep them in sync.
const IMPACT = [
  { metric: "~60%", label: "faster time-to-production", context: "Hybrid AWS + on-prem defense demonstrator, delivered in two 3-week sprints" },
  { metric: "~70%", label: "less manual modeling effort", context: "Bedrock workflow that auto-generates BPMN 2.0 defense process models" },
  { metric: "10,000+", label: "documents processed / month", context: "GDPR-compliant GenAI extraction pipeline for German health insurance" },
  { metric: "Zero", label: "pen-test findings", context: "Terraform-defined, zero-trust IAM infrastructure audited by the client" },
  { metric: "Days → hours", label: "model deployment time", context: "vLLM GPU platform with KMS-encrypted, third-party CI/CD delivery" },
  { metric: "< $10", label: "per month for governed BI", context: "Self-serve reporting on Glue, Athena & Lake Formation, praised by the Head of Product" },
  { metric: "Solo", label: "end-to-end ownership of key clients", context: "At Tradelab, single-handedly owned major, high-value client accounts - Zerodha and Religare Broking - gathering requirements, then building and shipping their trading platforms for 10,000+ active users", wide: true },
];

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// Parses "Aug 2023" (or "Present") without relying on Date string parsing, which Safari rejects for this format.
function parseMonthYear(value: string): Date {
  const trimmed = value.trim();
  if (trimmed === 'Present') return new Date();
  const [month, year] = trimmed.split(/\s+/);
  return new Date(Number(year), MONTHS.indexOf(month.slice(0, 3).toLowerCase()), 1);
}

function periodBounds(period: string) {
  const [start, end] = period.split(' - ');
  return { start: parseMonthYear(start), end: parseMonthYear(end) };
}

function formatDuration(period: string) {
  const { start, end } = periodBounds(period);
  const months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yr${years > 1 ? 's' : ''}`, rest && `${rest} mo${rest > 1 ? 's' : ''}`].filter(Boolean).join(' ');
}

function certLevel(title: string) {
  if (title.includes('Professional')) return 'Professional';
  if (title.includes('Specialty')) return 'Specialty';
  if (title.includes('Associate')) return 'Associate';
  if (title.includes('Practitioner')) return 'Foundational';
  return 'Certified';
}

// Highlights the nav link for whichever section sits in the middle of the viewport.
function useActiveSection(ids: string[]) {
  const [active, setActive] = React.useState<string | null>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

const FadeIn: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className, delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
  >
    {children}
  </motion.div>
);

const Section: React.FC<{
  id: string;
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
}> = ({ id, eyebrow, title, description, children }) => (
  <section id={id} className="border-t border-white/[0.06] py-20 sm:py-24">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <FadeIn className="mb-10 sm:mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400 mb-3">{eyebrow}</p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">{title}</h2>
        {description && <p className="mt-3 text-zinc-400 max-w-2xl leading-relaxed">{description}</p>}
      </FadeIn>
      {children}
    </div>
  </section>
);

const Chip: React.FC<{ children: React.ReactNode; tone?: "default" | "accent" }> = ({ children, tone = "default" }) => (
  <span
    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs ${
      tone === "accent"
        ? "border-sky-400/25 bg-sky-400/10 text-sky-300"
        : "border-white/[0.08] bg-white/[0.03] text-zinc-300"
    }`}
  >
    {children}
  </span>
);

const ExperienceItem: React.FC<{ job: ExperienceJob; isCurrent: boolean }> = ({ job, isCurrent }) => (
    <li className="relative pl-8 sm:pl-10">
      <span
        aria-hidden
        className={`absolute left-[-5px] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-zinc-950 ${isCurrent ? "bg-sky-400" : "bg-zinc-600"}`}
      />
      <FadeIn>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-6 mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{job.company}</h3>
            <p className="text-zinc-300">{job.designation}</p>
          </div>
          <div className="text-sm text-zinc-400 sm:text-right flex-none">
            <p className="flex sm:justify-end items-center gap-2">
              {job.period}
              {isCurrent && <span className="rounded-full bg-sky-400/10 px-2 py-0.5 text-[11px] font-medium text-sky-300">Current</span>}
            </p>
            <p className="text-zinc-500">
              <span suppressHydrationWarning>{formatDuration(job.period)}</span> · {job.location}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] divide-y divide-white/[0.06]">
          {job.projects.map((project) => (
            <div key={project.name} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 mb-2">
                <h4 className="font-medium text-zinc-100">{project.name}</h4>
                {project.youtubeUrl && (
                  <a
                    href={project.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
                  >
                    <Youtube className="h-4 w-4 text-red-500" /> Watch demo
                  </a>
                )}
              </div>
              <p className="text-xs text-zinc-500 mb-3">{project.role.split('|').map((r) => r.trim()).join(' · ')}</p>
              <ul className="space-y-2 text-sm text-zinc-400 leading-relaxed">
                {project.details.map((d, i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1 w-1 flex-none rounded-full bg-zinc-500" />
                    <span>{renderBold(d)}</span>
                  </li>
                ))}
              </ul>
              {!!project.tools?.length && (
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.tools.map((tool) => <Chip key={tool}>{tool}</Chip>)}
                </div>
              )}
            </div>
          ))}
        </div>
      </FadeIn>
    </li>
);

// Official LinkedIn mark: brand-blue rounded square with a white "in".
const LinkedInLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className}>
    <rect width="24" height="24" rx="3" fill="#0A66C2" />
    <path
      fill="#fff"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z"
    />
  </svg>
);

const CopyEmailButton: React.FC = () => {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy email address"
      className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-medium text-zinc-200 hover:bg-white/[0.06] hover:text-white transition-colors"
    >
      {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-violet-400" />}
      {copied ? "Copied" : "Copy email"}
    </button>
  );
};

const Portfolio: React.FC = () => {
  // `**text**` marks key results; it renders bold on the site and in the PDF resume.
  const experiences: ExperienceJob[] = [
    {
      designation: "Senior Consultant - Solutions Architect & Senior Data Engineer",
      company: "msg Global Solutions India Pvt Ltd",
      location: "Bengaluru",
      period: "Aug 2023 - Present",
      showProjectsInResume: true,
      projects: [
        {
          name: "AI-Assisted Project-to-Model Conversion (German Military)",
          role: "Backend Engineer",
          details: [
            "Building the first phase of a RAG solution on Amazon Bedrock and OpenSearch to find the information needed for each part of a NATO/Bundeswehr-compliant project model. Later phases will generate the models automatically."
          ],
          tools: ["Amazon Bedrock", "OpenSearch", "RAG", "Python"]
        },
        {
          name: "Fraud Detector",
          role: "Solutions Architect | Backend Engineer",
          details: [
            "Designed **Fake-Certificate Detection for Goethe-Institut:** a scoring service that takes candidate links from another application, pulls page signals with a configurable Playwright + Scrapling crawler, and estimates how likely each site is to sell fake German-language certificates. Built on the Semantic Bridge platform. The crawler works on JS-heavy and bot-protected sites **without paid data-vendor APIs**."
          ],
          tools: ["Playwright", "Scrapling", "Python"]
        },
        {
          name: "ThreatIntel",
          role: "Solutions Architect | Backend Engineer",
          details: [
            "Designed **OSINT Monitoring for ISAR Aerospace:** source-discovery logic that detects links in crawled posts, checks whether they are known or new based on the site type (personal sites and news vs. social accounts) and sends new ones to a source-management workflow. New sources join the crawl pool automatically, while domain-specific sites are configured manually. Every post or article is stored as its own record, replacing manual research with **repeatable, structured OSINT**."
          ],
          tools: ["Playwright", "Scrapling", "Python"]
        },
        {
          name: "Smash Strike - German-Israel Defense Platform (Pre-sales)",
          role: "Solutions Architect | Backend Engineer",
          details: [
            "Designed and delivered a new hybrid AWS and on-premises demonstrator in two 3-week sprints, **reducing time-to-production by ~60%**. The human-in-the-loop service turns standardized target, context and mission data into prioritized courses of action within seconds and connects to mission-planning and C2 systems through open interfaces.",
            "Built Python/FastAPI geospatial microservices for real-time target resolution, MGRS coordinate conversion and proximity analysis.",
            "Defined the full infrastructure in Terraform (VPCs, private subnets, ECS/Fargate, API Gateway, SQS, Secrets Manager) with zero-trust IAM boundary policies. The client penetration test found **zero security findings**."
          ],
          tools: ["Terraform", "ECS/Fargate", "API Gateway", "FastAPI", "Python"]
        },
        {
          name: "Compin - Intelligent Document Processing for German Health Insurance",
          role: "Backend Engineer",
          details: [
            "Built a GDPR-compliant GenAI pipeline (Amazon Bedrock / Claude) on the Semantic Bridge platform that extracts structured JSON from insurance application documents (GOÄ/GOZ). It automates the manual first processing step at **10,000+ documents per month**."
          ],
          tools: ["Amazon Bedrock", "Claude", "Python"]
        },
        {
          name: "Semantic Bridge",
          role: "Solutions Architect | Data Engineer | Backend Engineer",
          details: [
            "Designed a cloud-native, event-driven, serverless, multi-tenant platform of Python microservices on AWS. It has REST APIs and hybrid (keyword + context-aware) search for AI-driven terminology mapping across enterprise systems, and is built to handle millions of transactions per day.",
            "Designed a Bedrock-based workflow that auto-generates BPMN 2.0 models for defense processes, **reducing manual modeling effort by ~70%** per workflow.",
            "Set up the AI infrastructure: a high-performance vLLM GPU platform and a secure CI/CD pipeline that ships KMS-encrypted ECR images to third parties, **cutting model deployment time from days to hours**."
          ],
          tools: ["Python", "Microservices", "Amazon Bedrock", "vLLM", "CI/CD"]
        },
        {
          name: "ProfileMap - CV Management & AI-Powered Search",
          role: "Backend & Data Engineer",
          details: [
            "Managed the AWS backend data for users and profiles (DynamoDB, Cognito) and an ontology in Amazon Neptune, and used Gremlin-Python to **cut relationship query time by ~40%** versus relational alternatives.",
            "Built the monthly and Power BI reporting pipelines from scratch in production (EventBridge, Batch, Glue, S3, Athena, Lake Formation) with enforced data governance. Business units now get self-service reporting at **under $10/month**. The Head of Product recognized the design."
          ],
          tools: ["EventBridge", "Glue", "Neptune", "Lake Formation", "Power BI"]
        }
      ]
    },
    {
      designation: "Senior Consultant - Data Engineer",
      company: "EXL Services (Inductis India Pvt Ltd)",
      location: "Gurugram, India",
      period: "May 2023 - Aug 2023",
      projects: [
        {
          name: "Mettis",
          role: "AWS Data Engineer",
          details: [
            "Built batch ETL pipelines that ingest CSV/JSON, convert it to Parquet and partition it in S3 for cheaper querying with Athena.",
            "Automated daily analytics processing with EventBridge scheduling, so stakeholders got reliable reporting dashboards."
          ]
        }
      ]
    },
    {
      designation: "Software Engineer III - Data Engineer",
      company: "Stats Perform",
      location: "Bengaluru, India",
      period: "Mar 2020 - May 2023",
      projects: [
        {
          name: "Gold Standard Data Platform",
          role: "AWS Data Engineer",
          details: [
            "Led a team of 4 to deliver the Gold Standard Data Platform, **processing millions of real-time sports events** through Kinesis and MSK (Kafka).",
            "Built ETL pipelines into S3, DynamoDB and Redshift for analytics and BI reporting.",
            "Promoted to SE III in the 2021-22 cycle and received the **Global Recognition Award (Q1 2022)** for data engineering impact."
          ]
        }
      ]
    },
    {
      designation: "Senior Software Engineer - Data Engineer",
      company: "Saggezza India Pvt Ltd (an Apexon Company)",
      location: "Bengaluru, India",
      period: "Apr 2019 - Mar 2020",
      projects: [
        {
          name: "CW w/ Goldman Sachs",
          role: "AWS Data Engineer",
          details: [
            "Built serverless, event-driven data pipelines (Lambda, S3, DynamoDB) for a Goldman Sachs engagement, with transformation logic in C#, SQL and Python."
          ]
        }
      ]
    },
    {
      designation: "Software Developer",
      company: "Tradelab Technologies",
      location: "Bengaluru, India",
      period: "Dec 2014 - Mar 2019",
      projects: [
        {
          name: "Stock Trading Dealer Application for OMS",
          role: "Software Developer",
          details: [
            "Handled the full lifecycle of a financial trading platform, from requirements to delivery. Covered real-time WebSocket market-data streams and REST-based order management for **10,000+ active users**."
          ]
        },
        {
          name: "Zerodha Pi - Desktop Trading Application",
          role: "Software Developer",
          youtubeUrl: "https://www.youtube.com/watch?v=BJZz0cwopTw",
          details: [
            "Contributed to **Zerodha Pi**, India's leading desktop trading app. Built candlestick/OHLC charting, indicator overlays and rendering optimizations for high-frequency data in C#/.NET."
          ]
        }
      ]
    }
  ];

  // Newest first, by end date ("Present" counts as today).
  const sortedExperiences = [...experiences].sort(
    (a, b) => periodBounds(b.period).end.getTime() - periodBounds(a.period).end.getTime()
  );

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const skillCategories = [
    {
      category: "Data Engineering",
      skills: ["Data Lakes", "ETL / ELT", "Batch Processing", "Real-time Streaming", "Event-driven Pipelines", "Orchestration", "Step Functions", "Apache Spark / PySpark", "Kafka (Amazon MSK)", "Kinesis Data Streams", "Amazon Data Firehose", "AWS Glue", "Data Warehousing", "SQL", "NoSQL", "Graph Data (Neptune)", "OpenSearch", "ElastiCache-Redis"]
    },
    {
      category: "Solutions Architecture",
      skills: ["Amazon Web Services (AWS)", "AWS Certification", "Cloud Certification", "Cloud Architecture", "Greenfield-to-Production Delivery", "Serverless", "Microservices", "Event-driven Architecture", "Hybrid Cloud (AWS + On-premises)", "VPC Design", "Containers (ECS / Fargate / EKS)", "Cost Optimization", "AWS Pricing Calculator", "Cost Explorer", "Budgets", "Service Quotas", "Architecture Diagrams (draw.io)"]
    },
    {
      category: "Security & Governance",
      skills: ["Cloud Security", "Data Security", "Security Architecture", "Security Controls", "Security Management", "IAM", "Zero-Trust IAM & Permission Boundaries", "Private Networking", "KMS Encryption", "Secrets Manager", "SSM Parameter Store", "Lake Formation Governance", "Cognito", "WAF", "CloudTrail Auditing", "GDPR-Compliant Data Processing"]
    },
    {
      category: "AWS Services",
      skills: ["S3", "Glue", "Athena", "Redshift", "Lake Formation", "Kinesis Data Streams", "Amazon Data Firehose", "MSK", "DynamoDB", "Neptune", "RDS", "Lambda", "Step Functions", "Batch", "ECS", "EKS", "Fargate", "API Gateway", "EventBridge", "SQS", "SNS", "SES", "IAM", "KMS", "Secrets Manager", "Cognito", "ECR", "Route53", "CloudFront", "ALB", "CodePipeline", "Bedrock"]
    },
    {
      category: "Programming & Scripting",
      skills: ["Python", "SQL", "PySpark", "Pandas", "FastAPI", "REST APIs", "WebSockets", "Gremlin-Python", "C#/.NET", "Playwright"]
    },
    {
      category: "Infrastructure as Code & DevOps",
      skills: ["Terraform", "CloudFormation", "Atlantis", "CI/CD", "GitHub Actions", "Jenkins", "CodePipeline", "GitHub", "Bitbucket", "Gitea"]
    },
    {
      category: "Analytics & BI",
      skills: ["Athena", "Redshift", "Power BI", "QuickSight", "Self-serve Reporting"]
    },
    {
      category: "Monitoring & Observability",
      skills: ["CloudWatch", "CloudWatch Insights", "CloudTrail"]
    },
    {
      category: "Gen-AI for Data Platforms",
      skills: ["Amazon Bedrock", "Anthropic Claude", "Intelligent Document Processing", "RAG", "Prompt Engineering", "vLLM GPU Platforms"]
    },
    {
      category: "Project Management & Documentation",
      skills: ["JIRA", "Confluence"]
    }
  ];

  const certifications = [
    {
      title: 'AWS Certified Solutions Architect - Professional',
      publicUrl: 'https://www.credly.com/badges/f8d87ba7-3bd8-428d-ad6b-adfba07567fe/public_url',
      imageUrl: '/badges/aws-sa-pro.png'
    },
    {
      title: 'AWS Certified Generative AI Developer - Professional Early Adopter',
      publicUrl: 'https://www.credly.com/badges/8be08799-db29-4070-a561-e0c3350201f7/public_url',
      imageUrl: '/badges/aws-certified-generative-ai-developer-professional-early-adopter.png'
    },
    {
      title: 'AWS Certified Generative AI Developer - Professional',
      publicUrl: 'https://www.credly.com/badges/11b9bedf-3932-4d5e-96ef-2d412a4f37e8/public_url',
      imageUrl: '/badges/aws-certified-generative-ai-developer-professional.png'
    },
    {
      title: 'AWS Certified Data Engineer - Associate',
      publicUrl: 'https://www.credly.com/badges/3f7dca14-df8b-4595-a754-76d05d16e7c2/public_url',
      imageUrl: '/badges/aws-data-engineer.png'
    },
    {
      title: 'AWS Certified Machine Learning Engineer - Associate',
      publicUrl: 'https://www.credly.com/badges/3e01811e-137d-4143-99ad-ef4cc715a7c2/public_url',
      imageUrl: '/badges/aws-certified-machine-learning-engineer-associate.png'
    },
    {
      title: 'AWS Certified CloudOps Engineer - Associate',
      publicUrl: 'https://www.credly.com/badges/f9f45761-3640-406b-bbed-979cb867c332/public_url',
      imageUrl: '/badges/aws-certified-cloudops-engineer-associate.png'
    },
    {
      title: 'AWS Certified Solutions Architect - Associate',
      publicUrl: 'https://www.credly.com/badges/242d7b54-73d8-4f2f-a6ad-30ca997576ca/public_url',
      imageUrl: '/badges/aws-sa-assoc.png'
    },
    {
      title: 'AWS Certified Developer - Associate',
      publicUrl: 'https://www.credly.com/badges/42d63252-a37b-40e7-8445-9ef7c23b5e5c/public_url',
      imageUrl: '/badges/aws-dev-assoc.png'
    },
    {
      title: 'AWS Certified Security - Specialty',
      publicUrl: 'https://www.credly.com/badges/1157d93a-d5dd-443b-a57f-bf8c19f3bf1a/public_url',
      imageUrl: '/badges/aws-certified-security-specialty.png'
    },
    {
      title: 'AWS Certified Database - Specialty',
      publicUrl: 'https://www.credly.com/badges/84bf4cdc-addf-4a68-ba4c-29e36837ff0f/public_url',
      imageUrl: '/badges/aws-db-specialty.png'
    },
    {
      title: 'AWS Certified AI Practitioner Early Adopter',
      publicUrl: 'https://www.credly.com/badges/11d055b9-485b-4300-90b4-4cd0f64fa713/public_url',
      imageUrl: '/badges/aws-ai-practitioner-early-adopter.png'
    },
    {
      title: 'AWS Certified AI Practitioner',
      publicUrl: 'https://www.credly.com/badges/37e82c5e-3014-4cb1-a481-522c1cad8b18/public_url',
      imageUrl: '/badges/aws-ai-practitioner.png'
    },
    {
      title: 'AWS Certified AI Business Strategist Early Adopter',
      publicUrl: 'https://www.credly.com/badges/14ff3b71-a94d-48a6-a76c-4a6460f56e18/public_url',
      imageUrl: '/badges/aws-certified-ai-business-strategist-early-adopter.png'
    },
    {
      title: 'AWS Certified AI Business Strategist',
      publicUrl: 'https://www.credly.com/badges/a2011547-7c5b-4d66-b49e-375ff4ffebc3/public_url',
      imageUrl: '/badges/aws-certified-ai-business-strategist.png'
    },
    {
      title: 'AWS Certified Cloud Practitioner',
      publicUrl: 'https://www.credly.com/badges/32aacb39-113c-4bd1-b69f-3120776bafcf/public_url',
      imageUrl: '/badges/aws-cloud-practitioner.png'
    },
    {
      title: 'HashiCorp Certified: Terraform Associate (003)',
      publicUrl: 'https://www.credly.com/badges/9b7afd54-eb04-4272-8496-3bd77928b42f/public_url',
      imageUrl: '/badges/hashicorp-tf-assoc.png'
    }
  ];

  // Count distinct exams: an Early Adopter badge only counts when its standard badge isn't also listed.
  const certificationCount = new Set(certifications.map((c) => c.title.replace(' Early Adopter', ''))).size;

  const education = [
      {
        degree: "Bachelor of Technology in Electronics and Communication Engineering (First Class)",
        institution: "Shri Mata Vaishno Devi University",
        period: "2007 - 2011",
        location: "J&K, India",
      }
    ];

  // Condensed skills breakdown for the PDF resume (the Skills section uses the fuller `skillCategories`).
  const resumeSkillCategories = [
    {
      category: "Data Engineering",
      skills: ["Data Lakes (S3, Glue, Athena, Lake Formation)", "Lambda", "Step Functions", "Redshift", "PySpark", "Pandas", "ETL/ELT", "Batch & Real-time Streaming (Kinesis, MSK/Kafka)", "EventBridge", "SQS/SNS", "DynamoDB", "RDS", "Neptune", "OpenSearch", "ElastiCache (Redis)", "SES"]
    },
    {
      category: "Cloud & Architecture",
      skills: ["AWS (Solutions Architect - Professional)", "Terraform / IaC", "Microservices", "Serverless", "ECS/Fargate", "EKS", "ECR", "Docker", "VPC Design", "CloudFront", "Route 53", "ALB", "SSM", "Cost Optimization"]
    },
    {
      category: "Security & Governance",
      skills: ["AWS Security - Specialty", "Cloud Security", "Data Security", "Security Architecture", "Security Controls", "Security Management", "Zero-Trust IAM", "KMS", "Secrets Manager", "WAF", "Lake Formation", "Cognito", "CloudTrail", "GDPR"]
    },
    {
      category: "Backend Engineering",
      skills: ["Python (primary)", "FastAPI", "REST APIs", "API Gateway", "SQL", "C#/.NET", "WebSockets", "Gremlin-Python"]
    },
    {
      category: "DevOps, Observability & BI",
      skills: ["GitHub", "Jenkins", "Bitbucket", "Atlantis", "CI/CD", "CloudWatch", "CloudTrail", "Power BI", "QuickSuite", "JIRA", "Confluence"]
    },
    {
      category: "GenAI / AI Platforms",
      skills: ["Amazon Bedrock (Claude)", "RAG", "Prompt Engineering", "Intelligent Document Processing", "vLLM GPU Platforms"]
    },
  ];

  const portfolioData = {
    fullName: 'Neeraj Kumar Singh',
    titleLine: 'Senior Data Engineer  ·  AWS Solutions Architect',
    phone: '+91 96117 24567',
    email: 'jerry231088@gmail.com',
    linkedin: 'https://www.linkedin.com/in/neerajksingh231088',
    location: 'Bengaluru, India · Open to relocate',
    summary: [
      'Senior Data Engineer and AWS Solutions Architect with ~12 years of software engineering experience, including ~8 years designing and delivering production data platforms on AWS. Builds data lakes, real-time streaming pipelines, and governed analytics platforms - from millions of live sports events streamed through Kinesis and Kafka (MSK) to secure, self-serve BI on Lake Formation and Athena.',
      `Owns architecture end to end, from greenfield design to production: Terraform infrastructure as code, zero-trust security with privacy built in (GDPR-compliant pipelines; zero findings in a client penetration test), and cost-efficient serverless design. Applies Generative AI where it strengthens the data platform - for example, an Amazon Bedrock pipeline that turns 10,000+ documents a month into structured data. Holds ${certificationCount} professional certifications across AWS and HashiCorp Terraform, including Solutions Architect - Professional, Data Engineer - Associate, and Security - Specialty.`,
    ],
    sortedExperiences,
    recognition: [
      "**Global Recognition Award**, Stats Perform (Q1 2022)",
      "Recognized by the Head of Product, ProfileMap, for cost-efficient serverless architecture",
    ],
    skillCategories: resumeSkillCategories,
    education,
    certifications,
  };

  const activeSection = useActiveSection(SECTION_IDS);
  const featuredCerts = certifications.filter((c) =>
    ['/badges/aws-sa-pro.png', '/badges/aws-certified-generative-ai-developer-professional.png', '/badges/aws-certified-security-specialty.png'].includes(c.imageUrl)
  );

  const heroStats = [
    { icon: Clock, value: "~12 yrs", label: "Software engineering" },
    { icon: Cloud, value: "~8 yrs", label: "Data platforms on AWS" },
    { icon: Award, value: `${certificationCount}`, label: "Professional certifications" },
    { icon: Briefcase, value: `${sortedExperiences.length}`, label: "Companies" },
  ];

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-zinc-900"
      >
        Skip to content
      </a>

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5 flex-none">
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-sky-400 via-blue-500 to-violet-500 text-white font-semibold text-sm flex items-center justify-center shadow-sm shadow-sky-500/20">NS</span>
            <span className="hidden sm:block text-sm font-medium text-zinc-200">Neeraj Kumar Singh</span>
          </a>
          <nav aria-label="Sections" className="hidden lg:flex items-center gap-1 text-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={activeSection === link.id ? "true" : undefined}
                className={`rounded-md px-3 py-1.5 transition-colors ${activeSection === link.id ? "bg-white/[0.06] text-white" : "text-zinc-400 hover:text-white"}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <CoverLetterDownloadLink />
            <ResumeDownloadButton data={portfolioData} />
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden flex-none h-9 w-9 flex items-center justify-center rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav aria-label="Sections" className="lg:hidden border-t border-white/[0.06] px-4 sm:px-6 py-3 grid grid-cols-2 gap-1 text-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-md px-3 py-2 transition-colors ${activeSection === link.id ? "bg-white/[0.06] text-white" : "text-zinc-400 hover:text-white"}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main">
      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(56,189,248,0.10),transparent)]"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
          <FadeIn>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-xs sm:text-sm text-emerald-300 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Open to Senior Data Engineer &amp; Solutions Architect roles · Open to relocate
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Neeraj Kumar Singh
            </h1>
            <p className="mt-3 text-xl sm:text-2xl text-zinc-300">
              Senior Data Engineer &amp; AWS Solutions Architect
            </p>
            <p className="mt-5 max-w-2xl text-zinc-400 leading-relaxed">
              I design and ship secure, cost-efficient data platforms on AWS - real-time streaming, governed data
              lakes, and GenAI pipelines that turn documents into structured data. Architecture to production, end to end.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-400">
              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-rose-400" /> Bengaluru, India</span>
              <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-amber-400" /> Currently at {sortedExperiences[0].company.split(' ').slice(0, 2).join(' ')}</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-medium text-zinc-200 hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" /> Get in touch
              </a>
              <a
                href="#experience"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-medium text-zinc-200 hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                View experience <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 rounded-lg hover:opacity-85 transition-opacity"
              >
                <LinkedInLogo className="h-10 w-10" />
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.06]">
            {heroStats.map((stat) => (
              <div key={stat.label} className="bg-zinc-950 p-5">
                <stat.icon className="h-4 w-4 text-sky-400 mb-3" />
                <p className="text-2xl sm:text-3xl font-semibold text-white">{stat.value}</p>
                <p className="mt-1 text-xs sm:text-sm text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </FadeIn>

          <FadeIn delay={0.15} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">Key credentials</span>
            {featuredCerts.map((cert) => (
              <a
                key={cert.title}
                href={cert.publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
              >
                <img src={cert.imageUrl} alt="" className="h-7 w-7 object-contain" />
                {cert.title.replace('AWS Certified ', '')}
              </a>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow="About" title="Cloud architecture meets data engineering">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <FadeIn className="lg:col-span-3 space-y-4 text-zinc-400 leading-relaxed">
            {portfolioData.summary.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-sm font-medium text-zinc-200 mb-3">Domains</h3>
              <div className="flex flex-wrap gap-2">
                {DOMAINS.map((domain) => <Chip key={domain}>{domain}</Chip>)}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-zinc-200 mb-3">Recognition</h3>
              <ul className="space-y-3 text-sm text-zinc-400">
                {portfolioData.recognition.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Award className="h-4 w-4 flex-none mt-0.5 text-amber-400/80" />
                    <span>{renderBold(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium text-zinc-200 mb-3">Experience at</h3>
              <ul className="space-y-1.5 text-sm text-zinc-400">
                {sortedExperiences.map((job) => (
                  <li key={job.company}>{job.company}</li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Impact */}
      <Section
        id="impact"
        eyebrow="Impact"
        title="Results that shipped"
        description="Measurable outcomes from production and pre-sales delivery. Details are in the experience section below."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {IMPACT.map((item, idx) => (
            <FadeIn
              key={item.label}
              delay={idx * 0.04}
              className={`rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 ${item.wide ? "sm:col-span-2 lg:col-span-3 lg:flex lg:items-center lg:gap-10" : ""}`}
            >
              <div className={item.wide ? "lg:w-1/3 lg:flex-none" : ""}>
                <p className="text-3xl font-semibold tracking-tight text-white">{item.metric}</p>
                <p className="mt-1 text-sm font-medium text-sky-300">{item.label}</p>
              </div>
              <p className={`mt-3 text-sm text-zinc-500 leading-relaxed ${item.wide ? "lg:mt-0" : ""}`}>{item.context}</p>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section
        id="experience"
        eyebrow="Experience"
        title="Where I've worked"
        description="~12 years shipping data platforms and cloud architectures across defense, healthcare, fintech, and sports tech."
      >
        <ol className="relative ml-1 border-l border-white/10 space-y-12">
          {sortedExperiences.map((job, idx) => (
            <ExperienceItem key={job.company} job={job} isCurrent={idx === 0 && job.period.endsWith('Present')} />
          ))}
        </ol>
      </Section>

      {/* Skills */}
      <Section
        id="skills"
        eyebrow="Skills"
        title="Technical expertise"
        description="The cloud, data, and engineering competencies I bring to every project."
      >
        <FadeIn className="mb-6 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm font-medium text-zinc-200">Primary stack</span>
          {PRIMARY_STACK.map((skill) => <Chip key={skill} tone="accent">{skill}</Chip>)}
        </FadeIn>
        <div className="columns-1 md:columns-2 gap-4">
          {skillCategories.map((category) => {
            const { icon: Icon, tagline } = SKILL_META[category.category] ?? { icon: Compass, tagline: "Core competency area" };
            return (
              <FadeIn key={category.category} className="mb-4 break-inside-avoid rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
                <div className="flex items-start gap-3 mb-4">
                  <span className="h-9 w-9 flex-none rounded-lg border border-white/[0.08] bg-white/[0.04] flex items-center justify-center">
                    <Icon className="h-4 w-4 text-sky-400" />
                  </span>
                  <div>
                    <h3 className="font-medium text-zinc-100">{category.category}</h3>
                    <p className="text-xs text-zinc-500">{tagline}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => <Chip key={skill}>{skill}</Chip>)}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Section>

      {/* Certifications */}
      <Section
        id="certifications"
        eyebrow="Certifications"
        title={`${certificationCount} professional certifications`}
        description="Verified AWS and HashiCorp credentials spanning architecture, data engineering, security, ML, and GenAI. Each badge links to its Credly record."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {certifications.map((cert, idx) => (
            <FadeIn key={cert.title} delay={Math.min(idx, 8) * 0.03}>
              <a
                href={cert.publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 hover:border-white/20 hover:bg-white/[0.04] transition-colors"
              >
                <img src={cert.imageUrl} alt="" className="h-12 w-12 flex-none object-contain" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug text-zinc-100">{cert.title}</p>
                  <p className="mt-1 text-xs text-zinc-500">{certLevel(cert.title)}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 flex-none text-zinc-600 group-hover:text-zinc-300 transition-colors" />
              </a>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education" eyebrow="Education" title="Academic background">
        {education.map((edu) => (
          <FadeIn key={edu.degree} className="flex items-start gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 max-w-3xl">
            <span className="h-10 w-10 flex-none rounded-lg border border-white/[0.08] bg-white/[0.04] flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-sky-400" />
            </span>
            <div>
              <h3 className="font-medium text-zinc-100">{edu.degree}</h3>
              <p className="mt-1 text-sm text-zinc-400">{edu.institution}, {edu.location}</p>
              <p className="text-sm text-zinc-500">{edu.period}</p>
            </div>
          </FadeIn>
        ))}
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Contact" title="Let's talk">
        <FadeIn className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-10">
          <p className="max-w-2xl text-zinc-300 leading-relaxed">
            Open to Senior Data Engineer and Solutions Architect roles, and open to relocate.
            The fastest way to reach me is email - I usually reply within a day.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-medium text-zinc-200 hover:bg-white/[0.06] hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4 text-sky-400" /> {EMAIL}
            </a>
            <CopyEmailButton />
          </div>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/[0.06] pt-6">
            <a
              href={`tel:${PHONE.replace(/\s/g, '')}`}
              className="flex items-center gap-3 rounded-lg p-2 -m-2 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4 text-emerald-400" /> {PHONE}
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg p-2 -m-2 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              <LinkedInLogo className="h-4 w-4 flex-none" />
              linkedin.com/in/neerajksingh231088
            </a>
          </div>
        </FadeIn>
      </Section>
      </main>

      <footer className="border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Neeraj Kumar Singh · Senior Data Engineer &amp; AWS Solutions Architect</p>
          <a href="#top" className="hover:text-white transition-colors">Back to top ↑</a>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
};

export default Portfolio;
