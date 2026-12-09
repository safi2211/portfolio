import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  Boxes,
  Braces,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleDotDashed,
  ClipboardCheck,
  Code2,
  Database,
  ExternalLink,
  FileSpreadsheet,
  Github,
  GraduationCap,
  LineChart,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Presentation,
  Sigma,
  Table2,
  X,
} from "lucide-react";
import { toast } from "sonner";

const links = {
  linkedin: "https://www.linkedin.com/in/md-suffiullah-3b8652353",
  github: "https://github.com/safi2211",
  email: "mailto:suffiullah2233@gmail.com",
};

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Education", "education"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Achievements", "achievements"],
  ["Contact", "contact"],
] as const;

const skillGroups = [
  {
    label: "Data Analysis",
    icon: BarChart3,
    skills: ["Microsoft Excel", "Data Cleaning", "Data Transformation", "Data Analysis", "Data Visualization"],
  },
  {
    label: "Business Intelligence",
    icon: Presentation,
    skills: ["Microsoft Power BI", "Power Query", "Dashboard Development", "KPI Analysis", "Interactive Reports", "ERP Systems (Odoo)"],
  },
  {
    label: "Programming & Database",
    icon: Braces,
    skills: ["SQL", "Python", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    label: "Analytical Practice",
    icon: ClipboardCheck,
    skills: ["Statistics", "Analytical Thinking", "Problem Solving", "Business Intelligence", "Data Storytelling"],
  },
];

type ProjectMediaItem = {
  label: string;
  type: "video" | "image";
  src: string;
  mimeType?: string;
};

type ProjectItem = {
  date: string;
  title: string;
  description: string;
  tools: string[];
  insight: string;
  cue: string;
  statusLabel: string;
  image: string;
  media?: ProjectMediaItem[];
  githubUrl: string | null;
  liveUrl: string | null;
};

const projects: ProjectItem[] = [
  {
    date: "2026-08-01",
    title: "Sales Performance Analysis Dashboard",
    description:
      "My First Power BI Dashboard 📊\n\nExcited to share my first Power BI dashboard as I begin my journey into Data Analytics and Business Intelligence.\n\nIn this project, I transformed sales data into interactive visualizations and explored performance across countries, regions, segments, and products.",
    tools: ["Power BI", "Excel", "DAX"],
    insight: "Combines regional trends, category breakdown, and profitability across customer segments into a unified interactive canvas.",
    cue: "REVENUE · REGION · MARGIN",
    statusLabel: "DEVELOPING CASE STUDY",
    image: "./Dashboard-demo.gif",
    githubUrl: "https://github.com/safi2211/power-bi-sales-dashboard",
    liveUrl: null,
  },
  {
    date: "2026-07-15",
    title: "Bata POS & Inventory Management System",
    description:
      "Multi-Branch POS & Inventory System · Oracle APEX & PL/SQL\n\nBuilt as a University of Dhaka (MIS) database project, every sale deducts stock only from the selling branch with SELECT ... FOR UPDATE row locking and full transaction rollback, generates printable JSON (apex_json) invoices, enforces role- and branch-based access on the server, and powers a branch-wise dashboard with KPIs, 7-day sales, top products, and restock alerts.",
    tools: ["Oracle APEX", "PL/SQL", "Oracle SQL", "HTML/CSS/JS"],
    insight: "Enforces transaction-safe branch stock deduction and server-side role/branch access across Head Branch and individual store managers.",
    cue: "APEX · PL/SQL · MULTI-BRANCH",
    statusLabel: "LIVE DEMO & SYSTEM",
    image: "./login.jpeg",
    media: [
      { label: "POS Demo", type: "video", src: "./pos-demo.mp4", mimeType: "video/mp4" },
      { label: "Dashboard", type: "video", src: "./dashboard.mp4", mimeType: "video/mp4" },
      { label: "Inventory", type: "video", src: "./inventory.mp4", mimeType: "video/mp4" },
      { label: "Roles & Login", type: "image", src: "./login.jpeg" },
    ],
    githubUrl: "https://github.com/safi2211",
    liveUrl: "https://oracleapex.com/ords/r/safimis18/bata-pos/login",
  },
  {
    date: "2026-07-01",
    title: "Customer & Sales Data Analysis",
    description:
      "A developing analysis practice focused on customer behavior, sales performance, product performance, and broader business trends.",
    tools: ["Excel", "Power BI", "SQL"],
    insight: "The published case study will focus on one practical pattern across customers, products, or sales.",
    cue: "SEGMENTS · PATTERNS · SALES",
    statusLabel: "DEVELOPING CASE STUDY",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663908287859/BCYRowZcFnqKtFoU.png",
    githubUrl: null,
    liveUrl: null,
  },
  {
    date: "2026-06-01",
    title: "Business Data Analysis Project",
    description:
      "A developing Python workflow involving data cleaning, exploratory data analysis, visualization, and insight extraction.",
    tools: ["Python", "Pandas", "Matplotlib"],
    insight: "The final write-up will name the analytical question and the most useful observation from the dataset.",
    cue: "CLEAN · EXPLORE · EXPLAIN",
    statusLabel: "DEVELOPING CASE STUDY",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663908287859/ITuLfJgwlhKGmHiR.png",
    githubUrl: null,
    liveUrl: null,
  },
];

// Newest project first (by date). Project numbers (01, 02, ...) are assigned automatically.
const sortedProjects = [...projects]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((project, index) => ({ ...project, number: String(index + 1).padStart(2, "0") }));

const experiences = [
  {
    date: "2019-03",
    period: "MARCH 2019 – JUNE 2020",
    location: "HAZIPARA, CHATTAGRAM",
    company: "M.H ENTERPRISE (A DISTRIBUTOR OF PEPSICO LTD)",
    role: "Stock In-charge",
    summary: "Managed inventory operations and product distribution tracking for a major beverage distributor.",
    points: [
      "Maintained accurate inventory levels and stock records.",
      "Managed order processing and fulfillment lists efficiently.",
      "Handled discount claim reconciliation and operational reporting.",
    ],
    skills: ["Excel", "PowerPoint", "Basic Accounting"],
  },
];

// Newest experience first (by start date)
const sortedExperiences = [...experiences].sort((a, b) => b.date.localeCompare(a.date));

const credentials = [
  {
    name: "Power BI dashboard practice",
    provider: "Mind Luster",
    year: "Verified · Aug 2026",
    date: "2026-08-25",
    text:
      "I'm happy to share that I have successfully completed the \"What Is Power BI\" course from Mind Luster. 📊🎓\n\n⏱️ I spent 13 hours completing this course and building my foundational knowledge of Power BI, data analysis, and data visualization.",
    image: "./power-Bi.jpg",
    verified: true,
  },
  {
    name: "From Insights to Influence",
    provider: "Grameenphone Academy",
    year: "Verified · Aug 2026",
    date: "2026-08-31",
    text: "I'm proud to share that I have successfully completed \"From Insights to Influence\" and earned a Certificate of Excellence from Grameenphone Academy. 🏆📊\n\nThis program helped me sharpen how I translate raw data and analysis into clear, compelling insights that can actually influence real business decisions — a skill I'm excited to keep building on.",
    image: "./insight to influence.jpg",
    verified: true,
  },
  {
    name: "Excel Skills for Business: Essentials",
    provider: "Macquarie University · Coursera",
    year: "Verified · Oct 2026",
    date: "2026-10-25",
    text: "Delighted to share that I’ve completed the Excel Skills for Business: Essentials course from Macquarie University via Coursera! 🎓",
    image: "./Coursera LIEWI77BIEYS_page-0001.jpg",
    verified: true,
  },
  {
    name: "Practical Workshop on Odoo ERP Systems",
    provider: "University of Dhaka · Dept. of MIS",
    year: "Participation · Nov 2026",
    date: "2026-11-10",
    text: "Glad to share that I successfully participated in the Practical Workshop on Odoo ERP Systems, organized by the Department of Management Information Systems, University of Dhaka. 🎓💼\n\nThis hands-on session gave me practical exposure to how ERP systems connect and manage real business operations.",
    image: "./MD Suffiullah_page-0001.jpg",
    verified: true,
  },
  {
    name: "SQL & data querying practice",
    provider: "Current learning focus",
    year: "In progress",
    date: "",
    text: "Developing a reliable approach to retrieving, organizing, and interpreting structured data.",
    image: null,
    verified: false,
  },
  {
    name: "Python analysis practice",
    provider: "Current learning focus",
    year: "In progress",
    date: "",
    text: "Strengthening the workflow from data preparation through exploratory analysis and visual explanation.",
    image: null,
    verified: false,
  },
] as const;

// Newest certificate first (by date), then in-progress cards in their original order
const sortedCredentials = [...credentials].sort((a, b) => {
  if (a.verified !== b.verified) return a.verified ? -1 : 1;
  return String(b.date).localeCompare(String(a.date));
});

const toolbox = [
  ["Power BI", BarChart3],
  ["Microsoft Excel", FileSpreadsheet],
  ["SQL", Database],
  ["Python", Code2],
  ["Pandas", Table2],
  ["NumPy", Network],
  ["Matplotlib", LineChart],
  ["DAX", Sigma],
  ["Odoo ERP", Boxes],
  ["GitHub", Github],
] as const;

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SocialLinks({ light = false }: { light?: boolean }) {
  return (
    <div className={`social-links ${light ? "social-links--light" : ""}`} aria-label="Professional links">
      <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="Connect on LinkedIn"><Linkedin size={18} /></a>
      <a href={links.github} target="_blank" rel="noreferrer" aria-label="Visit GitHub"><Github size={18} /></a>
      <a href={links.email} aria-label="Send an email"><Mail size={18} /></a>
    </div>
  );
}

function SectionHeading({ number, eyebrow, title, text }: { number: string; eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-heading">
      <div className="section-heading__rail"><img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663908287859/tywVFcDXopNSwfLL.png" alt="" /><span>{number}</span><i /></div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {text && <p className="section-intro">{text}</p>}
      </div>
    </div>
  );
}

function PlaceholderAction({ children }: { children: string }) {
  return (
    <button
      type="button"
      className="placeholder-action"
      onClick={() => toast.info("Case study in progress", { description: "This analytical brief will link to its GitHub repository or live dashboard once the published project is ready." })}
    >
      {children}<ExternalLink size={14} />
    </button>
  );
}

function ProjectCard({ project }: { project: ProjectItem & { number: string } }) {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const mediaList = project.media && project.media.length > 0 ? project.media : null;
  const currentMedia = mediaList ? mediaList[activeMediaIndex] : null;

  return (
    <article className="project-card">
      <div className="project-card__image" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        {currentMedia ? (
          currentMedia.type === "video" ? (
            <video
              key={currentMedia.src}
              preload="metadata"
              controls
              autoPlay
              muted
              loop
              playsInline
              style={{ objectFit: "contain", width: "100%", height: "100%" }}
            >
              <source src={currentMedia.src} type={currentMedia.mimeType ?? "video/mp4"} />
            </video>
          ) : (
            <img
              src={currentMedia.src}
              alt={`${project.title} - ${currentMedia.label}`}
              style={{ objectFit: "contain", width: "100%", height: "100%" }}
            />
          )
        ) : (
          <img src={project.image} alt={project.title} style={{ objectFit: "contain", width: "100%", height: "100%" }} />
        )}

        <div className="project-card__number">{project.number}</div>
        <div className="project-card__data-overlay">
          <span>{project.cue}</span>
          <i />
          <span>MS SIGNAL BRIEF</span>
        </div>

        {mediaList && (
          <div className="project-media-tabs" role="tablist" aria-label={`${project.title} media`}>
            {mediaList.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={activeMediaIndex === idx}
                className={activeMediaIndex === idx ? "active" : ""}
                onClick={() => setActiveMediaIndex(idx)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        <span className="project-card__status">{project.statusLabel}</span>
      </div>

      <div className="project-card__content">
        <div>
          <div className="project-card__label">Project {project.number}<ArrowRight size={15} /></div>
          <h3>{project.title}</h3>
          <p style={{ whiteSpace: "pre-line" }}>
            {project.description}
          </p>
          <div className="project-card__tools">
            {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
        </div>

        <div>
          <div className="project-card__insight">
            <span>CURRENT ANALYTICAL ANGLE</span>
            <p>{project.insight}</p>
          </div>

          <div className="project-card__actions">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="placeholder-action">
                Live APEX POS <ExternalLink size={14} />
              </a>
            )}
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="placeholder-action">
                GitHub repository <ExternalLink size={14} />
              </a>
            ) : (
              <PlaceholderAction>GitHub repository</PlaceholderAction>
            )}
            <PlaceholderAction>{project.number === "04" ? "Project brief" : "Dashboard brief"}</PlaceholderAction>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = (id: string) => {
    setMenuOpen(false);
    window.setTimeout(() => scrollTo(id), 30);
  };

  return (
    <div className="site-shell">
      <header className={`topbar ${scrolled ? "topbar--scrolled" : ""}`}>
        <button className="brand" type="button" onClick={() => navigate("home")} aria-label="Back to home">
          <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663908287859/tywVFcDXopNSwfLL.png" alt="MS data signal monogram" />
          <span><b>MD.</b> Suffiullah</span>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, id]) => <button key={id} onClick={() => navigate(id)}>{label}</button>)}
        </nav>
        <a className="topbar-cta" href={links.email}>Let&apos;s talk <ArrowRight size={15} /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}>
        {navItems.map(([label, id]) => <button key={id} onClick={() => navigate(id)}>{label}<ChevronRight size={17} /></button>)}
        <div className="mobile-menu__social"><span>Find me on</span><SocialLinks /></div>
      </div>

      <main>
        <section className="hero" id="home">
          <img className="hero__visual" src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663908287859/PBnKiecyZrbyLgWF.png" alt="Abstract data signal visualization" />
          <div className="hero__shade" />
          <div className="hero__grid" />
          <div className="hero__content">
            <div className="hero__identity"><span className="hero__eyebrow"><CircleDotDashed size={14} /> Available for data analytics opportunities</span></div>
            <h1><span>MD.</span> Suffiullah</h1>
            <div className="hero__statement"><i /> <p>Turning data into insights,<br /><em>insights into decisions.</em></p></div>
            <p className="hero__copy">I am an MIS student at the University of Dhaka and an aspiring Data Analyst focused on data visualization, business intelligence, and turning complex information into clear, actionable insights.</p>
            <div className="hero__actions">
              <button className="button button--signal" onClick={() => navigate("projects")}>View my projects <ArrowRight size={17} /></button>
              <button className="button button--ghost" onClick={() => navigate("contact")}>Contact me</button>
            </div>
            <div className="hero__meta">
              <div className="hero__badges"><span>Power BI</span><span>Excel</span><span>SQL</span><span>Python</span><span>Data Visualization</span></div>
              <SocialLinks light />
            </div>
          </div>
          <div className="hero__dash" aria-hidden="true">
            <div className="hero__dash-top"><span>LIVE LEARNING SIGNAL</span><span className="pulse-dot" /></div>
            <div className="spark-chart"><svg viewBox="0 0 350 112" preserveAspectRatio="none"><path d="M0,89 C35,74 48,84 76,65 C104,46 113,67 141,50 C168,34 187,52 214,31 C244,8 268,33 290,20 C315,6 328,20 350,4" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M0,89 C35,74 48,84 76,65 C104,46 113,67 141,50 C168,34 187,52 214,31 C244,8 268,33 290,20 C315,6 328,20 350,4 L350,112 L0,112 Z" fill="url(#fill)" opacity=".33" /><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="currentColor" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs></svg></div>
            <div className="hero__dash-bottom"><span>Focused learning</span><strong>2026</strong></div>
          </div>
          <button className="hero__scroll" onClick={() => navigate("about")} aria-label="Scroll to About Me"><span>SCROLL TO EXPLORE</span><i /></button>
        </section>

        <section className="report-section about" id="about">
          <div className="report-layout">
            <SectionHeading number="01" eyebrow="Profile" title="About me" text="A structured path into data analytics." />
            <div className="about__body">
              <div className="about__quote"><span>“</span><p>I am building the practice of asking better questions of data—then expressing the answer clearly enough to support a decision.</p></div>
              <div className="about__copy"><p>I am a Management Information Systems student at the <strong>University of Dhaka</strong>, developing a career in data analytics and business intelligence. I am especially interested in dashboard development, data visualization, and the way well-organized information can improve business decision-making.</p><p>As a fresher, I am developing my skills through coursework, practical projects, self-learning, and regular hands-on work with analytical tools. I value clarity, curiosity, and a willingness to investigate before making assumptions.</p></div>
              <dl className="profile-grid">
                <div><dt>Role</dt><dd>Aspiring Data Analyst</dd></div><div><dt>Education</dt><dd>Management Information Systems</dd></div>
                <div><dt>University</dt><dd>University of Dhaka</dd></div><div><dt>Location</dt><dd>Bangladesh</dd></div>
                <div><dt>Focus</dt><dd>Analytics & Business Intelligence</dd></div><div><dt>Experience</dt><dd>Stock & Inventory Operations</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="report-section education-section" id="education">
          <div className="report-layout">
            <SectionHeading number="02" eyebrow="Academic base" title="Education" text="Academic context and focus areas." />
            <div className="education-card">
              <div className="education-card__stamp"><GraduationCap size={27} /><span>DU</span></div>
              <div className="education-card__content"><p className="card-label">University of Dhaka</p><h3>Bachelor&apos;s Degree in Management Information Systems <span>(MIS)</span></h3><div className="education-card__details"><span><CalendarDays size={15} /> Currently studying</span><span><MapPin size={15} /> Bangladesh</span></div></div>
              <div className="focus-areas"><p>Focus areas</p><div>{["Management Information Systems", "Data Analytics", "Business Intelligence", "Database Management", "Information Technology", "Business & Management"].map((area) => <span key={area}>{area}</span>)}</div></div>
            </div>
          </div>
        </section>

        <section className="report-section projects-section" id="projects">
          <div className="report-layout">
            <SectionHeading number="03" eyebrow="Selected work" title="Featured projects" text="Real-world data analytics case studies." />
            <div className="projects-list">
              {sortedProjects.map((project) => (
                <ProjectCard key={`${project.title}-${project.date}`} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section className="report-section skills-section" id="skills">
          <div className="report-layout">
            <SectionHeading number="04" eyebrow="Capabilities" title="Skills that support analysis" text="Tools and technical competencies." />
            <div className="skills-grid">{skillGroups.map(({ label, icon: Icon, skills }, index) => <article className="skill-card" key={label} style={{ "--order": index } as React.CSSProperties}><div className="skill-card__head"><span className="skill-card__icon"><Icon size={19} /></span><span>{label}</span></div><ul>{skills.map((skill) => <li key={skill}><CheckCircle2 size={14} />{skill}</li>)}</ul></article>)}</div>
          </div>
        </section>

        <section className="report-section experience-section" id="experience">
          <div className="report-layout">
            <SectionHeading number="05" eyebrow="Applied learning" title="Experience" text="Practical operational work." />
            <div className="experience-track">
              <div className="experience-track__line" />
              {sortedExperiences.map((exp) => (
                <article className="experience-card experience-card--current" key={`${exp.company}-${exp.date}`}>
                  <div className="experience-card__marker"><BriefcaseBusiness size={17} /></div>
                  <div className="experience-card__top">
                    <span>{exp.period}</span>
                    <span>{exp.location}</span>
                  </div>
                  <p className="card-label">{exp.company}</p>
                  <h3>{exp.role}</h3>
                  <p>{exp.summary}</p>
                  <ul>
                    {exp.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <div className="experience-card__skills">
                    {exp.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))}

              <article className="experience-template">
                <div className="experience-card__marker"><Activity size={17} /></div>
                <div>
                  <p className="card-label">Add an experience when available</p>
                  <h3>Future internship, academic, freelance, volunteer, or part-time role</h3>
                  <p>This structured card is ready for a role, organization, location, dates, description, responsibilities, skills used, and results.</p>
                </div>
                <div className="template-fields">
                  <span>Position / Role</span>
                  <span>Organization</span>
                  <span>Date range</span>
                  <span>Key result</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="toolbox-section" aria-labelledby="toolbox-heading">
          <div className="toolbox-section__inner"><div><p className="eyebrow">Technology stack</p><h2 id="toolbox-heading">My analytics<br /><em>toolbox.</em></h2></div><div className="toolbox-grid">{toolbox.map(([name, Icon]) => <div className="toolbox-item" key={name}><Icon size={23} /><span>{name}</span></div>)}</div></div>
        </section>

        <section className="report-section process-section" id="process">
          <div className="report-layout">
            <SectionHeading number="06" eyebrow="Working method" title="My data process" text="Moving from raw data to business decisions." />
            <div className="process-flow">{[["01", "Collect", "Gather relevant data from available sources."], ["02", "Clean", "Remove errors, duplicates, missing values, and inconsistencies."], ["03", "Analyze", "Explore the data and identify trends and patterns."], ["04", "Visualize", "Create dashboards and visualizations to communicate insights."], ["05", "Insights", "Turn analytical findings into meaningful business insights."]].map(([number, title, text], index) => <article key={number} className="process-step"><div className="process-step__top"><span>{number}</span>{index < 4 && <i />}</div><h3>{title}</h3><p>{text}</p></article>)}</div>
          </div>
        </section>

        <section className="report-section credentials-section" id="achievements">
          <div className="report-layout">
            <SectionHeading number="07" eyebrow="Record" title="Achievements" text="Certificates and milestones." />
            <div className="credentials-grid">
              {sortedCredentials.map((credential, index) => (
                <article className="credential-card" key={`${credential.name}-${index}`}>
                  <div className="credential-card__top"><Award size={20} /><span>{String(index + 1).padStart(2, "0")}</span></div>
                  <p className="card-label">{credential.provider} · {credential.year}</p>
                  <h3>{credential.name}</h3>
                  {credential.image && (
                    <img
                      src={credential.image}
                      alt={`${credential.name} certificate`}
                      style={{ width: "100%", borderRadius: "10px", margin: "12px 0", display: "block" }}
                    />
                  )}
                  <p style={{ whiteSpace: "pre-line" }}>{credential.text}</p>
                  {credential.verified ? (
                    <a href={credential.image ?? "#"} target="_blank" rel="noreferrer" className="placeholder-action">
                      View certificate <ExternalLink size={14} />
                    </a>
                  ) : (
                    <button type="button" onClick={() => toast.info("Development record", { description: "This learning focus will be replaced by a verified certificate or achievement link when the milestone is earned." })}>Roadmap note <ExternalLink size={14} /></button>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-section__inner"><div className="contact-section__lead"><p className="eyebrow eyebrow--light">Open to conversation</p><h2>Let&apos;s connect<br />around <em>data.</em></h2><p>I&apos;m always interested in learning, collaborating, and connecting with people in the data and technology community.</p></div><div className="contact-links"><a href={links.linkedin} target="_blank" rel="noreferrer"><span><Linkedin size={19} /> LinkedIn</span><strong>Connect on LinkedIn</strong><ArrowRight size={18} /></a><a href={links.github} target="_blank" rel="noreferrer"><span><Github size={19} /> GitHub</span><strong>Visit my GitHub</strong><ArrowRight size={18} /></a><a href={links.email}><span><Mail size={19} /> Email</span><strong>suffiullah2233@gmail.com</strong><ArrowRight size={18} /></a></div></div>
        </section>
      </main>

      <footer className="footer"><div className="footer__identity"><img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663908287859/tywVFcDXopNSwfLL.png" alt="" /><div><strong>MD. Suffiullah</strong><span>Aspiring Data Analyst · MIS Student at University of Dhaka</span></div></div><SocialLinks /><p>© 2026 MD. Suffiullah. All Rights Reserved.</p></footer>
    </div>
  );
}
