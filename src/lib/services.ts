export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  /** SVG path data, 24x24 viewBox, stroke icon */
  icon: string;
  offers: { title: string; body: string }[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web development",
    short: "Fast, search-friendly websites and web apps that turn visitors into customers.",
    intro:
      "From marketing sites to full web platforms, we build on modern frameworks so your site loads fast, ranks well and is easy for your team to update.",
    icon: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
    offers: [
      { title: "Business websites", body: "Responsive, SEO-ready sites with a CMS your team can edit." },
      { title: "Web applications", body: "Dashboards, portals and SaaS products with secure logins and roles." },
      { title: "E-commerce", body: "Catalogues, carts and payment gateways that work for Indian and global buyers." },
      { title: "Performance & SEO", body: "Core Web Vitals, structured data and accessibility built in from day one." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile app development",
    short: "Android and iOS apps your users keep coming back to.",
    intro:
      "We design and ship native-quality apps for Android and iOS from one codebase, then handle store submission, analytics and updates.",
    icon: "M7 2h10v20H7zM11 18h2",
    offers: [
      { title: "Cross-platform apps", body: "One codebase for Android and iOS without giving up native feel." },
      { title: "App store launch", body: "Play Store and App Store listings, review guidelines and release builds." },
      { title: "Backend & APIs", body: "Auth, push notifications, payments and real-time features." },
      { title: "Analytics & growth", body: "Event tracking and crash reporting so you know what users do." },
    ],
    stack: ["React Native", "Flutter", "Kotlin", "Swift", "Firebase", "Node.js"],
  },
  {
    slug: "custom-software",
    title: "Custom software",
    short: "Software shaped around how your business actually works.",
    intro:
      "When off-the-shelf tools get in the way, we build internal systems, automations and integrations that fit your process instead of the other way round.",
    icon: "M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
    offers: [
      { title: "Internal tools", body: "CRMs, inventory, booking and operations systems built for your team." },
      { title: "Integrations", body: "Connect payment gateways, ERPs, WhatsApp, email and third-party APIs." },
      { title: "Automation", body: "Replace spreadsheets and manual steps with reliable workflows." },
      { title: "Cloud & DevOps", body: "Hosting, CI/CD, backups and monitoring set up properly." },
    ],
    stack: ["TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "AWS"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX design",
    short: "Interfaces that are clear, consistent and pleasant to use.",
    intro:
      "Good software starts with understanding users. We research, wireframe and prototype before a line of code is written, then hand over a design system developers can build from.",
    icon: "M12 3a9 9 0 100 18c1 0 1.5-.8 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.8.7-1.5 1.5-1.5H16a5 5 0 005-5c0-4.1-4-7.8-9-7.8zM7.5 11h.01M10.5 7.5h.01M15 8h.01",
    offers: [
      { title: "Research & flows", body: "User journeys and information architecture grounded in real goals." },
      { title: "Wireframes & prototypes", body: "Clickable prototypes to test ideas before building." },
      { title: "Visual design", body: "On-brand interfaces for web and mobile, light and dark." },
      { title: "Design systems", body: "Reusable components and tokens that keep products consistent." },
    ],
    stack: ["Figma", "Design tokens", "Accessibility (WCAG)", "Prototyping"],
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & support",
    short: "Keep your product secure, fast and up to date after launch.",
    intro:
      "Launch is the start. We monitor, patch, improve and extend your software on a plan that fits your budget.",
    icon: "M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6zM9 12l2 2 4-4",
    offers: [
      { title: "Monitoring", body: "Uptime, error and performance alerts so issues are caught early." },
      { title: "Security updates", body: "Dependency upgrades and patches applied on a regular schedule." },
      { title: "Feature work", body: "Ongoing improvements based on user feedback and analytics." },
      { title: "Takeovers", body: "We can pick up and stabilise projects built by other teams." },
    ],
    stack: ["Monitoring", "CI/CD", "Backups", "Error tracking"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
