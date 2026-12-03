const CV_BASE = import.meta.env.BASE_URL;

export const CV_URL = `${CV_BASE}Parvathy_Krishnan_EU_CV.pdf`;
export const CV_DOCX_URL = `${CV_BASE}Parvathy_Krishnan_EU_CV.docx`;

export const CV_FORMATS = [
  {
    code: "eu",
    label: "EU CV",
    lang: "English",
    note: "EU-format, 2 pages",
    pdf: CV_URL,
    docx: CV_DOCX_URL,
  },
  {
    code: "de",
    label: "Lebenslauf",
    lang: "Deutsch",
    note: "Tabellarischer Lebenslauf",
    pdf: `${CV_BASE}Parvathy_Krishnan_Lebenslauf_DE.pdf`,
    docx: `${CV_BASE}Parvathy_Krishnan_Lebenslauf_DE.docx`,
  },
  {
    code: "fr",
    label: "CV Français",
    lang: "Français",
    note: "Format UE, 2 pages",
    pdf: `${CV_BASE}Parvathy_Krishnan_EU_CV_FR.pdf`,
    docx: `${CV_BASE}Parvathy_Krishnan_EU_CV_FR.docx`,
  },
  {
    code: "europass",
    label: "Europass",
    lang: "English",
    note: "Europass standard",
    pdf: `${CV_BASE}Parvathy_Krishnan_Europass_CV.pdf`,
    docx: `${CV_BASE}Parvathy_Krishnan_Europass_CV.docx`,
  },
];

export const availability = {
  base: "Chennai, India",
  relocation: "Open to relocation to the job location",
};

export const profile = {
  name: "Parvathy Krishnan",
  firstName: "Parvathy",
  lastName: "Krishnan",
  role: "Lead Software Development Engineer in Test",
  roleLong:
    "Lead SDET | Test Automation | Quality Engineering across web, mobile, API and performance",
  credentials: "B.E., M.B.A.",
  certification: "ISTQB® Certified Tester",
  location: "Chennai, India",
  website: "https://parvathy-krishnan.github.io/parvathy-krishnan-portfolio/",
  websiteDisplay: "parvathy-krishnan.github.io/parvathy-krishnan-portfolio",
  github: "https://github.com/Parvathy-Krishnan",
  linkedin: "https://www.linkedin.com/in/parvathykrish",
  email: "parvathyarulmuruga@gmail.com",
  phone: "+919791075101",
  phoneDisplay: "+91 97910 75101",
};

export const about =
  "I lead a team of seven quality engineers and build the quality layer that lets product teams ship with confidence — automation, performance, security and accessibility wired into delivery, not bolted on at the end.";

export const navLinks = [
  { id: "impact", label: "Impact" },
  { id: "profile", label: "Profile" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "awards", label: "Recognition" },
  { id: "ats", label: "ATS check" },
  { id: "contact", label: "Contact" },
];

export const metrics = [
  {
    value: 13,
    suffix: "+",
    label: "Years in quality engineering",
    note: "Continuous software testing and quality engineering experience since 2013.",
  },
  {
    value: 7,
    suffix: "+",
    label: "Years at Comcast",
    note: "Lead SDET on video platform, player SDK and commerce products since Sep 2019.",
  },
  {
    value: 7,
    suffix: "",
    label: "Engineers led",
    note: "3.5+ years leading a team of seven, with mentoring, code review and inter-team collaboration.",
  },
  {
    value: 2,
    suffix: "",
    label: "Olympic broadcasts",
    note: "Quality engineering for Tokyo 2021 and Beijing 2022 broadcasting.",
  },
];

export const domains = [
  "Video platform",
  "Commerce & payments",
  "CRM",
  "Healthcare",
  "Knowledge management",
];

export const atAGlance = [
  ["Tenure", "13+ years in quality engineering"],
  ["At Comcast", "Since Sep 2019"],
  ["Current role", "Lead SDET (E4)"],
  ["Team", "Leading 7 engineers"],
  ["Certification", "ISTQB® Certified Tester"],
  ["Coverage", "Web · mobile · API · performance"],
  ["Client work", "Singapore"],
  ["Relocation", "Willing to move to the job location"],
];

export const mandate = [
  ["Current role", "Lead SDET (E4), Comcast India Engineering Center"],
  ["Practice", "Test automation · quality engineering"],
  ["Team", "Leading 7 engineers · mentoring · inter-team collaboration"],
  ["Coverage", "Web, mobile, API, performance, security, accessibility"],
  ["Products", "Video platform · player SDK · commerce"],
  ["Client work", "On-site client delivery in Singapore"],
  ["Education", "B.E. · MBA, Technology Management"],
  ["Based", `${availability.base} · open to relocation`],
  ["Languages", "English C1 · Tamil (native) · German A1 in progress"],
];

export const experience = [
  {
    title: "Lead Software Development Engineer in Test (E4)",
    company: "Comcast India Engineering Center",
    dates: "Sep 2019 – Present",
    duration: "7+ years",
    status: "Current",
    location: "Chennai, India",
    products: ["Video platform", "Player Development Kit", "Commerce — payment gateway"],
    intro:
      "Lead quality engineering for products covering content broadcasting, streaming, advertising and payments, and lead a team of seven engineers.",
    bullets: [
      "Lead a team of seven engineers with 3.5+ years of mentoring, code review and inter-team collaboration across the quality practice.",
      "Lead test engineering across a video platform for content broadcasting, streaming and advertisement, the Player Development Kit and a commerce payment gateway.",
      "Own web and mobile automation using TestCafe, Appium and Selenium, structured with JUnit, TestNG and Jest and extended with Percy AI-assisted visual testing.",
      "Build API automation with Groovy, TestNG, Rest Assured and Postman, and explore APIs through Swagger, GraphQL Playground, APIDog, Data Client and manual browser-console checks.",
      "Cover functional, security, performance and accessibility testing — with JMeter and BlazeMeter for performance and ZAProxy plus manual audit for security — and support code deployment through the release pipeline.",
      "Operate CI/CD and cloud test environments with Jenkins, Concourse, TeamCity, Rundeck, Docker, Kubernetes and AWS, and manage source and artefacts in GitHub, GitLab, JFrog, Atlas, etWiki and Confluence.",
      "Use BrowserStack, virtual machines, AWS Device Farm, EC2 and real devices for cross-browser and mobile coverage.",
      "Investigate production behaviour with Charles Proxy, Splunk, Datadog, Grafana, Adobe SiteCatalyst and Google Analytics.",
      "Work in Agile teams with JIRA, GitHub and GitLab, contributing to debugging, quality metrics, reporting, code review and documentation.",
      "Support Tokyo 2021 and Beijing 2022 Olympic broadcasting through quality engineering.",
    ],
  },
  {
    title: "Senior Quality Engineer",
    company: "Sysvine Technologies",
    dates: "Mar 2017 – Aug 2019",
    duration: "2 yrs 6 mos",
    status: "",
    location: "Chennai, India",
    products: [
      "Knowledge Management System for chemical research",
      "Course Study Tracker",
      "Operator Qualification Management",
    ],
    intro:
      "Senior quality role across knowledge-management and qualification products, including client delivery in Singapore and mentoring within the team.",
    bullets: [
      "Worked at the client location in Singapore, testing knowledge management, course tracking and operator qualification systems.",
      "Built UI automation with Selenium, Appium and TestNG, and designed and executed functional, regression and integration test cases against Java-based web applications.",
      "Tested APIs and integrations, validated data with SQL, and supported CI/CD pipeline and deployment activities.",
      "Tracked defects in JIRA, managed test artefacts through GitHub and GitLab, and reported quality metrics to project stakeholders.",
      "Reviewed code, mentored team members and contributed to Agile ceremonies and release readiness.",
    ],
  },
  {
    title: "Software Test Engineer",
    company: "Teamwork Info Solutions",
    dates: "Aug 2013 – Mar 2017",
    duration: "3 yrs 7 mos",
    status: "",
    location: "Chennai, India",
    products: [
      "Customer Relationship Management (CRM) for multiple SMEs",
      "Healthcare Management System",
    ],
    intro:
      "Foundation years in software testing across CRM and healthcare products for small and mid-sized enterprises.",
    bullets: [
      "Tested a customer relationship management product used by multiple SMEs, and a healthcare management system.",
      "Built UI automation with Selenium and TestNG, and wrote and executed functional, regression and cross-browser test cases against web applications.",
      "Developed test cases and presented demos to end users.",
      "Logged, triaged and retested defects using BugNet, Redmine and VSTS, and validated data and reporting with SQL.",
      "Worked within Agile delivery teams, contributing to code review, documentation and release readiness.",
    ],
  },
];

export const earlierNote =
  "Quality engineering since 2013 — three organisations, one continuous through-line: making releases trustworthy.";

export const skillGroups = [
  {
    icon: "workflow",
    title: "Automation & frameworks",
    copy: "Web, mobile and API test automation built to survive product change.",
    tags: [
      "TestCafe",
      "Appium",
      "Selenium",
      "JUnit",
      "TestNG",
      "Jest",
      "Percy AI testing",
      "Rest Assured",
    ],
  },
  {
    icon: "code",
    title: "Languages & data",
    copy: "Enough code to build the checks, and enough SQL to interrogate the data behind them.",
    tags: [
      "Java",
      "JavaScript",
      "Groovy",
      "SQL",
      "Visual Studio Code",
      "Eclipse",
      "IntelliJ",
    ],
  },
  {
    icon: "cloud",
    title: "CI/CD, cloud & release",
    copy: "Automation wired into delivery, with source, artefacts and environments managed alongside the pipeline.",
    tags: [
      "Jenkins",
      "Concourse",
      "TeamCity",
      "Rundeck",
      "Docker",
      "Kubernetes",
      "AWS",
      "Code deployment",
      "GitHub",
      "GitLab",
      "JFrog",
      "Atlas",
      "etWiki",
      "Confluence",
    ],
  },
  {
    icon: "gauge",
    title: "Specialised testing",
    copy: "Beyond functional checks: API, performance, security, accessibility and visual quality.",
    tags: [
      "JMeter",
      "BlazeMeter",
      "Postman",
      "Swagger",
      "GraphQL Playground",
      "APIDog",
      "Data Client",
      "Manual browser console",
      "ZAProxy",
      "Accessibility",
      "Manual security audit",
    ],
  },
  {
    icon: "devices",
    title: "Browsers & devices",
    copy: "Confidence across the matrix — browsers, virtual machines, cloud device farms and real hardware.",
    tags: [
      "BrowserStack",
      "AWS Device Farm",
      "EC2",
      "Virtual machines",
      "Real devices",
      "Mobile testing",
    ],
  },
  {
    icon: "chart",
    title: "Observability & analytics",
    copy: "Read the logs, trace the request, and measure behaviour in production.",
    tags: [
      "Charles Proxy",
      "Splunk",
      "Datadog",
      "Grafana",
      "Adobe SiteCatalyst",
      "Google Analytics",
    ],
  },
];

export const waysOfWorking = {
  label: "Ways of working",
  items: [
    "Agile methodologies",
    "Debugging",
    "Quality metrics",
    "Reporting",
    "Code review",
    "Documentation",
    "Mentoring & team leadership",
    "Inter-team collaboration",
    "Leading projects",
  ],
  note:
    "A quality practice is only useful when it is legible: clear metrics, reviewed code, mentoring and documentation that lets the next person move faster.",
};

export const principles = [
  {
    number: "01",
    title: "Automate the repeatable",
    copy:
      "Regression, cross-browser and device coverage should not depend on someone remembering to run it. Automation is how a small team keeps a large surface honest.",
  },
  {
    number: "02",
    title: "Test the whole experience",
    copy:
      "Functional correctness is the baseline. Performance, security, accessibility and visual quality are part of whether a product is actually releasable.",
  },
  {
    number: "03",
    title: "Stay close to the release",
    copy:
      "Quality engineering works best inside delivery — in code review, in the pipeline and in the production signals — rather than as a gate at the end.",
  },
];

export const awards = [
  {
    label: "Olympic broadcasting",
    year: "2021",
    title: "Tokyo Olympics",
    copy: "Quality engineering for Tokyo 2021 broadcasting.",
  },
  {
    label: "Olympic broadcasting",
    year: "2022",
    title: "Beijing Olympics",
    copy: "Quality engineering for Beijing 2022 broadcasting.",
  },
  {
    label: "Innovation",
    year: "2019",
    title: "Ideator of the Year",
    copy: "Awarded at Comcast Labweek 2019 for creating the in-house app “Zowned”.",
  },
  {
    label: "Recognition",
    year: "",
    title: "Gem of the Year",
    copy: "Company-wide recognition for sustained contribution.",
  },
  {
    label: "Recognition",
    year: "",
    title: "Champ Award",
    copy: "Awarded for delivery impact and ownership.",
  },
  {
    label: "Recognition",
    year: "",
    title: "Award of Appreciation",
    copy: "Recognition for contribution to the team and its delivery.",
  },
  {
    label: "Recognition",
    year: "",
    title: "Extra Mile Recognition",
    copy: "Repeated recognition for going beyond the brief.",
  },
  {
    label: "Certification",
    year: "",
    title: "ISTQB® Certified Tester",
    copy: "Certified by the International Software Testing Qualifications Board.",
  },
];

export const education = {
  institution: "Anna University",
  degrees: [
    {
      degree: "MBA, Technology Management",
      meta: "2017 · Distance Education",
    },
    {
      degree: "B.E., Electronics and Communication Engineering",
      meta: "2013",
    },
  ],
};

export const languages = [
  { name: "English", level: "C1", note: "Full professional proficiency" },
  { name: "Tamil", level: "Native", note: "Mother tongue" },
  { name: "German", level: "A1", note: "Basic; certification in progress" },
];

export const qualityLoop = [
  {
    number: "01",
    title: "Understand",
    copy: "Read the product and the risk: what breaks, who it hurts, and what the release actually changes.",
  },
  {
    number: "02",
    title: "Automate",
    copy: "Build the checks that should run every time — functional, API, cross-browser and device coverage.",
  },
  {
    number: "03",
    title: "Push deeper",
    copy: "Add performance, security, accessibility and visual validation where the risk justifies it.",
  },
  {
    number: "04",
    title: "Feed it back",
    copy: "Report clearly, review the code, document the result, and make the next release easier than the last.",
  },
];
