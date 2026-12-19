// English content lives here so future translations can use the same structure.
// Add only confirmed contact details. Empty fields never produce placeholder links.
export const profile = {
  name: "Uthman Salama",
  headline: ["I run programmes and", "build the systems behind them."],
  introduction:
    "At Tech2Peace, from 2021 to 2026, I ran residential seminars and alumni programmes, and built the Airtable workspace that held them together.",
  availability: "Open to remote roles",
  // Profile-backed figures from Tech2Peace (2021–2026); keep the qualifiers ("about", "contributed").
  impact: [
    { figure: "20+", label: "residential seminars for 24–32 participants" },
    { figure: "About 40", label: "alumni events a year" },
    { figure: "10,000+", label: "records and 700+ alumni in one Airtable workspace" },
    { figure: "EUR 60,000+", label: "in secured funding I contributed to with the CEO" },
  ],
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
  // Short labelled lines on the card face, e.g. Problem, System, Result.
  points?: { label: string; text: string }[];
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
    "The Airtable workspace I built and maintained alone at Tech2Peace: about a dozen databases, 10,000+ records and 700+ alumni.",
  points: [
    { label: "Problem", text: "Records sat in Excel files and Google Drive folders." },
    { label: "System", text: "About a dozen linked Airtable databases, built and kept current alone." },
    { label: "Result", text: "Finding a record went from 1–2 hours in the drive to a few seconds." },
  ],
  technology: ["Airtable", "Fillout", "Zite"],
  context: "Tech2Peace · 2021–2026",
  sections: [
    {
      heading: "The problem",
      text: "Tech2Peace’s information lived in Excel files and Google Drive folders. Finding an alumnus, an expense or a follow-up meant searching several places.",
    },
    {
      heading: "What I built",
      text: "I built the whole Tech2Peace Airtable workspace myself, from scratch. It grew to about a dozen databases, including a fundraising CRM, budget and expenses, the recruitment process and an applicants database. Others covered mentors, scholarships, survey data and equipment tracking. Together they held 10,000+ records and 700+ alumni.",
    },
    {
      heading: "How it worked",
      text: "I maintained the workspace on my own and kept it updated for regular use. Linked tables connected alumni, mentors, expenses and recruitment. Automations replaced repeated manual steps, such as sending individual emails. Zite and Fillout tools, which I built by prompting AI, sat on top for contracts, fundraising, event registration and feedback dashboards. The workspace also held a compliance tracker, vendor management, a project management workspace and a business roadmap.",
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
  points: [
    { label: "Problem", text: "150–180 applications a round in one colour-coded Excel sheet." },
    { label: "System", text: "Fillout forms into Airtable, where key statuses send the next email or invite." },
    { label: "Result", text: "One record per applicant, shared by reviewers and easy to re-use." },
  ],
  technology: ["Airtable", "Fillout", "Gmail", "Google Calendar"],
  context: "Tech2Peace · 2021–2026",
  sections: [
    {
      heading: "The problem",
      text: "Each recruitment round brought roughly 150–180 applications for 20–32 places. Applicants lived in one Excel sheet, colour-coded by status. Fields did not always match, so duplicates were hard to spot, and typos made it worse. One wrong move could shift rows or columns and put John’s details into Max’s record.",
    },
    {
      heading: "What I built",
      text: "Fillout application forms connected to Airtable. Reviewers and interviewers assessed applicants in one shared record. I added statuses to every applicant record, and the statuses drove the next step.",
    },
    {
      heading: "How a status moved an applicant",
      list: [
        "A new application created a record with the status Needs to Book an Interview, which sent an email with a scheduling link.",
        "Booking set the status to Meeting Booked, sent a Google Calendar invite to the recruiter and the applicant, and emailed the recruiter the answers.",
        "Interviews took about 40–45 minutes and were scored in the applicant’s record.",
        "After the interview the recruiter set the status, for example Pre-Approved or Didn’t Show Up. Pre-Approved sent the commitment form for e-signature.",
      ],
      ordered: true,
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

export const programmeProject: Project = {
  id: "programmes",
  title: "Running residential seminars and alumni programmes",
  category: "Operations case study",
  status: "Case study",
  description:
    "Recruitment, travel, venues, staff, budgets and reports for 20+ residential seminars and about 40 alumni events a year.",
  points: [
    { label: "Scope", text: "20+ seminars for 24–32 participants, about 10 staff each." },
    { label: "Role", text: "Seminar manager, logistics manager or technical instructor, by event." },
    { label: "Result", text: "A six-month programme delivered in four months after funding arrived late." },
  ],
  technology: ["Airtable", "Google Workspace", "Excel"],
  context: "Tech2Peace · 2021–2026",
  sections: [
    {
      heading: "The work",
      text: "I coordinated 20+ residential seminars for 24–32 participants and about 40 alumni events a year, usually for 20–30 people. Depending on the event, I was the seminar manager, the logistics manager or a technical instructor.",
    },
    {
      heading: "Logistics and people",
      text: "Each seminar meant recruitment, venues, accommodation, flights and train tickets, and about 10 staff. I coordinated 3–4 technical instructors per seminar, taught workshops and led 24-hour hackathons, from recruiting mentors to coaching team pitches.",
    },
    {
      heading: "Budgets and reporting",
      text: "I prepared budget breakdowns within approved spending limits, about USD 70,000 each for some seminars, and consolidated USD, EUR and ILS budgets across funders. I prepared the annual financial reports for Dutch-government funding and matched receipts against payments. With the CEO, I worked on grant proposals, contributing to more than EUR 60,000 in secured funding, and on donor reports.",
    },
    {
      heading: "A tight deadline",
      text: "When funding arrived late, I was part of a three-person team with four months for a six-month programme. We held check-ins every other day, recruited for the next seminar at the same time, and delivered the promised events within the window and the expected budget.",
    },
  ],
};

export const makeProject: Project = {
  id: "make",
  title: "Duplicate-proof applications: Fillout, Airtable and Make",
  category: "Automation demo",
  status: "Small demo",
  description:
    "Every new application is checked against the existing records, and a repeat applicant updates their record instead of creating a second one.",
  technology: ["Fillout", "Airtable", "Make"],
  context: "Small demo · Built with AI assistance",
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
    "Validated CSV import with a format guide and downloadable example",
    "Two rating questions with track and format filters",
    "Response counts, distributions, and means",
    "One CSV import for ratings and optional written feedback, with expandable source-linked findings",
    "Downloadable feedback reports and live AI analysis through Cloudflare Workers AI",
  ],
  contribution:
    "I defined the feedback workflow and refined it through testing: one dataset for charts and written comments, fewer controls, and expandable findings beside their source responses. AI coding assistance supported implementation and checks. I’m learning to explain and maintain the work.",
  technology: ["React", "TypeScript", "Cloudflare Workers AI", "CSV"],
  decisions:
    "Charts and written feedback share one CSV dataset and the same filters. Data stays in the tab, and missing ratings are left out of averages. An AI request sends only approved, anonymised comments to Cloudflare Workers AI.",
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


// Where I can help: each line restates a case study above; no new claims.
export const helpAreas = [
  { title: "Airtable systems", text: "Linked bases, interfaces and automations that replace scattered spreadsheets.", projectId: "airtable" },
  { title: "Recruitment and intake", text: "Application forms connected to Airtable, with statuses that trigger the next email or invite.", projectId: "recruitment" },
  { title: "Programme and event operations", text: "Seminars, alumni events, travel, budgets and donor reports.", projectId: "programmes" },
];

// The status flow from the recruitment case study, shown in the hero with a fictional applicant.
export const statusFlow = [
  { status: "Needs to Book an Interview", next: "An email goes out with a scheduling link." },
  { status: "Meeting Booked", next: "A calendar invite goes to the recruiter and the applicant, and the recruiter gets the answers." },
  { status: "Pre-Approved", next: "The commitment form is sent for e-signature." },
];

// The same tools as before, grouped by how well I know them. Make and Zapier stay "beginner".
export const toolGroups = [
  { label: "Core", tools: ["Airtable", "Fillout", "Google Workspace", "Excel"] },
  { label: "Working knowledge", tools: ["Zite", "HubSpot CRM (basics)", "Canva", "Meta Business Suite", "Mailchimp", "WordPress / Elementor", "Outlook", "Word", "PowerPoint", "Zoom", "Discord"] },
  { label: "Beginner", tools: ["Make", "Zapier"] },
];
