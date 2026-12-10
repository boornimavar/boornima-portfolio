/**
 * Every piece of copy and data on this site lives in src/content/.
 * Nothing here is generated at request time. Edit a value, save, and the
 * page reflects it. This file holds identity, positioning, skills and CV data.
 */

export const site = {
  name: "Boornima S P",
  /** Used in <title> and the resume header. Recruiters and ATS search for
   *  literal job titles, so the plain words appear here verbatim. */
  jobTitle: "Software Engineer / Full-Stack Developer",
  /** The positioning line: what I do now, matching the resume headline. */
  headline: "Software engineer. Web apps, automation and integrations.",
  subhead:
    "Python, JavaScript and React, with Flask, Express and Rails behind them.",
  intro:
    "I am a Software Engineer at BigBoost AI, a performance marketing and AI agency in Chennai. There I built Creative Lens, an ad research tool that ranks Meta ads by design quality with the AI running in the browser, connected a client's Shopify store to WhatsApp, and automate work for the marketing and social media teams. Before that: Ruby on Rails at DaySpring Technologies, Python automation at Matt Engineering, front-end work from Figma at Feathers, and freelance web and chatbot work for ClusterCircle. Each project below is written up as a case study.",
  availability: "Open to new roles",
  location: "Chennai, India",
  url: "https://boornima-portfolio.vercel.app",
  email: "boornimavarna@gmail.com",
  /** Phone deliberately stays off the public site to avoid scraping.
   *  It is on the resume, where the audience is already qualified. */
  phone: "+91 93450 36648",
  github: "https://github.com/boornimavar",
  githubHandle: "github.com/boornimavar",
  linkedin: "https://www.linkedin.com/in/boornimasp/",
  linkedinHandle: "linkedin.com/in/boornimasp",
  resumePath: "/Boornima_SP_Software_Engineer.pdf",
  /** The public repo for this site; the footer links to it. */
  sourceRepo: "https://github.com/boornimavar/boornima-portfolio",
  metaDescription:
    "Boornima S P, Software Engineer at BigBoost AI. Web apps, automation and integrations with Python, JavaScript, React, Flask, Express and Rails. Case studies on five projects, including Creative Lens, an in-browser AI tool that ranks Meta ads by design quality.",
};

/** The 15-second version, sitting beside the hero copy. A recruiter scanning
 *  for degree, graduation year and role fit should not have to scroll for it. */
export const quickFacts: { label: string; value: string }[] = [
  { label: "Now", value: "Software Engineer, BigBoost AI" },
  { label: "Looking for", value: "Software Engineer or full-stack roles" },
  { label: "Degree", value: "B.E. Computer Science, 2025" },
  { label: "Experience", value: "1 full-time role, 3 internships, freelance" },
  { label: "Strongest in", value: "Python, JavaScript, React, automation" },
  { label: "Based in", value: "Chennai, India" },
];

/** Three principles, one line of evidence each, each linked to the case study
 *  that proves it. This is the section that shows judgment rather than syntax. */
export const principles: {
  title: string;
  body: string;
  proof: { label: string; slug: string };
}[] = [
  {
    title: "Decide where the work happens before writing it",
    body: "Search and pagination in the user directory resolve on the server, so the browser holds ten records instead of every record. The same feature written in the client looks identical at 120 rows and falls over at 120,000.",
    proof: { label: "Searchable User Directory", slug: "user-directory" },
  },
  {
    title: "Prefer an invariant to a check",
    body: "Wishlist Santa makes “one reserver per gift” a unique constraint in the schema rather than an if-statement that two concurrent requests can both pass. The database rejects the second write. An if-statement can let both through.",
    proof: { label: "Wishlist Santa", slug: "wishlist-santa" },
  },
  {
    title: "Choose storage by access pattern, not by preference",
    body: "Workout Tracker uses a Google Sheet as its datastore because the person logging workouts should own the file and be able to chart it. The case study is honest about exactly where that choice stops working.",
    proof: { label: "Workout Tracker", slug: "workout-tracker" },
  },
];

export type Role = {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  /** Site bullets: contribution-led. */
  bullets: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "BigBoost AI Private Limited",
    title: "Software Engineer",
    location: "Chennai, India",
    start: "Aug 2026",
    end: "Present",
    bullets: [
      "Built Creative Lens, a web app and Chrome extension that collects Meta Ad Library creatives and ranks them by design quality, grouping similar designs with CLIP embeddings, OCR and perceptual hashing across 10,000+ images.",
      "Automated workflows for the marketing and social media teams in Python, integrating Zoho Projects with Slack through webhooks for task updates and notifications.",
      "Integrated WhatsApp with a client's Shopify store using DelightChat, configuring automated messages for abandoned carts, order confirmations, payments and shipping updates.",
    ],
    stack: ["Python", "JavaScript", "Chrome Extensions", "CLIP", "Tesseract OCR", "Webhooks", "Shopify"],
  },
  {
    company: "DaySpring Technologies",
    title: "Software Developer Intern",
    location: "Bengaluru, India",
    start: "Jan 2026",
    end: "Jul 2026",
    bullets: [
      "Worked in a Ruby on Rails codebase across the full MVC path, writing ActiveRecord models, migrations, controllers and views for internal web application features.",
      "Wrote CRUD functionality against PostgreSQL and MySQL, including the migrations needed to change schemas without dropping existing rows.",
      "Reproduced and debugged issues raised during development, then verified the fix before handing work back for review.",
      "Worked in a Git and GitHub branch-and-review flow, and supported deployments of project updates.",
      "Kept a public week-by-week log of the Ruby and Rails concepts I was learning, so the reasoning behind my code was reviewable and not just the code itself.",
    ],
    stack: ["Ruby on Rails", "ActiveRecord", "PostgreSQL", "MySQL", "Git"],
  },
  {
    company: "Matt Engineering Solutions",
    title: "Python Developer Intern",
    location: "Vadasery, India",
    start: "Feb 2025",
    end: "May 2025",
    bullets: [
      "Wrote Python scripts that automated repetitive data tasks, pulling from REST APIs and local files and reshaping the output for downstream use.",
      "Built Flask applications with multiple routes and server-rendered dynamic content.",
      "Refactored procedural scripts into classes so shared logic was reused across jobs instead of copy-pasted per task.",
      "Used Git and GitHub to manage code versions and project updates.",
    ],
    stack: ["Python", "Flask", "REST APIs", "Git"],
  },
  {
    company: "Feathers Softwares",
    title: "Front-End Developer Intern",
    location: "Nagercoil, India",
    start: "May 2024",
    end: "Aug 2024",
    bullets: [
      "Built responsive pages from Figma designs with HTML, CSS, Bootstrap and JavaScript, matching the spacing and type scale in the handoff rather than approximating it.",
      "Tracked down cross-browser layout inconsistencies and tightened behaviour at small viewport sizes.",
      "Iterated on mentor feedback through review cycles.",
    ],
    stack: ["HTML", "CSS", "Bootstrap", "JavaScript", "Figma"],
  },
  {
    company: "ClusterCircle",
    title: "Freelance Web Developer & Digital Marketing Specialist",
    location: "Coimbatore, India",
    start: "Sep 2024",
    end: "Dec 2025",
    bullets: [
      "Built website features and automated chatbot workflows that answer customer enquiries instantly and keep leads engaged.",
      "Ran organic social media on Instagram, LinkedIn and Medium, contributing to a 40% increase in inbound leads.",
    ],
    stack: ["Chatbots", "Websites", "Instagram", "LinkedIn", "Medium"],
  },
];

export const education = [
  {
    institution: "University College of Engineering, Nagercoil",
    credential: "B.E. Computer Science and Engineering",
    detail: "CGPA 7.8 / 10",
    location: "Nagercoil, India",
    start: "2021",
    end: "2025",
  },
  {
    institution: "Sri Ramji Matriculation School",
    credential: "Higher Secondary Certificate",
    detail: "93.6%",
    location: "Ganapathipuram, India",
    start: "2020",
    end: "2021",
  },
];

/** Grouped by honest depth rather than displayed as a wall of logos.
 *  A recruiter can tell the difference between "I have used this" and
 *  "I reach for this without thinking", and so can an interviewer. */
export const skills: { label: string; note: string; items: string[] }[] = [
  {
    label: "Reach for daily",
    note: "Comfortable building features unaided",
    items: [
      "Python",
      "JavaScript",
      "React",
      "HTML",
      "CSS",
      "Flask",
      "Git",
      "REST APIs",
      "Web scraping",
      "Automation",
    ],
  },
  {
    label: "Shipped with",
    note: "Used to build and deploy something real",
    items: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "SQLAlchemy",
      "SQLite",
      "PostgreSQL",
      "MySQL",
      "Ruby on Rails",
      "Vite",
      "Tailwind CSS",
      "Vercel",
      "Render",
      "Chrome extensions",
      "Webhooks",
      "Shopify",
      "CLIP",
      "Tesseract OCR",
    ],
  },
  {
    label: "Learning now",
    note: "This site is built with all three",
    items: ["TypeScript", "Next.js", "Web accessibility"],
  },
];

export const certifications = [
  {
    name: "100 Days of Code: The Complete Python Pro Bootcamp",
    issuer: "Dr. Angela Yu",
  },
  { name: "The Complete JavaScript Course", issuer: "Jonas Schmedtmann" },
  { name: "LLM Course", issuer: "Hugging Face" },
];
