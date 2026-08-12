/**
 * Every piece of copy and data on this site lives in src/content/.
 * Nothing here is generated at request time. Edit a value, save, and the
 * page reflects it. This file holds identity, positioning, skills and CV data.
 */

export const site = {
  name: "Boornima S P",
  /** Used in <title> and the resume header. Recruiters and ATS search for
   *  literal job titles, so the plain words appear here verbatim. */
  jobTitle: "Front-End Developer / Full-Stack Developer",
  /** The positioning line. Front-end first, because that is where the
   *  strongest evidence is, while staying honest about the back-end work. */
  headline: "Front-end focused. Three full-stack apps shipped.",
  subhead:
    "React and JavaScript on the front end; Flask, Express, and Rails behind it.",
  intro:
    "All three are deployed, and each one is written up below as a case study. One of them is a React and Express directory that resolves search and pagination on the server rather than in the browser. Before that I spent four months in a Ruby on Rails codebase at DaySpring Technologies, and a summer building responsive interfaces from Figma handoffs. I am looking for my first full-time front-end or full-stack role.",
  availability: "Available for full-time roles",
  location: "India",
  url: "https://boornima.onslate.in",
  email: "boornimavarna@gmail.com",
  /** Phone deliberately stays off the public site to avoid scraping.
   *  It is on the resume, where the audience is already qualified. */
  phone: "+91 93450 36648",
  github: "https://github.com/boornimavar",
  githubHandle: "github.com/boornimavar",
  linkedin: "https://www.linkedin.com/in/boornimasp/",
  linkedinHandle: "linkedin.com/in/boornimasp",
  resumePath: "/Boornima_SP_Frontend_Developer.pdf",
  /** Set this to the public repo for this site and the footer will link to it.
   *  Left empty deliberately: the only repo at github.com/boornimavar/portfolio
   *  is the old single-file HTML site, and linking to that from a line that says
   *  "built with Next.js and TypeScript" would read as careless. */
  sourceRepo: "",
  metaDescription:
    "Boornima S P, front-end and full-stack developer. React, JavaScript, Flask, Express and Rails. Computer Science graduate with three development internships, looking for a first full-time role. Case studies on three shipped applications.",
};

/** The 15-second version, sitting beside the hero copy. A recruiter scanning
 *  for degree, graduation year and role fit should not have to scroll for it. */
export const quickFacts: { label: string; value: string }[] = [
  { label: "Looking for", value: "Junior front-end or full-stack, full-time" },
  { label: "Degree", value: "B.E. Computer Science, 2025" },
  { label: "Experience", value: "3 internships: Rails, Python, front-end" },
  { label: "Strongest in", value: "React, JavaScript, Flask" },
  { label: "Based in", value: "Tamil Nadu, India" },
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
    company: "DaySpring Technologies",
    title: "Software Developer Intern",
    location: "Bengaluru, India",
    start: "Jan 2026",
    end: "Apr 2026",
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
    start: "Mar 2025",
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
    end: "Jun 2024",
    bullets: [
      "Built responsive pages from Figma designs with HTML, CSS, Bootstrap and JavaScript, matching the spacing and type scale in the handoff rather than approximating it.",
      "Tracked down cross-browser layout inconsistencies and tightened behaviour at small viewport sizes.",
      "Iterated on mentor feedback through review cycles.",
    ],
    stack: ["HTML", "CSS", "Bootstrap", "JavaScript", "Figma"],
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
      "JavaScript",
      "React",
      "HTML",
      "CSS",
      "Python",
      "Flask",
      "Git",
      "REST APIs",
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
