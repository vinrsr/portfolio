// All texts and lists of the site. Edit them here; the layout doesn't need to change.
// **Two stars** around a word make it bold (only in the job points).
// The big handwritten titles are drawings: they live in components/art/handwriting.ts.

import type { StaticImageData } from 'next/image';
import cekharga from '@/public/projects/cekharga.png';
import cekhargaDemo from '@/public/projects/cekharga-demo.webp';
import folia from '@/public/projects/folia.png';
import ohthisai from '@/public/projects/ohthisai.png';
import shortking from '@/public/projects/shortking.png';
import watchyourapi from '@/public/projects/watchyourapi.png';

export type Job = {
  company: string;
  logo: string;
  /** Width and height of the piece of paper the logo is on. Height: 80 or 112, so the name below sits on a line. */
  logoPaper?: [width: number, height: number];
  /** Enlarges a logo that has a wide blank margin in its file, so it fills its paper. */
  logoZoom?: number;
  when: string;
  /** The short date on the home page. */
  homeWhen: string;
  role: string;
  intro?: string;
  points: string[];
  /** Less important points, behind "See the rest". */
  rest?: string[];
  /** The long list behind "See everything I built here". */
  everything?: { title: string; items: string[] }[];
};

export type Labeled = { label: string; text: string };

export type Story = {
  /** The big note on the left: "from" (small) turns into "to". */
  from?: string;
  to: string;
  title: string;
  where: string;
  summary: string;
  ticks?: Labeled[];
  story: Labeled[];
};

export type Project = {
  name: string;
  homeLine: string;
  /** A screenshot in any shape: import the file at the top, so its size is known. */
  image: StaticImageData;
  imageAlt: string;
  /** An animated picture that plays in the popup, for a project without a live site. */
  demo?: StaticImageData;
  line: string;
  text: string;
  result?: { score: string; text: string };
  points: string[];
  used: string;
  links: { label: string; href: string }[];
};

export type Item = { title: string; text: string };

export type CompanyHighlights = { company: string; items: Item[] };

export const profile = {
  name: 'Kevin Ramadhan',
  title: 'AI Engineer',
  line: 'I build AI products that make work easier, backed by 7+ years of software engineering.',
  email: 'kevinramadhan244@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kevin-ramadhan-359b24130/',
  github: 'https://github.com/vinrsr',
  githubName: 'vinrsr',
  location: 'Based in Bekasi, Indonesia.',
  openTo: 'Open to full-time and freelance work.',
  resume: '/kevin-ramadhan-resume.pdf',
};

export const menu = [
  { label: 'Home', href: '/' },
  { label: 'Experience', href: '/experience' },
  { label: 'Highlights', href: '/highlights' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

/** The line under each page title. */
export const intros = {
  experience: 'Six companies so far, newest first.',
  highlights: 'The things I still like to talk about, from 7+ years of work.',
  skills: 'What I can do for you.',
  projects: 'Built in my own time, to try ideas and learn.',
  contact: 'Let’s build something together.',
};

/** The text under each page's name in Google. The home page uses `profile.line`. */
export const descriptions = {
  experience: 'Where I’ve worked: Star Capital, Quickbill, Moladin, vOffice, ISYS and Coca-Cola Amatil.',
  highlights: 'Monthly reports in one week instead of about two, loan approvals in 2 days instead of 7, and an AI assistant that never guesses a number.',
  skills: 'What I can do for you, how I work with AI, and the tools I use.',
  projects: 'CekHarga, WatchYourAPI, Folia, ShortKing and Oh, This AI: built in my own time, to try ideas and learn.',
  contact: 'Open to full-time and freelance work. My email, LinkedIn, GitHub and resume. Based in Bekasi, Indonesia.',
};

/** Texts that only the papers on the home page use. "2 days" and "1 week" are drawings. */
export const home = {
  assistant: { from: 'Ask', to: 'real data', title: 'AI assistant', where: 'Star Capital' },
  loans: { from: '7 days', title: 'Loan approvals', where: 'Moladin' },
  reports: { from: '2 weeks', title: 'Monthly reports', where: 'Star Capital' },
  moreHighlights: '+ 11 more inside',
  skillsIntro: 'What I can do',
  moreSkills: '+ the tools I use',
};

export const labels = {
  used: 'Used:',
  openStory: 'Read the story',
  closeStory: 'Close the story',
  openEverything: 'See everything I built here',
  closeEverything: 'Close the full list',
  openRest: 'See the rest',
  closeRest: 'Close the rest',
  moreHighlights: 'More highlights',
  watchDemo: 'Watch it work',
  /** Only read aloud by screen readers. */
  newTab: 'opens in a new tab',
  openPicture: 'Open the picture bigger',
  closePicture: 'Close the picture',
  download: 'Download PDF',
  takeChalk: 'Pick up the chalk and draw',
  chalk: 'Chalk',
  eraser: 'Eraser',
  cleanBoard: 'Clean all',
  colors: 'Color',
  autoColor: 'Automatic',
  anyColor: 'Pick any color',
  white: 'White',
  yellow: 'Yellow',
  orange: 'Orange',
  pink: 'Pink',
  lightBlue: 'Light blue',
  dropChalk: 'Done',
};

export const jobs: Job[] = [
  {
    company: 'Star Capital',
    logo: '/experience-logo/sc-logo.jpg',
    logoPaper: [180, 80],
    logoZoom: 1.48,
    when: 'since Sep 2026',
    homeWhen: 'now',
    role: 'AI Engineer (Contract)',
    intro: 'I build internal AI and reporting tools for Finance and management.',
    points: [
      'Finance’s first monthly report in one week instead of about two.',
      'Reports that move to the next month in minutes, with the data checked first.',
      'An AI assistant that only answers from real data, never a guess.',
      'It has the company’s **context** and a clear **persona**, so it knows the terms.',
      'A link to the company’s meeting app, so people can ask about their own meetings.',
      'Dashboards and slide decks with live data, in shared folders.',
      'Big tables that load completely, like one with 1.7 million rows.',
      'Safer sign-in, and people only see what they’re allowed to see.',
      'Working side by side with Finance, from their feedback to the fix.',
    ],
    everything: [
      {
        title: 'Reports and slide decks',
        items: [
          'Reports that move to the next month in minutes, with data checks',
          'Live data from Google Sheets and the company’s data',
          'Import from Google Slides, PowerPoint and PDF, and export to PowerPoint and PDF',
          'Pivot tables, heatmaps, financial tables and value trees',
          'An editor with layers and version history. Decks open in about 0.1 seconds',
          'A guide for Finance in English and Indonesian',
        ],
      },
      {
        title: 'AI assistant',
        items: [
          'Company **context** and a clear **persona**, so it knows the rules and its limits',
          'Read-only. It shows its sources, and says when data is missing',
          'It edits charts, tables and decks. You see before and after, and can undo it',
          'Connected to the company’s meeting app through MCP',
          'Prompt caching, so every step costs less',
        ],
      },
      {
        title: 'Data',
        items: [
          'Tables with millions of rows, copying only the parts that changed',
          'Support for BigQuery and Google Sheets',
          'Labels for period and business, so the AI uses the right data',
        ],
      },
      {
        title: 'Dashboards',
        items: [
          'Pivot, trend, waterfall and combined charts, with filters that need no SQL',
          'Dashboards moved over from another tool, one with 33 charts, and the figures matched',
          'Shared folders, tabs and chart history',
        ],
      },
      {
        title: 'Finance pages',
        items: [
          'A monthly view for executives',
          'Profit and loss, and balance sheet',
        ],
      },
      {
        title: 'Sign-in and security',
        items: [
          'Google sign-in, two-step login and protection against password guessing',
          'Access checks for decks, documents, data and reports',
        ],
      },
    ],
  },
  {
    company: 'Quickbill',
    logo: '/experience-logo/quickbill-logo.jpg',
    logoPaper: [144, 112],
    logoZoom: 1.3,
    when: 'Dec 2025 to Jun 2026',
    homeWhen: '2025',
    role: 'Senior Full-Stack Engineer',
    intro: 'I worked on an invoicing platform that had to handle more, without breaking.',
    points: [
      'Bulk invoices, 500 rows at a time instead of one by one. Duplicates are caught.',
      'Messages that reconnect by themselves after a lost connection, with nothing lost.',
      'One clear place for who can see and do what.',
      'One shared set of data models for all teams, so nobody builds the same thing twice.',
      'Email and WhatsApp notifications.',
    ],
  },
  {
    company: 'Moladin',
    logo: '/experience-logo/moladin-logo.jpg',
    logoPaper: [144, 112],
    logoZoom: 1.3,
    when: 'Jan 2022 to Dec 2025',
    homeWhen: '2022',
    role: 'Full-Stack Engineer',
    intro: 'I built the systems behind loans for small businesses and vehicles, in a team of about five.',
    points: [
      'Loan approvals went from 7 days down to 2.',
      'Loans for small businesses, up to 40 billion rupiah in a single month.',
      'Two services built and owned by me: one checks the credit history and contract for every loan application, the other does every loan calculation.',
      'Automatic checks that catch risky loans before they’re approved.',
      'I mentored three frontend engineers into full-stack.',
    ],
    rest: [
      'A loan system for vehicles, used by branch teams and thousands of agents.',
      'I also worked on the app for agents and the system for managing manpower.',
      'Helped connect the systems through Kafka, so the data stays correct even when it’s busy.',
      'Worked with the payment team to connect loan payments to their order system.',
    ],
  },
  {
    company: 'vOffice',
    logo: '/experience-logo/voffice-logo.jpg',
    logoPaper: [180, 80],
    logoZoom: 1.66,
    when: 'Dec 2019 to Dec 2021',
    homeWhen: '2019',
    role: 'Full-Stack, then Mid-Senior Developer',
    intro: 'I joined as a developer and ended up leading the team.',
    points: [
      'Took over the five-person tech team when the lead left, and reported directly to the Board of Directors.',
      'Turned raw client data into reports for the Board.',
      'Helped build one system for bookings, invoices and finance in every branch.',
      'Helped split one big old system into smaller ones that are easier to grow and fix.',
      'Shared rules for how the team writes code, so new people get started faster.',
      'Payment links, so customers can pay their invoices online.',
    ],
  },
  {
    company: 'ISYS',
    logo: '/experience-logo/isys-logo.jpg',
    logoPaper: [136, 112],
    logoZoom: 1.24,
    when: 'May to Dec 2019',
    homeWhen: '2019',
    role: 'Backend Engineer',
    intro: 'I worked on websites for different clients, mostly for ordering things online.',
    points: [
      'An online shop for Lenovo laptops and gear.',
      'An ordering website for Unilever.',
      'A website for buying motorcycles.',
      'Helped make a website work in more than one language.',
    ],
  },
  {
    company: 'Coca-Cola Amatil',
    logo: '/experience-logo/cca-logo.jpg',
    logoPaper: [136, 112],
    logoZoom: 1.42,
    when: 'Oct 2018 to Jan 2019',
    homeWhen: '2018',
    role: 'Web Developer',
    intro: 'I worked on the company’s internal system.',
    points: [
      'A web app for employee attendance and shifts.',
      'Turned manual work into an automatic process.',
      'Built as part of the company’s ERP system.',
    ],
  },
];

/** The first three are in the same order as on the home page. */
export const stories: Story[] = [
  {
    from: 'Ask',
    to: 'real data',
    title: 'An AI assistant with one rule: no guessed numbers',
    where: 'Star Capital, 2026',
    summary: 'You ask in plain words, and every number has to come from the company’s real data.',
    ticks: [
      { label: 'Context', text: 'it knows the company’s terms and rules' },
      { label: 'Persona', text: 'a clear role, tone and limits' },
      { label: 'Read-only', text: 'it can’t change the data' },
      { label: 'No guessing', text: 'if the data isn’t there, it says so' },
    ],
    story: [
      {
        label: 'The problem.',
        text: 'The numbers were all in the app, but turning them into a summary or a report was still manual work. And in finance, an AI that makes up a number is worse than no AI at all.',
      },
      {
        label: 'What I did.',
        text: 'The app already had an assistant, and I took over improving it. It doesn’t work on the raw database. I prepared clear views of the data for it, and its access is read-only, so it can’t edit or delete anything. The most important rule: never guess a number. Every figure has to come from the real data. If the data isn’t there, it says so. And when a number looks wrong, like a profit that’s far too big or too small, it points that out by itself. It also shows its sources. When it changes a chart or a table, you see before and after, and you can undo it.',
      },
      {
        label: 'How it knows the company.',
        text: 'I gave it the company’s own context: the terms people use, the business rules, and what belongs to which business unit. So it understands a question the way the team means it.',
      },
      {
        label: 'How it behaves.',
        text: 'I gave it a clear persona: its role, how it talks, and which topics it stays away from. So the tone stays the same everywhere in the app.',
      },
      {
        label: 'What happened next.',
        text: 'It finds the data, sums it up, analyzes it or helps you make the report. You only get answers from data you’re allowed to see. People also use it with the company’s meeting app: they ask about their own meetings, never someone else’s, and put the summaries straight into a deck.',
      },
    ],
  },
  {
    from: '7 days',
    to: '2 days',
    title: 'Loan approvals that stopped waiting in line',
    where: 'Moladin, 2022 to 2025',
    summary: 'Checks that waited for each other now run at the same time, so the average approval takes 2 days.',
    story: [
      {
        label: 'The problem.',
        text: 'Every loan for a small business went through many checks, one after another. Each check waited for the one before it, so an approval could take 7 days.',
      },
      {
        label: 'What I did.',
        text: 'I was in charge of redesigning the flow. Checks that didn’t depend on each other now run at the same time.',
      },
    ],
  },
  {
    from: '2 weeks',
    to: '1 week',
    title: 'A report tool Finance could finally use',
    where: 'Star Capital, 2026',
    summary: 'Finance made its monthly report in one week instead of about two, with far less copying between sheets, and presented it to management with the right figures.',
    story: [
      {
        label: 'The problem.',
        text: 'The company had a slide tool made for another team’s quarterly reports. Finance couldn’t use it for their monthly report. So they collected Google Sheets from every business unit and put the report together by hand.',
      },
      {
        label: 'What I did.',
        text: 'I reworked the tool around how Finance works, and connected it to Google Sheets and the company’s data. The numbers come from live queries, so a report with the same layout moves to the next month in minutes. The app checks the data first and shows what to review. It turns typed tables into live data, brings in Google Slides and PowerPoint, and exports back to PowerPoint and PDF. You can also ask for a table or a heatmap in plain words. When they made their first deck, I helped them directly. They told me what was broken or missing, and I fixed it or built it.',
      },
      {
        label: 'What happened next.',
        text: 'The first round brought a lot of feedback, and that shaped the tool. I also made decks open much faster, from 1 to 2 seconds down to about 0.1. Most of the data is in one place now, and the rest is moving over.',
      },
    ],
  },
  {
    from: '200k rows',
    to: '1.7 million',
    title: 'Big tables that finally load',
    where: 'Star Capital, 2026',
    summary: 'The app used to stop at 200 thousand rows. Now it holds the complete table, 1.7 million rows, and keeps it fresh every day.',
    story: [
      {
        label: 'The problem.',
        text: 'To use a table from the data warehouse, the app makes its own copy first. That copy stopped at 200 thousand rows, and without the limit it ran out of time. One of the tables the team needed has 1.7 million.',
      },
      {
        label: 'What I did.',
        text: 'I split the big table into parts, usually by date. Each part gets a fingerprint. The app compares it with the original and copies only the parts that changed. People never see a half-finished table.',
      },
      {
        label: 'What happened next.',
        text: 'It’s live, and it runs by itself every day. In my test, the first copy took about five and a half minutes. When nothing had changed, the next one took 1.5 seconds.',
      },
    ],
  },
  {
    to: '5 people',
    title: 'Taking over when the lead left',
    where: 'vOffice, 2021',
    summary: 'I led the five-person tech team and reported directly to the Board of Directors.',
    story: [
      {
        label: 'The problem.',
        text: 'Our team lead left, and nobody else stepped up.',
      },
      {
        label: 'What I did.',
        text: 'I took over leading the five-person tech team and reported directly to the Board of Directors. I also set shared rules for how we write code, because we kept running into each other’s changes.',
      },
      {
        label: 'What happened next.',
        text: 'Fewer clashes in the code, and the team could build faster.',
      },
    ],
  },
];

/** Newest job first. Every company gets its own paper. */
export const moreHighlights: CompanyHighlights[] = [
  {
    company: 'Star Capital',
    items: [
      {
        title: 'Everyone finds their dashboards and decks',
        text: 'Like Google Drive for internal teams: your own space, shared ones, and folders.',
      },
      {
        title: 'You stay in control of the AI',
        text: 'When the AI assistant edits a chart or table, you see before and after, and you can undo it.',
      },
      {
        title: 'A stolen password isn’t enough',
        text: 'A one-time code as a second step, Google sign-in, and protection against password guessing.',
      },
    ],
  },
  {
    company: 'Quickbill',
    items: [
      {
        title: 'Bulk invoices, not one by one',
        text: '500 rows at once. Every row is checked, duplicates are caught right away, and conflicts are solved automatically.',
      },
      {
        title: 'Systems that recover by themselves',
        text: 'When the connection dropped, messages between systems stopped. Now it reconnects, and nothing is lost.',
      },
      {
        title: 'People only see what they should',
        text: 'Access rules were scattered. Now one system controls them everywhere.',
      },
    ],
  },
  {
    company: 'Moladin',
    items: [
      {
        title: 'Catching risky loans early',
        text: 'With the customer’s consent, it checks their official credit history (SLIK) and running loans at other lenders, to lower the risk of bad loans.',
      },
      {
        title: 'Every loan calculated the same way',
        text: 'One service for interest, installments and fees, built and owned by me.',
      },
      {
        title: 'Helping three people grow',
        text: 'I mentored three frontend engineers to work on the whole product, not just the screens.',
      },
    ],
  },
];

export const skills: Item[] = [
  {
    title: 'Use AI to make sense of data',
    text: 'An assistant that answers from a company’s real data, with one rule: never guess a number.',
  },
  {
    title: 'Cut down manual work',
    text: 'A monthly report in one week instead of about two.',
  },
  {
    title: 'Protect your business data',
    text: 'People only see what they’re allowed to see, also when they ask the AI. And the AI can’t change the data.',
  },
  {
    title: 'Build digital products',
    text: 'Loan applications, bulk invoicing, and one system for every office branch.',
  },
  {
    title: 'Work closely with your team',
    text: 'I talk with Finance in person, gather their feedback, then fix it or build it.',
  },
  {
    title: 'Deliver fast and carefully',
    text: 'AI helps me write the code. I review it and check its security before it goes out.',
  },
];

/** "How I work with AI" */
export const aiSteps: Item[] = [
  {
    title: 'Build in parallel',
    text: 'With git worktrees, every feature gets its own copy of the code and its own AI coding session. I can work on several features at once, so I deliver faster.',
  },
  {
    title: 'Review',
    text: 'I run a code review that compares every change with the main code. Then I read it myself.',
  },
  {
    title: 'Security check',
    text: 'I scan it for weak spots and anything that could leak.',
  },
];

/** "The tools I use" */
export const tools: Item[] = [
  {
    title: 'AI',
    text: 'Claude, Vercel AI SDK, agents, MCP, RAG, context engineering, personas, guardrails, prompt caching',
  },
  {
    title: 'Code',
    text: 'Go, TypeScript, JavaScript, Node.js, React, Next.js, NestJS, Express.js, Gin, Tailwind CSS',
  },
  {
    title: 'Data',
    text: 'PostgreSQL, pgvector, BigQuery, Redis, MySQL, MongoDB, ETCD, S3, MinIO, Drizzle, Prisma, GORM, Sequelize',
  },
  {
    title: 'Connecting systems',
    text: 'Microservices, Kafka, RabbitMQ, gRPC, REST APIs, WebSockets, micro-frontends, Google Sheets and Slides',
  },
  {
    title: 'Security',
    text: 'OAuth 2.0, role-based access, JWT, two-step login, encryption and key management',
  },
  {
    title: 'Shipping',
    text: 'Claude Code, Vitest, Docker, GitHub Actions, AWS, Vercel, Railway, Caddy, Grafana',
  },
];

export const projects: Project[] = [
  {
    name: 'CekHarga',
    homeLine: 'Is this price fair? Ask AI',
    image: cekharga,
    demo: cekhargaDemo,
    imageAlt: 'CekHarga: a price check for wrapping a motorcycle, with the answer “Fair price”, the typical range, the reasons and the sources',
    line: 'AI that tells you if a price is fair.',
    text: 'You type what you want to buy and the price. It searches the web for similar prices, looks at what it checked before, and gives you an answer with its sources.',
    result: {
      score: '14 of 19 right',
      text: 'I tested it on 19 real prices. The five misses were all close calls. It never mixed up a fair price with an overpriced one.',
    },
    points: [
      'The AI decides what to search for by itself',
      'It remembers every check, so it has more to compare next time',
      'I built the whole agent from scratch in Go, no framework',
    ],
    used: 'Go, Claude, RAG, PostgreSQL, React',
    links: [
      { label: 'See the code', href: 'https://github.com/vinrsr/cek-harga' },
    ],
  },
  {
    name: 'Oh, This AI',
    homeLine: 'How AI works, in pictures',
    image: ohthisai,
    imageAlt: 'Oh, This AI: the home page, with the line “You send a message to AI. What happens?” next to a ball of blue dots',
    line: 'Shows how AI works, in simple pictures.',
    text: 'You send a message to AI. What happens? It’s for people who use AI every day but never looked behind the chat box. You only press Next. And the name? Say it fast: odyssey.',
    points: [
      'Seven topics, each with a two-question quiz',
      'Everyday examples, like traffic jams and fried rice',
      'In English and Indonesian',
    ],
    used: 'HTML, CSS, JavaScript',
    links: [
      { label: 'Open it', href: 'https://ohthisai.vinrsr.com/' },
      { label: 'See the code', href: 'https://github.com/vinrsr/ohthisai' },
    ],
  },
  {
    name: 'WatchYourAPI',
    homeLine: 'Emails you when it breaks',
    image: watchyourapi,
    imageAlt: 'WatchYourAPI: the home page, with the line “Know when your APIs go down before your users do”',
    line: 'Emails you when something breaks.',
    text: 'It keeps checking your API or website. When it stops working, you get one email. When it’s back, you get another.',
    points: [
      'No spam in between',
      'A public status page you can share',
      'A chart of how fast your API answers',
    ],
    used: 'Next.js, TypeScript, PostgreSQL, Redis',
    links: [
      { label: 'Open it', href: 'https://watchyourapi.vinrsr.com/' },
      { label: 'See the code', href: 'https://github.com/vinrsr/watchyourapi' },
    ],
  },
  {
    name: 'Folia',
    homeLine: 'A 3D drink to play with',
    image: folia,
    imageAlt: 'Folia: a red 3D can of the flavor Tart Cherry, next to its ingredients',
    line: 'A 3D drink you can play with.',
    text: 'A product page for a drink brand I made up. The cans are real 3D objects, so you can turn them around in your browser.',
    points: [
      'Four flavors to pick from, and each one changes the color of the page',
      'The cans move as you go from one part to the next',
      'Grab the blueberry can to turn it around',
    ],
    used: 'Next.js, TypeScript, Three.js',
    links: [
      { label: 'Open it', href: 'https://folia.vinrsr.com/' },
      { label: 'See the code', href: 'https://github.com/vinrsr/folia' },
    ],
  },
  {
    name: 'ShortKing',
    homeLine: 'Makes long links short',
    image: shortking,
    imageAlt: 'ShortKing: the home page, with a field to paste a long link',
    line: 'Makes long links short.',
    text: 'You can shorten a link without an account. Sign up, and you can choose the name of your link and see when it’s clicked and where from.',
    points: [
      'QR codes for your links when you sign up',
      'Links that stop after a date or a number of clicks',
    ],
    used: 'Go, Next.js, PostgreSQL, Redis',
    links: [
      { label: 'Open it', href: 'https://shortking.vinrsr.com/' },
      { label: 'See the code', href: 'https://github.com/vinrsr/shortking' },
    ],
  },
];
