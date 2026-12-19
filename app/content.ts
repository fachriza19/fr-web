export type Language = "en" | "id";
type Translation = Record<Language, string>;

export const profile = {
  name: "Fachriza Ramanda",
  currently: {
    en: "I’m building SaaS products at Mekari and exploring backend development with Ruby on Rails, Redis, Elasticsearch, and background workers. I’m also experimenting with AI-assisted development workflows.",
    id: "Saya sedang mengembangkan produk SaaS di Mekari dan mendalami backend dengan Ruby on Rails, Redis, Elasticsearch, dan background worker. Saya juga mencoba berbagai cara menggunakan AI dalam proses pengembangan perangkat lunak.",
  },
  // portrait: "/Minimalist-charcoal-line-art-eyeglasses.png",
  portrait: "/portrait.svg",
  email: "fachrizaa19@gmail.com",
  github: "fachriza19",
  showGithubActivity: false,
  linkedin: "https://www.linkedin.com/in/fachriza-ramanda/",
  instagram: "https://www.instagram.com/fachriza/",
  threads: "",
  resume: "", // Set to "/resume.pdf" after adding public/resume.pdf.
};

export const experience = [
  { name: "Mekari", logo: "mekari.png", url: "https://mekari.com", role: "Software Engineer, Frontend", start: 2021, end: null },
  { name: "Lenna.ai", logo: "lenna.png", url: "https://lenna.ai", role: "Full Stack Engineer", start: 2019, end: 2021 },
];

type Project = {
  name: string;
  image: string;
  summary: Translation;
  details: Translation;
  stack: string[];
  sample?: boolean;
  live?: string;
  github?: string;
};

// Replace the demo entries with real projects. Remove `sample` and add live/github URLs as available.
export const projects: Project[] = [
  {
    name: "Roam",
    image: "/projects/roam.webp",
    sample: true,
    summary: {
      en: "A travel planner for finding quiet places to stay.",
      id: "Perencana perjalanan untuk menemukan penginapan yang tenang.",
    },
    details: {
      en: "Search by destination, dates and group size, then save a shortlist of cabins and guesthouses for your next trip.",
      id: "Cari berdasarkan tujuan, tanggal, dan jumlah tamu, lalu simpan pilihan kabin dan penginapan untuk perjalanan berikutnya.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
  },
  {
    name: "Arus",
    image: "/projects/arus.webp",
    sample: true,
    summary: { en: "A shared inbox for customer support teams.", id: "Kotak masuk bersama untuk tim layanan pelanggan." },
    details: {
      en: "Bring WhatsApp, Instagram and email conversations into one queue so teammates can pick up where the last person left off.",
      id: "Satukan percakapan dari WhatsApp, Instagram, dan email agar rekan tim bisa langsung melanjutkan percakapan.",
    },
    stack: ["Vue.js", "Nuxt.js", "MQTT", "Node.js"],
  },
  {
    name: "Saji",
    image: "/projects/saji.webp",
    sample: true,
    summary: { en: "A storefront for a small coffee roaster in Jakarta.", id: "Toko daring untuk penyangrai kopi di Jakarta." },
    details: {
      en: "Explore Indonesian single-origin coffees by tasting notes, choose a grind and set a weekly delivery schedule.",
      id: "Jelajahi kopi dari berbagai daerah di Indonesia, pilih tingkat gilingan, dan atur jadwal pengiriman mingguan.",
    },
    stack: ["React", "Tailwind CSS", "Node.js"],
  },
  {
    name: "Pulse",
    image: "/projects/pulse.webp",
    sample: true,
    summary: { en: "A service health dashboard for engineering teams.", id: "Dasbor pemantauan layanan untuk tim pengembang." },
    details: {
      en: "Check response times and error rates for each service, then narrow down the time window to investigate an incident.",
      id: "Pantau waktu respons dan tingkat kesalahan tiap layanan, lalu persempit rentang waktu untuk menelusuri insiden.",
    },
    stack: ["TypeScript", "NestJS", "PostgreSQL", "Redis"],
  },
];

// Display name, local logo, website.
export const stack = [
  ["JavaScript", "javascript.svg", "https://developer.mozilla.org/docs/Web/JavaScript"],
  ["TypeScript", "typescript.svg", "https://www.typescriptlang.org"],
  ["Vue.js", "vuejs.svg", "https://vuejs.org"],
  ["Nuxt.js", "nuxtjs.svg", "https://nuxt.com"],
  ["React", "react.svg", "https://react.dev"],
  ["Next.js", "nextjs.svg", "https://nextjs.org"],
  ["Tailwind CSS", "tailwindcss.svg", "https://tailwindcss.com"],
  ["Sass", "sass.svg", "https://sass-lang.com"],
  ["Node.js", "nodejs.svg", "https://nodejs.org"],
  ["NestJS", "nestjs.svg", "https://nestjs.com"],
  ["Express.js", "express.svg", "https://expressjs.com"],
  ["PostgreSQL", "postgresql.svg", "https://www.postgresql.org"],
  ["MySQL", "mysql.svg", "https://www.mysql.com"],
  ["Redis", "redis.svg", "https://redis.io"],
  ["Supabase", "supabase.svg", "https://supabase.com"],
  ["MQTT", "mqtt.org.png", "https://mqtt.org"],
  ["Firebase", "firebase.svg", "https://firebase.google.com"],
  ["REST API", "", "https://developer.mozilla.org/en-US/docs/Glossary/REST"],
];

export const tools = [
  ["Zed", "zed.dev.png", "https://zed.dev"],
  ["VS Code", "vscode.svg", "https://code.visualstudio.com"],
  ["OpenCode", "opencode.ai.png", "https://opencode.ai"],
  ["Claude Code", "claude.svg", "https://claude.com/product/claude-code"],
  ["Herdr", "herdr.dev.png", "https://herdr.dev"],
  ["Orca", "orca.dev.png", "https://orca.dev"],
  ["Ghostty", "ghostty.org.png", "https://ghostty.org"],
  ["Terax", "terax.app.png", "https://terax.app"],
  ["Figma", "figma.svg", "https://www.figma.com"],
  ["Docker", "docker.svg", "https://www.docker.com"],
  ["Vercel", "vercel.svg", "https://vercel.com"],
  ["Netlify", "netlify.svg", "https://www.netlify.com"],
  ["Coolify", "coolify.io.png", "https://coolify.io"],
  ["Caddy", "caddyserver.com.png", "https://caddyserver.com"],
  ["GitHub", "github.svg", "https://github.com"],
  ["Bitbucket", "bitbucket.svg", "https://www.atlassian.com/software/bitbucket"],
  ["Jira", "jira.svg", "https://www.atlassian.com/software/jira"],
  ["Confluence", "confluence.svg", "https://www.atlassian.com/software/confluence"],
  ["Slack", "slack.svg", "https://slack.com"],
  ["Postman", "postman.svg", "https://www.postman.com"],
];
