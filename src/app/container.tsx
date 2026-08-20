"use client";

import { Download, Github, Linkedin } from "lucide-react";
import { useRef } from "react";

const ContainerDemoPage = () => {
  const resumeRef = useRef<HTMLDivElement>(null);

  const downloadPDF = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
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

      {/* A4 Page Container */}
      <div
        ref={resumeRef}
        className="mx-auto max-w-4xl bg-white p-8 shadow-lg print:shadow-none print:p-0 print:m-0 mt-16 print:mt-0"
        style={{ height: "11in" }}
      >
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
            </div>
            <div className="text-right text-xs space-y-1">
              <p className="font-medium">Mirpur-6, Dhaka-1216, Bangladesh</p>
              <p>
                {/* <Phone className="w-3 h-3 inline mr-1" /> */}
                +880 179 183 5039 | +880 1518474541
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

        {/* Professional Objective */}
        <section className="mb-3">
          <h2 className="text-lg font-bold text-primary mb-1">
            Professional Summary
          </h2>
          <p className="text-xs text-muted-foreground leading-tight">
            Full-Stack Software Engineer with 3+ years of experience building
            and shipping production-ready web applications using JavaScript,
            TypeScript, React.js, Next.js, Node.js, and Express.js, with
            PostgreSQL, MySQL, and MongoDB. Experienced in developing scalable
            frontend interfaces, REST APIs, backend services, database-driven
            applications, and SaaS, e-commerce, and internal business platforms.
            Skilled in owning features end to end, from database schema and API
            design to frontend development, testing, deployment, and
            maintenance. Strong ability to translate business requirements into
            clean, maintainable, secure, and high-performance solutions while
            collaborating with clients and cross-functional teams.
          </p>
        </section>

        {/* Skills Section */}
        <section className="mb-3">
          <h2 className="text-lg font-bold text-primary mb-2">Skills</h2>

          <div className="space-y-2 text-xs">
            <div>
              <span className="font-bold text-foreground">Languages:</span>
              <p className="text-muted-foreground">
                JavaScript (ES6+), TypeScript, Python, Object-Oriented
                Programming (OOP), C/C++
              </p>
            </div>
            <div>
              <span className="font-bold text-foreground">Frontend:</span>
              <p className="text-muted-foreground">
                React.js, Next.js, Tailwind CSS, Shadcn/ui, Bootstrap, Material
                UI, Ant Design, DaisyUI
              </p>
            </div>
            <div>
              <span className="font-bold text-foreground">
                State Management & Data Fetching:
              </span>
              <p className="text-muted-foreground">
                Redux, Zustand, TanStack Query, Zod
              </p>
            </div>
            <div>
              <span className="font-bold text-foreground">Backend:</span>
              <p className="text-muted-foreground">
                Node.js, Express.js, NestJS, REST APIs
              </p>
            </div>
            <div>
              <span className="font-bold text-foreground">Database:</span>
              <p className="text-muted-foreground">
                MongoDB, MySQL, PostgreSQL
              </p>
            </div>
            <div>
              <span className="font-bold text-foreground">Cloud & Tools:</span>
              <p className="text-muted-foreground">
                Docker, Amazon AWS (EC2,S3), GitHub Actions, CI/CD, Firebase,
                Hostinger, Stripe, SSLCommerz, Jest, AI-Assisted Development
              </p>
            </div>
          </div>
        </section>

        {/* Professional Experience */}
        <section className="mb-3">
          <h2 className="text-lg font-bold text-primary mb-2">
            Professional Experience
          </h2>

          <div className="space-y-1">
            <div className="border-l-4 border-primary pl-3">
              <div className="flex justify-between items-start">
                <div>
                  {/* <h3 className="font-bold text-sm text-foreground">
                    Full-Stack Developer
                  </h3> */}
                  <p className="text-primary font-medium text-xs">
                    Arbree Solutions
                  </p>
                </div>
                <span className="text-xs text-muted-foreground bg-gray-200 px-2 py-0.5 rounded">
                  05/2023 – Present
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Mirpur DOHS, Dhaka
                {/* Building scalable full-stack web applications using modern technologies. */}
              </p>
            </div>

            <div>
              <h3 className="mb-1 mt-5 font-bold text-sm text-foreground">
                Full-Stack Software Engineer | Full-time, On-site
              </h3>
              <p className="text-primary font-medium text-xs">
                <ol className="ml-10 space-y-2">
                  <li className="flex gap-5">
                    <span>❖</span>
                    <p>
                      Develop and maintain scalable full-stack web applications
                      using React.js, Next.js, Node.js, and Express.js,
                      delivering production-ready features across client-facing
                      and internal platforms
                    </p>
                  </li>
                  <li className="flex gap-5">
                    <span>❖</span>
                    <p>
                      Design and integrate RESTful APIs, implementing
                      authentication, authorization, and role-based access
                      control (RBAC) for secure application workflows.
                    </p>
                  </li>
                  <li className="flex gap-5">
                    <span>❖</span>
                    <p>
                      Design and manage database schemas, data models, and
                      optimized queries using PostgreSQL, MySQL, and MongoDB,
                      focusing on performance, scalability, and data integrity.
                    </p>
                  </li>
                  <li className="flex gap-5">
                    <span>❖</span>
                    <p>
                      Build interactive dashboards and reusable, responsive UI
                      components, translating business requirements into
                      maintainable and user-focused solutions.
                    </p>
                  </li>
                  <li className="flex gap-5">
                    <span>❖</span>
                    <p>
                      Develop type-safe backend solutions using Prisma ORM and
                      PostgreSQL, implementing optimized database queries and
                      efficient data structures.
                    </p>
                  </li>
                  {/* <li className="flex gap-5">
                    <span>❖</span>
                    <p>
                      Integrate third-party services and payment gateways,
                      including Stripe and SSLCommerz, to support business and
                      payment workflows.
                    </p>
                  </li> */}
                  <li className="flex gap-5">
                    <span>❖</span>
                    <p>
                      Perform automated and manual testing, debugging, and
                      performance optimization to improve feature reliability,
                      application stability, and overall system quality.
                    </p>
                  </li>
                </ol>
              </p>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-3">
          <h2 className="text-lg font-bold text-primary mb-2">Projects</h2>

          <div className="space-y-1.5">
            {/* Project 1: EducateU */}

            <div className=" border-accent pl-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    Planet Education Network | Frontend Lead
                  </h3>
                  {/* <p className="text-xs text-muted-foreground">
                    E-Learning Platform
                  </p> */}
                </div>
                {/* <a 
                  href="http://35.179.130.168:5000/" 
                  className="text-accent font-medium text-xs hover:underline"
                >
                  Live →
                </a> */}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                An end-to-end online higher education and skill development
                platform designed for students to complete full degree/diploma
                programs online alongside short skill-based courses.
              </p>
              {/* <div> */}
              <ol className="mt-2 ml-10 space-y-2 text-xs">
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Architecture & Leadership:{" "}
                    </span>
                    Led the frontend team in building a full-scale online
                    university platform (offering degree programs like CSE, BBA,
                    EEE, and short skill courses) using Next.js 15, TypeScript,
                    and shadcn/ui.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">State & Data Management: </span>
                    Implemented TanStack Query for efficient server-state
                    caching and Zustand for global UI state, reducing redundant
                    network requests across student and instructor dashboards.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Type Safety & Backend Integration:{" "}
                    </span>
                    Enforced strict Zod schema validation for 12+ complex
                    multi-step enrollment forms, eliminating 90% of validation
                    errors and reducing form-related support tickets by 70%.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">Team Leadership: </span>
                    Managed frontend developers, conducted code reviews, and
                    created a reusable UI design system that improved sprint
                    velocity and code consistency
                  </p>
                </li>
              </ol>
              {/* </div> */}
            </div>

            {/* Project 2: Church Management */}
            <div className=" border-accent pl-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    Church Management System | Backend Lead / Full-Stack
                    Developer
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Website & Admin Dashboard
                  </p>
                </div>
                <a
                  href="https://rccgjesushouse.ca/"
                  target="_blank"
                  className="text-blue-400 font-medium text-xs hover:underline"
                >
                  Live →
                </a>
              </div>
              {/* <p className="text-xs text-muted-foreground">
                Public website and admin dashboard with member management,
                authentication, and role-based access control.
              </p> */}
              <ol className="mt-2 ml-10 space-y-2 text-xs">
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Backend Leadership & Architecture:{" "}
                    </span>
                    Architected backend infrastructure using Express.js, Prisma,
                    and PostgreSQL, supporting 2K+ active members across 5
                    church branches with 99.9% uptime.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Messaging & File Sharing:{" "}
                    </span>
                    Built real-time messaging system enabling admins to manage
                    50+ user groups, share 1K+ documents, and schedule Zoom
                    meetings
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Inventory & Resource Management:{" "}
                    </span>
                    Engineered multi-stage inventory tracking pipeline across 5
                    branches, processing 200+ monthly requests with real-time
                    status updates, reducing fulfillment time by 40%.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Full-Stack UI & Integration:{" "}
                    </span>
                    Delivered responsive frontend with Next.js and TanStack
                    Query, achieving 95+ Lighthouse score and seamless real-time
                    synchronization with backend APIs across 20+ pages.
                  </p>
                </li>
              </ol>
            </div>

            {/* Project 3: Aamar Pharma */}
            <div className=" border-accent pl-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    Aamar Pharma | Full-Stack Developer
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Online Pharmacy Platform
                  </p>
                </div>
                {/* <a 
                  href="#" 
                  className="text-accent font-medium text-xs hover:underline"
                >
                  Live →
                </a> */}
              </div>
              <ol className="mt-2 ml-10 space-y-2 text-xs">
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">Full-Stack Architecture: </span>
                    Built an online single-vendor pharmacy e-commerce platform
                    using Next.js (App Router) and TypeScript for both frontend
                    rendering and backend API routes.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Prescription & Checkout System:{" "}
                    </span>
                    Developed prescription upload and medicine search workflows,
                    processing 100+ orders monthly with 98% order accuracy rate.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Authentication & Payments:{" "}
                    </span>
                    Integrated Firebase Auth with 3 login methods and SSLCommerz
                    gateway, processing $10K+ in BDT transactions with zero
                    security incidents.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      State Management & Data Fetching:{" "}
                    </span>
                    Optimized product filtering and cart updates using Zustand
                    and TanStack Query, reducing API calls by 50% and improving
                    UI response time by 2x.
                  </p>
                </li>
              </ol>
            </div>

            {/* Project 4: Ebook Application */}
            <div className=" border-accent pl-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    Ebook Application | Backend Developer
                  </h3>
                  {/* <p className="text-xs text-muted-foreground">
                    Android eBook Platform
                  </p> */}
                </div>
                <a
                  href="https://play.google.com/store/apps/details?id=com.alokdhara"
                  target="_blank"
                  className="text-blue-400 font-medium text-xs hover:underline"
                >
                  Live →
                </a>
              </div>
              <ol className="mt-2 ml-10 space-y-2 text-xs">
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Backend API Architecture:{" "}
                    </span>
                    Designed RESTful APIs using Express.js, TypeScript, and
                    Prisma ORM, managing 1K+ books with 15+ endpoints for
                    viewing, purchasing, and admin inventory management.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">File & Image Processing: </span>
                    Integrated Multer, Sharp, and pdf-lib to handle 500+ book
                    cover optimizations, reducing image sizes by 60% and
                    enabling secure PDF generation.
                  </p>
                </li>
                <li className="flex gap-5">
                  <span>❖</span>
                  <p>
                    <span className="font-bold">
                      Security & Authentication:{" "}
                    </span>
                    Implemented JWT authentication with Bcrypt hashing, securing
                    500+ user accounts and protecting admin endpoints with zero
                    security breaches.
                  </p>
                </li>
              </ol>
            </div>

            {/* Project 5: Sportigy */}
            <div className=" border-accent pl-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    Sportigy | Frontend Developer
                  </h3>
                  {/* <p className="text-xs text-muted-foreground">
                    Cricket Enthusiast Platform
                  </p> */}
                </div>
                {/* <a 
                  href="#" 
                  className="text-accent font-medium text-xs hover:underline"
                >
                  Live →
                </a> */}
              </div>
              <p className="text-xs text-muted-foreground">
                Frontend and admin panel development for a multi-sport platform,
                managing events, scores, and user interactions.
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-3">
          <h2 className="text-lg font-bold text-primary mb-2">Education</h2>

          <div className="space-y-1 ">
            <div className=" border-primary pl-3">
              <div className="flex justify-between items-start">
                <div className="">
                  <h4 className="font-bold text-sm text-foreground">
                    B.Sc. in Computer Science and Engineering (CSE)
                  </h4>
                  <div className="flex gap-2">
                    <p className="text-primary font-medium text-xs">
                      Institute: Mohammadpur Kendriya College,
                    </p>
                    <p className="text-xs text-gray-500">
                      Mohammadpur, Dhaka-1207, Bangladesh
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground bg-gray-200 px-2 py-0.5 rounded">
                  2022
                </span>
              </div>
            </div>
            <div className=" border-primary pl-3 mt-2">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    Higher Secondary School Certificate (HSC)
                  </h4>
                  <div className="flex gap-2">
                    <p className="text-primary font-medium text-xs">
                      Institute: Sapahar Govt. College,
                    </p>
                    <p className="text-xs text-gray-500">
                      Sapahar, Naogaon-6540, Bangladesh
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground bg-gray-200 px-2 py-0.5 rounded">
                  2017
                </span>
              </div>
            </div>
            <div className=" border-primary pl-3 mt-2">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    Secondary School Certificate (SSC)
                  </h4>
                  <div className="flex gap-2">
                    <p className="text-primary font-medium text-xs">
                      Institute: Kalmudanga High School,
                    </p>
                    <p className="text-xs text-gray-500">
                      Kalmudanga, Sapahar, Naogaon-6540, Bangladesh
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground bg-gray-200 px-2 py-0.5 rounded">
                  2015
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Languages */}
        <section className="mb-3">
          <h2 className="text-lg font-bold text-primary mb-2">Languages</h2>

          <div className="flex gap-5 text-xs space-y-1">
            <p>
              <span className="font-bold text-foreground">Bangla:</span>{" "}
              <span className="text-muted-foreground">Native</span>
            </p>
            <p>
              <span className="font-bold text-foreground">English:</span>{" "}
              <span className="text-muted-foreground">Professional</span>
            </p>
          </div>
        </section>
      </div>
      <style jsx global>{`
        @media print {
          header,
          footer {
            display: none;
          }
        }
        @media print {
          body {
            background: white;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
        }
      `}</style>
    </main>
  );
};

export default ContainerDemoPage;
