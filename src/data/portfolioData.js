export const PROFILE = {
  name: "Jeevanantham R",
  firstName: "Jeevanantham",
  role: "Data Analyst",
  tagline: "Turning messy marketplace data into numbers finance teams can trust.",
  location: "Bengaluru, India",
  email: "Jeevanantham902529@gmail.com",
  phone: "+91 9363238173",
  github: "https://github.com/Jeeva902529",
  linkedin: "https://www.linkedin.com/in/jeevanantham-r-915514283",
  resume: "https://raw.githubusercontent.com/Jeeva902529/Resume-/main/resume.pdf",
  availability: "Open to Data Analyst Roles",
};

export const HIGHLIGHTS = [
  {
    value: "50,000+",
    label: "Daily Transactions Synced",
    detail: "Automated pipelines posting Amazon & Walmart settlements into NetSuite ERP",
  },
  {
    value: "30+",
    label: "Client Accounts Monitored",
    detail: "Real-time Target Plus & MySQL order sync health checks (5K–20K rows/day)",
  },
  {
    value: "4 Markets",
    label: "Shopee Multilingual ETL",
    detail: "Normalized SG, MY, TH & PH feeds with Python & Selenium FBA lookups",
  },
  {
    value: "8.01 CGPA",
    label: "B.E. Computer Science",
    detail: "Theni Kammavar Sangam College of Technology (2021–2025)",
  },
];

export const PIPELINE_STAGES = [
  {
    step: "01",
    title: "Marketplace Feeds",
    subtitle: "Amazon · Walmart · Target+ · Shopee",
    detail: "Ingests raw CSV, Excel, and REST API order/settlement feeds across global channels.",
  },
  {
    step: "02",
    title: "ETL & Normalization",
    subtitle: "Python · Pandas · PhpSpreadsheet",
    detail: "Cleans headers, normalizes multilingual SKUs, and validates tracking & lot data.",
  },
  {
    step: "03",
    title: "SQL Reconciliation",
    subtitle: "MySQL · MariaDB · Stored Procs",
    detail: "Runs transactional staging checks to catch missing orders & variances > $0.01.",
  },
  {
    step: "04",
    title: "NetSuite ERP & BI",
    subtitle: "NetSuite CSV · Power BI · DAX",
    detail: "Outputs audit-ready Invoices/Credit Memos and interactive executive dashboards.",
  },
];

export const PROJECTS = [
  {
    id: "walmart-netsuite",
    category: "ERP & ETL",
    title: "Walmart vs. NetSuite Reconciliation Suite",
    badge: "Flagship · PHP 8 & MySQL",
    summary:
      "Automated marketplace-to-ERP reconciliation on a 28-table, 9-stored-procedure MySQL schema with transactional PDO batch inserts and 3-way discrepancy checks.",
    metrics: ["28 Tables · 9 Stored Procs", "3-Way Variance (> $0.01)", "WFS & Seller CSV Export"],
    stack: ["PHP 8", "MySQL", "Stored Procedures", "PhpSpreadsheet", "PDO"],
    image:
      "https://raw.githubusercontent.com/Jeeva902529/walmart-netsuite-reconciliation/main/docs/screenshots/reconciliation-dashboard.png",
    repoUrl: "https://github.com/Jeeva902529/walmart-netsuite-reconciliation",
    liveUrl: null,
  },
  {
    id: "target-sync",
    category: "ERP & ETL",
    title: "LIVE Target Plus Order Sync Monitor",
    badge: "Real-Time · Python & REST API",
    summary:
      "Multi-tenant monitor executing dynamic UNION ALL queries across storefront MySQL schemas and polling the Target Plus Seller Orders REST API to flag sync mismatches.",
    metrics: ["30+ Client Accounts", "DB vs. API Status Mapping", "Auto-Refreshing UI"],
    stack: ["Python", "MySQL", "REST API", "HTML/JS"],
    image:
      "https://raw.githubusercontent.com/Jeeva902529/target-order-sync-reconciliation/main/docs/screenshots/target-sync-dashboard.png",
    repoUrl: "https://github.com/Jeeva902529/target-order-sync-reconciliation",
    liveUrl: null,
  },
  {
    id: "amazon-bi",
    category: "BI & Analytics",
    title: "Amazon Data Analytics & BI Pipeline",
    badge: "Synthetic Dataset · Power BI & Python",
    summary:
      "End-to-end ETL (Python + LOAD DATA LOCAL INFILE) and 6-procedure MariaDB pipeline transforming ~6,118 synthetic Amazon UK settlement rows into a 4-page Power BI report.",
    metrics: ["Synthetic UK Data (~6,118 rows)", "48K Net · 4,280 Orders", "86.64% FBA · 4-Page DAX"],
    stack: ["Python", "MariaDB", "Power BI", "DAX", "SQL ETL"],
    image:
      "https://raw.githubusercontent.com/Jeeva902529/amazon-data-analytics/main/docs/screenshots/executive-overview.png",
    repoUrl: "https://github.com/Jeeva902529/amazon-data-analytics",
    liveUrl: null,
  },
  {
    id: "crave-corner",
    category: "Full-Stack",
    title: "Crave Corner — Restaurant Platform",
    badge: "MERN Stack · Live on Vercel",
    summary:
      "Full-stack table-ordering & admin management system built with React, Tailwind CSS, Framer Motion, Express REST API, and MongoDB Atlas.",
    metrics: ["24 Menu Categories", "Table Session Orders", "Live Customer & Admin Apps"],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Node.js", "MongoDB"],
    image: null,
    repoUrl: "https://github.com/Jeeva902529/Online-restaurant-management-system",
    liveUrl: "https://user-host-pb74.vercel.app",
  },
];

export const EXPERIENCE = [
  {
    period: "Aug 2025 — Present",
    role: "Data & ERP Analyst | ETL & Automation",
    company: "Purplepatch Technology",
    points: [
      "Built and maintained Python, MySQL, and PHP ETL pipelines syncing orders and settlements across Amazon, Walmart, Target Plus, Shopee, Shopify, eBay, DSCO, TikTok, and NetSuite.",
      "Automated a Target Plus monitoring dashboard for 30+ clients (5,000–20,000 records/day) catching invalid tracking numbers, missing addresses, and incomplete orders.",
      "Delivered Power BI dashboards for Amazon brands tracking daily inventory lot quantities, item-level profit, and top-selling SKUs.",
      "Processed 20,000–50,000 daily Walmart transactions into NetSuite with SKU/lot validation and monthly marketplace reconciliations.",
      "Normalized multilingual Shopee data (SG, MY, TH, PH) in Python and automated FBA shipment lookups with Selenium.",
    ],
  },
  {
    period: "Jul 2024",
    role: "UI/UX Design Intern",
    company: "Phoenix Softech, Madurai",
    points: [
      "Designed user flows, wireframes, and responsive interface prototypes focused on clean visual hierarchy and usability.",
    ],
  },
  {
    period: "Jul 2023",
    role: "React JS Intern",
    company: "Vinsup InfoTech, Madurai",
    points: [
      "Built modular React components, state-driven UI views, and REST API integrations.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Databases & SQL",
    items: ["SQL", "MySQL", "MariaDB", "Stored Procedures", "MongoDB"],
  },
  {
    title: "Python & Automation",
    items: ["Python", "Pandas", "Selenium", "ETL Pipelines", "CSV / Excel Parsing"],
  },
  {
    title: "BI & Financial Analytics",
    items: ["Power BI", "DAX", "KPI Reporting", "Reconciliation", "Anomaly Detection"],
  },
  {
    title: "ERP, Platforms & Web",
    items: ["NetSuite ERP", "Amazon / Walmart / Target+", "PHP 8", "React & Node.js", "Git / Postman"],
  },
];

export const CREDENTIALS = [
  {
    title: "B.E. Computer Science & Engineering",
    org: "Theni Kammavar Sangam College of Technology (2021 – 2025)",
    meta: "CGPA: 8.01",
  },
  {
    title: "Salesforce Administrator",
    org: "Salesforce",
    meta: "Course Certificate",
  },
  {
    title: "Salesforce Platform Developer",
    org: "Salesforce",
    meta: "Course Certificate",
  },
];
