"use client";

import { Download, Github, Linkedin } from "lucide-react";
import type { ReactNode } from "react";

type Bullet = { label?: string; text: ReactNode };

type Project = {
  title: string;
  subtitle?: string;
  stack?: string;
  link?: { href: string; label: string };
  bullets: Bullet[];
};

const skills: { label: string; value: string }[] = [
  {
    label: "Languages",
    value: "TypeScript, JavaScript (ES6+), Python, SQL, PHP",
  },
  {
    label: "Frontend",
    value:
      "React.js, Next.js (App Router), Tailwind CSS, shadcn/ui, Ant Design, TanStack Query, Zustand, Redux, React Hook Form, Zod, Recharts, Three.js",
  },
  {
    label: "Backend",
    value:
      "Node.js, Express.js, NestJS, Prisma ORM, REST APIs, WebSockets, JWT & RBAC, FastAPI",
  },
  { label: "Databases", value: "PostgreSQL, MySQL, MongoDB" },
  {
    label: "DevOps & Cloud",
    value:
      "Docker, Docker Compose, GitHub Actions (CI/CD), Nginx, PM2, Linux VPS, AWS (EC2, S3), Vercel, Firebase",
  },
  {
    label: "Testing & Tools",
    value:
      "Jest, Vitest, React Testing Library, Pytest, Postman, Git",
  },
  {
    label: "AI-Assisted Development",
    value: "Claude Code, agentic coding workflows, rapid prototyping",
  },
  {
    label: "Payments & Integrations",
    value:
      "SSLCommerz, Stripe, Firebase Auth, courier APIs (Steadfast, Pathao, RedX), Zoom",
  },
];

const experienceBullets: Bullet[] = [
  {
    text: "Deliver client and internal platforms end to end (online education, church management, e-commerce, trade analytics) with Next.js, Node.js/Express, Prisma, and PostgreSQL/MySQL.",
  },
  {
    text: "Work directly with clients to gather requirements, scope features, and iterate on feedback, using AI-assisted, agentic workflows (Claude Code) to move from prototype to production quickly.",
  },
  {
    text: "Led the frontend of an online university platform and the backend of a church management system.",
  },
  {
    text: "Design REST APIs with JWT authentication and role-based access control (RBAC), and model data in PostgreSQL, MySQL, and MongoDB for performance and integrity.",
  },
  {
    text: "Containerize apps with Docker and ship them to Linux VPS (Nginx) through GitHub Actions CI/CD.",
  },
];

const page1Projects: Project[] = [
  {
    title: "Planet Education Network | Frontend Lead",
    subtitle: "Online University & Skill Development Platform",
    stack:
      "Next.js 14 · TypeScript · Tailwind CSS · shadcn/ui · Ant Design · TanStack Query · Zustand",
    bullets: [
      {
        label: "Online University:",
        text: "Led the frontend of a full online university where students enroll in 4-year bachelor's degrees (CSE, BBA, EEE) under partner universities and study fully online, plus short skill courses.",
      },
      {
        label: "Student & Instructor Portals:",
        text: "Built enrollment flows, the learning experience, and student and instructor dashboards.",
      },
      {
        label: "State & Data Management:",
        text: "Used TanStack Query and Zustand for server-state caching and global state, reducing redundant API requests across dashboards.",
      },
      {
        label: "Team Leadership & UI System:",
        text: "Managed the frontend team, ran code reviews, set development standards, and built a reusable component library (shadcn/ui, Radix UI, Ant Design) for a consistent UI.",
      },
    ],
  },
];

const page2Projects: Project[] = [
  {
    title: "FairGhor — E-commerce Platform | Full-Stack Developer",
    stack: "Next.js · Express.js · Prisma · PostgreSQL · Docker · Nginx",
    link: { href: "https://fairghor.tech/", label: "fairghor.tech" },
    bullets: [
      {
        label: "Architecture:",
        text: "Built a Bangladesh-focused e-commerce system as three apps: a Next.js customer store, a Next.js admin panel (55 pages), and an Express + Prisma + PostgreSQL REST API (43 modules, ~276 endpoints).",
      },
      {
        label: "Commerce Features:",
        text: "Implemented guest checkout with Cash on Delivery, product variants with server-side stock and pricing, a dynamic category tree, bulk import, and returns handling with barcode scanning.",
      },
      {
        label: "Payments & Delivery:",
        text: "Integrated SSLCommerz payments with IPN webhooks and courier APIs (Steadfast, Pathao, RedX), with an English/Bangla storefront.",
      },
      {
        label: "Quality & Deployment:",
        text: "Wrote 500+ unit tests (Jest, Vitest) across the API, store, and admin plus 16 API smoke scripts; deployed with Docker behind Nginx.",
      },
    ],
  },
  {
    title: "Customs Analytics Platform | Frontend Developer",
    stack:
      "Next.js 15 · TypeScript · Three.js · D3 · TanStack Query · Docker · GitHub Actions",
    bullets: [
      {
        label: "Multi-Tenant Portals:",
        text: "Built a trade analytics web app with three role-based portals (super admin, company admin, user) and OTP-based login.",
      },
      {
        label: "Data Visualization:",
        text: "Visualized import/export data on an interactive 3D globe and world maps (React Three Fiber, d3-geo) with filterable dashboards and Recharts charts.",
      },
      {
        label: "Data Import & Reports:",
        text: "Added Excel invoice bulk upload and PDF/Excel report export (SheetJS, jsPDF), with forms validated by React Hook Form and Zod.",
      },
      {
        label: "CI/CD:",
        text: "Set up Docker builds and a GitHub Actions pipeline that deploys to a Hostinger VPS on every push.",
      },
    ],
  },
  {
    title: "Church Management System | Backend Lead / Full-Stack Developer",
    subtitle: "Website & Admin Dashboard",
    stack: "Express.js · Prisma · PostgreSQL · Next.js · TanStack Query · Redux",
    link: { href: "https://rccgjesushouse.ca/", label: "rccgjesushouse.ca" },
    bullets: [
      {
        label: "Backend Architecture:",
        text: "Led the backend of a secure web platform and admin portal for church operations, and supported the Next.js frontend integration.",
      },
      {
        label: "Groups & Meetings:",
        text: "Built dashboard services for admins to create user groups, share documents, manage members, and schedule integrated Zoom meetings.",
      },
      {
        label: "Inventory Tracking:",
        text: "Engineered a multi-stage request pipeline that tracks inventory needs across church branches with live status updates (Pending, Approved, Received).",
      },
    ],
  },
];

const otherProjects: {
  name: string;
  text: string;
  link?: { href: string; label: string };
}[] = [
  {
    name: "RM Star Visit — Backend API | Backend Developer",
    text: "Express, TypeScript, Prisma, PostgreSQL: a 184-endpoint REST API for a Flutter app with roles, memberships, payment approvals, and a revenue ledger with settlements, verified by 370+ end-to-end checks.",
  },
  {
    name: "Crime Track — Face & Emotion Detection for Police (final-year project)",
    text: "Real-time face and emotion detection over WebSockets (FastAPI, OpenCV, TensorFlow/Keras) with a React dashboard for multi-station criminal records: JWT, station-scoped role-based access, multi-angle photo uploads, Pytest.",
    link: {
      href: "https://face-detection-wine-psi.vercel.app/",
      label: "Live",
    },
  },
];

const BulletList = ({ bullets }: { bullets: Bullet[] }) => (
  <ol className="mt-1.5 ml-10 space-y-1.5 text-xs">
    {bullets.map((b, i) => (
      <li key={i} className="flex gap-5">
        <span>❖</span>
        <p>
          {b.label && <span className="font-bold">{b.label} </span>}
          {b.text}
        </p>
      </li>
    ))}
  </ol>
);

const ProjectItem = ({ project }: { project: Project }) => (
  <div className="pl-3">
    <div className="flex justify-between items-start">
      <h3 className="font-bold text-sm text-foreground">{project.title}</h3>
      {project.link && (
        <a
          href={project.link.href}
          target="_blank"
          className="shrink-0 text-blue-500 font-medium text-xs hover:underline"
        >
          {project.link.label} →
        </a>
      )}
    </div>
    {project.subtitle && (
      <p className="text-xs text-muted-foreground">{project.subtitle}</p>
    )}
    {project.stack && (
      <p className="text-[11px] text-gray-500 italic">{project.stack}</p>
    )}
    <BulletList bullets={project.bullets} />
  </div>
);

const ContainerDemoPage = () => {
  const downloadPDF = () => {
    // The browser's "Save as PDF" uses document.title as the default file name
    const originalTitle = document.title;
    document.title = "Atiqur-rahman-resume";
    window.print();
    document.title = originalTitle;
  };

  return (
    <main className="min-h-screen bg-gray-300 py-16 text-foreground print:bg-white print:py-0">
      {/* Download Button */}
      <div className="fixed top-4 right-4 z-50 print:hidden">
        <button
          onClick={downloadPDF}
          className="flex items-center gap-2 bg-primary text-black px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors shadow-lg"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>

      {/* Letter-size pages: what you see on screen is exactly what gets saved as PDF */}
      <div className="flex flex-col items-center gap-8 print:block">
        {/* Page 1 */}
        <div className="resume-page">
          {/* Header */}
          <div className="mb-4 pb-3 border-b-2 border-primary">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-primary">
                  MD. ATIKUR RAHMAN
                </h1>
                <p className="text-base text-muted-foreground font-medium">
                  Full-Stack Software Engineer
                </p>
                <p className="text-sm">
                  <a
                    href="https://atiqur.vercel.app/"
                    target="_blank"
                    className="hover:underline"
                  >
                    atiqur.vercel.app
                  </a>
                </p>
              </div>
              <div className="text-right text-xs space-y-1">
                <p className="font-medium">Dhaka, Bangladesh</p>
                <p>
                  <a href="tel:+8801791835039" className="hover:underline">
                    +880 1791-835039
                  </a>
                </p>
                <p>atiqurrahman.cse2552@gmail.com</p>
                <p>
                  <Linkedin className="w-3 h-3 inline mr-1" />
                  <a
                    href="https://www.linkedin.com/in/atiqur-cse/"
                    target="_blank"
                    className="hover:underline"
                  >
                    linkedin.com/in/atiqur-cse
                  </a>
                </p>
                <p>
                  <Github className="w-3 h-3 inline mr-1" />
                  <a
                    href="https://github.com/atiqurrahman-it"
                    target="_blank"
                    className="hover:underline"
                  >
                    github.com/atiqurrahman-it
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <section className="mb-3">
            <h2 className="text-lg font-bold text-primary mb-1">
              Professional Summary
            </h2>
            <p className="text-xs text-muted-foreground leading-snug">
              Client-facing Full-Stack Software Engineer with 3+ years shipping
              production web platforms in TypeScript (Next.js, React, Node.js,
              Express, Prisma, PostgreSQL). Led the frontend of a full online
              university platform and the backend of an enterprise church
              management system, and built a live e-commerce platform deployed
              with Docker and CI/CD. Works directly with clients from
              requirements to production, using AI-assisted, agentic workflows
              (Claude Code) to ship rapidly while keeping quality high with
              automated tests.
            </p>
          </section>

          {/* Skills */}
          <section className="mb-3">
            <h2 className="text-lg font-bold text-primary mb-1.5">Skills</h2>
            <div className="space-y-1 text-xs">
              {skills.map((s) => (
                <p key={s.label}>
                  <span className="font-bold text-foreground">{s.label}: </span>
                  <span className="text-muted-foreground">{s.value}</span>
                </p>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mb-3">
            <h2 className="text-lg font-bold text-primary mb-1.5">
              Professional Experience
            </h2>
            <div className="pl-3">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-sm text-foreground">
                  Arbree Solutions{" "}
                  <span className="font-normal text-xs text-muted-foreground">
                    · Mirpur DOHS, Dhaka · On-site
                  </span>
                </h3>
              </div>

              {/* Role 1: full-time (after internship) */}
              <div className="mt-1 flex justify-between items-start text-xs">
                <p className="font-bold text-foreground">
                  Full-Stack Software Engineer | Full-time
                </p>
                <span className="text-muted-foreground">11/2023 – Present</span>
              </div>
              <BulletList bullets={experienceBullets} />

              {/* Role 2: internship */}
              <div className="mt-1.5 flex justify-between items-start text-xs">
                <p className="font-bold text-foreground">
                  Software Engineering Intern
                </p>
                <span className="text-muted-foreground">05/2023 – 10/2023</span>
              </div>
              <BulletList
                bullets={[
                  {
                    text: "Built React, Next.js, and Node.js features for client projects; promoted to full-time after 6 months.",
                  },
                ]}
              />
            </div>
          </section>

          {/* Projects (continued on page 2) */}
          <section>
            <h2 className="text-lg font-bold text-primary mb-1.5">Projects</h2>
            <div className="space-y-2.5">
              {page1Projects.map((p) => (
                <ProjectItem key={p.title} project={p} />
              ))}
            </div>
          </section>
        </div>

        {/* Page 2 */}
        <div className="resume-page">
          <section className="mb-3">
            <div className="space-y-2.5">
              {page2Projects.map((p) => (
                <ProjectItem key={p.title} project={p} />
              ))}
            </div>
          </section>

          {/* Other Projects */}
          <section className="mb-3">
            <h2 className="text-lg font-bold text-primary mb-1.5">
              Other Projects
            </h2>
            <div className="pl-3 space-y-1 text-xs">
              {otherProjects.map((o) => (
                <p key={o.name}>
                  <span className="font-bold text-foreground">{o.name}: </span>
                  <span className="text-muted-foreground">{o.text}</span>
                  {o.link && (
                    <>
                      {" "}
                      <a
                        href={o.link.href}
                        target="_blank"
                        className="text-blue-500 font-medium hover:underline"
                      >
                        {o.link.label} →
                      </a>
                    </>
                  )}
                </p>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mb-3">
            <h2 className="text-lg font-bold text-primary mb-1.5">Education</h2>
            <div className="pl-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    B.Sc. in Computer Science and Engineering (CSE)
                  </h3>
                  <p className="text-xs">
                    Mohammadpur Kendriya College{" "}
                    <span className="text-gray-500">
                      · Mohammadpur, Dhaka, Bangladesh
                    </span>
                  </p>
                </div>
                <span className="text-xs text-muted-foreground bg-gray-200 px-2 py-0.5 rounded">
                  2022
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <style jsx global>{`
        /* One US Letter sheet; padding acts as the page margin */
        .resume-page {
          width: 8.5in;
          height: 11in;
          padding: 0.45in;
          background: white;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
          overflow: hidden;
        }
        @page {
          size: letter;
          margin: 0;
        }
        @media print {
          html,
          body {
            background: white;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .resume-page {
            box-shadow: none;
            break-after: page;
          }
          .resume-page:last-child {
            break-after: auto;
          }
        }
      `}</style>
    </main>
  );
};

export default ContainerDemoPage;
