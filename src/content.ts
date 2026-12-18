// English content lives here so future translations can use the same structure.
// Add only confirmed contact details. Empty fields never produce placeholder links.
export const profile = {
  name: "Uthman Salama",
  headline: ["Programmes.", "Systems.", "Made useful."],
  introduction:
    "I coordinate programmes and build the Airtable systems that keep them running.",
  availability: "Open to remote roles",
  email: "uthmansalama@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/uthman-s-7aa804304/",
  githubUrl: "https://github.com/uthmans",
  cvUrl: "Uthman_Salama_CV_Master_2026.pdf",
};

export type Section = { heading: string; text?: string; list?: string[]; ordered?: boolean };

export type Project = {
  id: string;
  title: string;
  category: string;
  status: "Working demo" | "Small demo" | "Case study";
  description: string;
  technology: string[];
  // Case studies and the Make demo use their own headings; the other demos use the fixed fields below.
  sections?: Section[];
  problem?: string;
  audience?: string;
  features?: string[];
  contribution?: string;
  decisions?: string;
  result?: string;
  walkthrough?: string[];
  verification?: string[];
  demoUrl?: string;
  demoLabel?: string;
  sourceUrl?: string;
  // One line under the title, e.g. where the work happened or that it is a demo.
  context?: string;
  // Shown under the context line, e.g. a note about screenshots or a video.
  media?: string;
  // Screenshots in public/; the first one also previews the project on its card.
  images?: { src: string; alt: string; caption: string; width: number; height: number }[];
};

// Case studies from the 2026-12-18 draft. Tech2Peace sentences stay in the past tense (role ended September 2026).
export const airtableProject: Project = {
  id: "airtable",
  title: "One Airtable system for a whole organisation",
  category: "Operations case study",
  status: "Case study",
  description:
    "An organisation-wide Airtable database I built from scratch at Tech2Peace. It held 10,000+ records and 700+ alumni.",
  technology: ["Airtable", "Fillout", "Zite"],
  context: "Tech2Peace · 2021–2026",
  sections: [
    {
      heading: "The problem",
      text: "Tech2Peace’s information lived in Excel files and Google Drive folders. Finding an alumnus, an expense or a follow-up meant searching several places.",
    },
    {
      heading: "What I built",
      text: "On my own and from scratch, I built the organisation-wide Airtable database. It linked applicants, events, projects, mentors, fundraising, expenses and follow-ups. It held 10,000+ records and 700+ alumni.",
    },
    {
      heading: "How it worked",
      text: "Tables for alumni, mentors, expenses and recruitment were connected. Automations replaced repeated manual steps, such as sending individual emails. Zite and Fillout tools sat on top for contracts, fundraising, event registration and feedback dashboards.",
    },
    {
      heading: "Result",
      text: "Finding information in the shared drive used to take 1–2 hours. In the Airtable database it took a few seconds. Saving new information was just as quick, because everything was recorded in one place.",
    },
    { heading: "Tools", text: "Airtable (bases, interfaces, automations), Fillout, Zite." },
  ],
};

export const recruitmentProject: Project = {
  id: "recruitment",
  title: "From a colour-coded spreadsheet to a recruitment pipeline",
  category: "Operations case study",
  status: "Case study",
  description:
    "Fillout application forms connected to Airtable, with one shared record and a status for every applicant.",
  technology: ["Airtable", "Fillout"],
  context: "Tech2Peace · 2021–2026",
  sections: [
    {
      heading: "The problem",
      text: "Applicants lived in one Excel sheet, colour-coded by status. Fields did not always match, so duplicates were hard to spot, and typos made it worse. One wrong move could shift rows or columns and put John’s details into Max’s record.",
    },
    {
      heading: "What I built",
      text: "Fillout application forms connected to Airtable. Reviewers and interviewers assessed applicants in one shared record. Fillout forms and a calendar handled interview scheduling and captured interview notes. I added statuses to every applicant record, for example: booked an interview, did not show up.",
    },
    {
      heading: "Result",
      list: [
        "Cleaner data: one record per applicant, so duplicates and mismatched fields were easy to catch, and records could no longer slip out of line.",
        "Easier screening: reviewers saw the same structured record for every applicant.",
        "Easier re-use: status history let us see who had booked an interview and not shown up, and bring suitable applicants back for later programmes.",
      ],
    },
  ],
};

// The 60-second screen recording can be added later with `media` (or as a video).
export const makeProject: Project = {
  id: "make",
  title: "Duplicate-proof applications: Fillout, Airtable and Make",
  category: "Automation demo",
  status: "Small demo",
  description:
    "Every new application is checked against the existing records, and a repeat applicant updates their record instead of creating a second one.",
  technology: ["Fillout", "Airtable", "Make"],
  context: "Small demo · Built with AI assistance (Claude Code)",
  images: [
    {
      src: "media/make-demo/make-scenario.png",
      caption: "The Make scenario",
      alt: "Make scenario “Integration Airtable, Email”. A Fillout Forms trigger feeds an Airtable lookup and an “Applicant Outcome” router. The “No duplicate found” route sends a new-applicant email. The “Duplicate found” route updates the applicant, sends an existing-applicant email and deletes the extra Airtable record.",
      width: 1350,
      height: 420,
    },
    {
      src: "media/make-demo/fillout-form.png",
      caption: "The Fillout form",
      alt: "The demo Fillout application form as a visitor sees it, with empty Name, Email and Interest fields and a Submit button.",
      width: 760,
      height: 470,
    },
    {
      src: "media/make-demo/airtable-table.png",
      caption: "The Airtable table after testing",
      alt: "Airtable table “Make Demo - Applicants” with Name, Email, Interest, Status and Submitted at columns. Two demo applicants, one row each, both with the status “New Booked”.",
      width: 1034,
      height: 264,
    },
    {
      src: "media/make-demo/airtable-status-field.png",
      caption: "The Status field and its default",
      alt: "Settings for the Status single-select field in Airtable, with the options New Booked, No-show and Completed. The default value is New Booked.",
      width: 590,
      height: 532,
    },
    {
      src: "media/make-demo/make-router-filters.png",
      caption: "The two route filters",
      alt: "The two router filters in Make side by side. “No duplicate found” passes when the number of matching Airtable records equals 1. “Duplicate found” passes when it is greater than 1.",
      width: 920,
      height: 580,
    },
  ],
  sections: [
    {
      heading: "The idea",
      text: "In my recruitment work at Tech2Peace, the old Excel sheet made duplicates hard to spot. Fields did not always match, typos crept in, and one wrong move could shift rows. This small demo shows the same fix in a form anyone can see: every new application is checked against the existing records, and a repeat applicant updates their record instead of creating a second one.",
    },
    {
      heading: "How it works",
      ordered: true,
      list: [
        "A person submits a Fillout application form (name, email, interest).",
        "Fillout saves the entry in an Airtable table. New records start with the status “New Booked” (a default set on the Status field).",
        "Make picks up the submission and asks Airtable whether that email already exists. The check ignores upper and lower case, so Max@x.com and max@x.com count as the same person.",
        "New applicant: Make sends a confirmation email.",
        "Repeat applicant: Make updates the original record with the latest details, deletes the extra row the form just created, and sends a “we already have your application” email.",
      ],
    },
    {
      heading: "What I tested",
      text: "Three submissions on demo data. The table ended with exactly one row per person.",
      list: [
        "A new applicant: one record created, confirmation email sent.",
        "The same email in a different case: the original record updated, the extra row removed, a different email sent.",
        "A second new applicant: a second record created.",
      ],
    },
    {
      heading: "What I learned",
      text: "My first version assumed Make would create the record, but Fillout had already created it, so every applicant looked like a duplicate of themselves. I found this by testing with a table I knew was empty, then moved the logic to count matches instead of creating a second row.",
    },
    {
      heading: "Tools",
      text: "Fillout, Airtable, Make (beginner level; this is a small demo, not a production system).",
    },
    {
      heading: "Limits, stated honestly",
      list: [
        "Demo data only, no real applicants.",
        "It depends on Fillout’s row being in Airtable by the time Make looks; a slow sync could misroute one submission.",
        "It handles one repeat per person; a production version would merge more than two records.",
      ],
    },
  ],
};

export const surveyProject: Project = {
  id: "survey",
  title: "Survey Insights Studio",
  category: "Feedback and programme-evaluation tool",
  status: "Working demo",
  description:
    "Turn survey responses into clear charts and AI feedback themes, with original comments beside each finding and downloadable reports.",
  problem:
    "Make a small survey easier to explore without hiding response counts or the effect of missing values.",
  audience:
    "People exploring feedback and learning to interpret survey results.",
  features: [
    "12 original fictional sample responses and a random fictional-data generator",
    "Validated CSV import with a format guide and downloadable example",
    "Two rating questions with track and format filters",
    "Response counts, distributions, and means",
    "Explicit missing-value rules and an unanswered state",
    "Filtered CSV download and a source-row table",
    "One CSV import for ratings and optional written feedback, with expandable source-linked findings",
    "Downloadable feedback reports and live AI analysis through Cloudflare Workers AI",
  ],
  contribution:
    "I defined the feedback workflow and refined it through testing: one dataset for charts and written comments, fewer controls, and expandable findings beside their source responses. AI coding assistance supported implementation and checks. I’m learning to explain and maintain the work.",
  technology: ["React", "TypeScript", "Cloudflare Workers AI", "CSV"],
  decisions:
    "A single CSV uses five required rating columns plus an optional feedback column. Charts and written feedback share the same dataset and filters. Data stays in the tab and resets on reload; download to keep it. Invalid files preserve the current dataset. Missing ratings are excluded from averages and percentages. The hand-written feedback example is fictional, not AI-generated. An AI request sends selected anonymised comments to Cloudflare Workers AI after consent, using its free daily allowance. Requests support at most 100 comments, with public-demo usage limits and no paid-provider fallback. Source-ID validation does not guarantee accurate interpretations. The application does not persist feedback on its server; provider processing terms apply. There is no login.",
  demoUrl: "survey/",
  demoLabel: "Try the live demo",
  context: "Demo with fictional data, not a tool used at Tech2Peace · Built with AI coding assistance",
  result:
    "A single dataset powers both the rating charts and written-feedback analysis. Visitors can check the original responses behind a finding and export the results for further review.",
  walkthrough: [
    "Use the fictional sample or generate a dataset with written comments.",
    "Change a filter and see the counts and charts update together.",
    "Review the consent notice, analyse the written feedback, then expand a theme to inspect its source comments.",
    "Download the filtered CSV or feedback report.",
  ],
  verification: [
    "Calculation checks cover missing ratings, response counts, distributions, and averages.",
    "Import and browser checks cover invalid CSV files, shared filters, generated comments, and report downloads.",
    "AI output is checked for structure and valid response IDs. Interpretations still need human review.",
  ],
};

export const hubProject: Project = {
  id: "hub",
  title: "Project Hub",
  category: "Project planning and tracking",
  status: "Working demo",
  description:
    "Turn a project brief into an editable AI project plan, then track projects, tasks and budgets in a browser-local workspace with downloadable backups.",
  problem:
    "Bring scattered project details and next steps into one view, while keeping budget and task calculations clear.",
  audience: "Anyone organising a small set of projects, budgets and next steps.",
  features: [
    "Three original fictional projects to explore",
    "Create, edit and delete projects with validated USD amounts",
    "Task checklists, project stages and due dates",
    "Search, stage and overdue filters with matching summary totals",
    "Browser-local saving, JSON backup and validated restore",
    "Empty states and explicit confirmation before replacing a workspace",
    "AI brief-to-plan drafts with editable tasks, clarification questions and potential risks",
    "Explicit review before adding a draft; budgets and deadlines are set manually",
  ],
  contribution:
    "I set the goals and chose a project workspace to demonstrate useful application workflows. The implementation and AI planning integration were built with AI coding assistance, including calculation, persistence, validation, and browser checks. I chose an editable review step before adding suggestions, with budgets and dates kept under the visitor’s control. I’m learning to explain and maintain the work.",
  technology: [
    "React",
    "TypeScript",
    "Cloudflare Workers AI",
    "Browser localStorage",
  ],
  decisions:
    "Starting projects and clients are fictional. The optional planner sends only the brief you approve to Cloudflare Workers AI, sharing the free-demo allowance with Survey Insights. AI suggestions require review and are not agreed scope or pricing. Nothing is added until you confirm; new projects start as Planned, with unchecked tasks and no spend. Leave dates blank if undecided; an unset budget is tracked as $0 until edited. Projects stay in this browser, with no accounts or multi-device sync. Download backups to keep a copy. Invalid backups preserve the workspace. Project stages and task completion are independent.",
  demoUrl: "hub/",
  demoLabel: "Try the Project Hub",
  context: "Demo with fictional data, not a tool used at Tech2Peace · Built with AI coding assistance",
  result:
    "A brief can become an editable starting plan, then a project with tasks and a budget in one workspace. Review stays with the visitor. This is a browser-local demo, not a shared team platform.",
  walkthrough: [
    "Explore the fictional sample projects and try the stage or overdue filters.",
    "Use the fictional bakery brief in the AI planner.",
    "Review and edit the proposed tasks, questions, and risks before adding the project.",
    "Set a budget or date yourself, complete a task, and download a workspace backup.",
  ],
  verification: [
    "Calculation and persistence checks cover budgets, spend, task progress, and browser-local saving.",
    "Backup validation protects the current workspace when an imported file is invalid.",
    "Planner checks cover invalid AI responses, editable draft limits, explicit review, and adding a project only after confirmation.",
  ],
};

export const experienceTools = [
  "Airtable",
  "Fillout",
  "Zite",
  "Google Workspace",
  "Excel",
  "Mailchimp",
  "WordPress / Elementor",
  "Microsoft 365",
  "Zoom",
  "Make · Zapier (beginner)",
];
