// All text on the site lives in this file.
// To change something, edit it here. You don't need to touch the components.
// Every text has a Japanese (ja) and English (en) version.

export type Lang = "ja" | "en";
export type Text = { ja: string; en: string };

export const profile = {
  nameEn: "Ahamed Shahid",
  nameKana: "アハメド シャヒド",
  // Put your photo in the "public" folder (for example public/profile.jpg)
  // and write "/profile.jpg" here. Leave it empty to show a placeholder.
  photo: "/profile.jpg",
  role: { ja: "Webエンジニア（フルスタック志望）", en: "Web Engineer (aiming for full stack)" },
  location: { ja: "日本在住（東京への転居可）", en: "Living in Japan (can relocate to Tokyo)" },
  japanese: { ja: "JLPT N2（N1 勉強中）", en: "JLPT N2 (studying for N1)" },
  english: { ja: "ビジネスレベル（業務で使用可能）", en: "Professional working proficiency" },
  intro: {
    ja: "React と TypeScript で画面を作り、Node.js・Express・PostgreSQL で API とデータベースまで自分で作れるエンジニアを目指しています。",
    en: "I build user interfaces with React and TypeScript, and I'm learning to build the API and database too, with Node.js, Express and PostgreSQL.",
  },
  email: "Shahid.07ahamed@gmail.com",
  github: "https://github.com/Shahid-97-Ahamed",
  linkedin: "https://www.linkedin.com/in/shahid-ahamed-493489275/",
};

export const about = {
  text: {
    ja: "バングラデシュの大学で化学を学んだあと、2022年に来日しました。日本語学校と Web エンジニアの専門学校を卒業し、現在は TypeScript・Node.js・PostgreSQL を使ったフルスタック開発を学んでいます。接客の仕事で身につけた「相手に分かりやすく伝える力」を、使いやすいアプリづくりに活かしたいと考えています。",
    en: "I studied chemistry at university in Bangladesh and came to Japan in 2022. After finishing Japanese language school and a web engineering vocational school, I'm now learning full-stack development with TypeScript, Node.js and PostgreSQL. In customer service jobs I learned to explain things clearly, and I want to bring that to building apps that are easy to use.",
  },
  strengths: [
    {
      title: { ja: "粘り強く調べる", en: "I don't give up on bugs" },
      text: {
        ja: "エラーは原因を一つずつ切り分けて、解決するまで調べます。",
        en: "I narrow down the cause step by step until the problem is solved.",
      },
    },
    {
      title: { ja: "分かりやすく伝える", en: "I explain things clearly" },
      text: {
        ja: "楽天モバイルの接客で、専門的な内容をお客様の言葉で説明しています。",
        en: "At Rakuten Mobile I explain technical plans in words customers understand.",
      },
    },
    {
      title: { ja: "毎日学び続ける", en: "I keep learning every day" },
      text: {
        ja: "仕事と並行して、毎日フルスタックのコースで学習しています。",
        en: "Alongside work, I study a full-stack course every day.",
      },
    },
  ],
};

export type Project = {
  name: string;
  summary: Text;
  points?: Text[]; // what I worked hard on (only for the main project)
  snippet?: string; // a short piece of my code (only for the main project)
  tech: string[];
  live: string;
  code: string;
};

// The first project is shown large at the top.
export const projects: Project[] = [
  {
    name: "占いデイリー (Uranai Daily)",
    summary: {
      ja: "毎日の12星座ランキング、誕生日から星座を調べる機能、1日1回のおみくじがあるフルスタックの Web アプリです。フロントからデータベース、デプロイまで一人で作りました。",
      en: "A full-stack web app with a daily ranking of the 12 zodiac signs, a sign lookup from your birthday, and an omikuji you can draw once a day. I built everything from the frontend to the database and deployment.",
    },
    points: [
      {
        ja: "日付をシードにした乱数で、同じ日は誰が見ても同じランキングになります（ランキング用の DB は不要）。",
        en: "A random generator seeded with the date gives everyone the same ranking on the same day, with no database needed for it.",
      },
      {
        ja: "おみくじは DB の UNIQUE 制約と ON CONFLICT で「1日1回」を保証しています。同時にリクエストが来ても1件しか保存されません。",
        en: "The omikuji uses a UNIQUE constraint and ON CONFLICT in the database, so only one draw per day is saved even with simultaneous requests.",
      },
      {
        ja: "日付は日本時間で判定し、ログインなしで使えるように匿名の ID を使っています。",
        en: "Dates are calculated in Japan time, and an anonymous ID lets people use it without logging in.",
      },
    ],
    snippet: `INSERT INTO omikuji_draws (visitor_id, draw_date, result)
VALUES ($1, $2, $3)
ON CONFLICT (visitor_id, draw_date) DO NOTHING;`,
    tech: ["React", "TypeScript", "Tailwind CSS", "Express", "PostgreSQL", "Vercel", "Neon"],
    live: "https://uranai-daily-vyqo.vercel.app",
    code: "https://github.com/Shahid-97-Ahamed/uranai-daily",
  },
  {
    name: "DigiTools Premium",
    summary: {
      ja: "デジタルツールを選んでカートに入れられるショップ画面。商品は JSON から読み込み、合計金額をリアルタイムで計算します。",
      en: "A shop page for digital tools with a working cart. Products load from JSON and the total updates live.",
    },
    tech: ["React", "Vite", "Tailwind CSS", "daisyUI"],
    live: "https://digitools-premium-f33e87.netlify.app/",
    code: "https://github.com/Shahid-97-Ahamed/DigiTools",
  },
  {
    name: "Job Application Tracker",
    summary: {
      ja: "応募した会社と選考状況を記録できるアプリ。データはブラウザの LocalStorage に保存します。",
      en: "An app to record the companies I applied to and their status. Data is saved in the browser's LocalStorage.",
    },
    tech: ["JavaScript", "Tailwind CSS", "LocalStorage"],
    live: "https://shahid-97-ahamed.github.io/Job-Application-Trakers/",
    code: "https://github.com/Shahid-97-Ahamed/Job-Application-Trakers",
  },
  {
    name: "GitHub Issues Tracker",
    summary: {
      ja: "GitHub の Issue のように、タスクを作成して Open / Closed で管理できるアプリです。",
      en: "Create tasks like GitHub issues and track them as Open or Closed.",
    },
    tech: ["JavaScript", "daisyUI", "LocalStorage"],
    live: "https://shahid-97-ahamed.github.io/github-issues-trakers/",
    code: "https://github.com/Shahid-97-Ahamed/github-issues-trakers",
  },
  {
    name: "English Dictionary",
    summary: {
      ja: "レッスンごとに英単語カードを表示する学習アプリ。カードはデータから JavaScript で生成しています。",
      en: "A vocabulary app that shows word cards by lesson. The cards are generated from data with JavaScript.",
    },
    tech: ["JavaScript", "daisyUI"],
    live: "https://shahid-97-ahamed.github.io/english-dictionary/",
    code: "https://github.com/Shahid-97-Ahamed/english-dictionary",
  },
];

// What I'm learning now, in order.
// status: "done" = finished, "now" = learning now, "next" = planned
export const learning: { topic: string; detail: Text; status: "done" | "now" | "next" }[] = [
  {
    topic: "TypeScript",
    detail: { ja: "型、ジェネリクス、OOP", en: "Types, generics, OOP" },
    status: "done",
  },
  {
    topic: "Node.js",
    detail: { ja: "イベントループ、非同期処理、コアモジュール", en: "Event loop, async code, core modules" },
    status: "done",
  },
  {
    topic: "Express",
    detail: { ja: "REST API、ミドルウェア、レイヤー構成、Zod", en: "REST APIs, middleware, layered structure, Zod" },
    status: "done",
  },
  {
    topic: "PostgreSQL",
    detail: { ja: "SQL、正規化、JOIN、インデックス", en: "SQL, normalization, JOINs, indexes" },
    status: "now",
  },
  {
    topic: "Next.js / ORM",
    detail: { ja: "Next.js と Drizzle ORM でのアプリ開発", en: "Building apps with Next.js and Drizzle ORM" },
    status: "next",
  },
  {
    topic: "Docker / CI/CD",
    detail: { ja: "コンテナと自動デプロイ", en: "Containers and automatic deployment" },
    status: "next",
  },
];

export const skills: { group: Text; items: string[] }[] = [
  {
    group: { ja: "フロントエンド", en: "Frontend" },
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "React Router", "Tailwind CSS", "daisyUI"],
  },
  {
    group: { ja: "バックエンド", en: "Backend" },
    items: ["Node.js", "Express", "REST API"],
  },
  {
    group: { ja: "データベース", en: "Database" },
    items: ["PostgreSQL"],
  },
  {
    group: { ja: "ツール", en: "Tools" },
    items: ["Git", "GitHub", "VS Code", "Figma", "Vercel", "Neon"],
  },
  {
    group: { ja: "言語", en: "Languages" },
    items: ["日本語 (N2)", "English (business)", "Bengali (native)"],
  },
];

// Education and work history, newest first. Please check the names and years.
export const education: { year: string; text: Text }[] = [
  {
    year: "2026 –",
    text: { ja: "Programming Hero「Next Level」フルスタック開発コース 受講中", en: "Programming Hero \"Next Level\" full-stack course (in progress)" },
  },
  {
    year: "2025",
    text: { ja: "Webクリエイター能力認定試験 エキスパート 合格", en: "Passed Web Creator Certification (Expert)" },
  },
  {
    year: "2024 – 2026",
    text: { ja: "東京マルチ・AI専門学校 Webエンジニア科 卒業", en: "Tokyo Multi AI Vocational School, Web Engineering (graduated)" },
  },
  {
    year: "2022 – 2024",
    text: { ja: "王子国際語学院 日本語科 修了", en: "Oji International Language School, Japanese course" },
  },
  {
    year: "2015 – 2020",
    text: { ja: "Government Titumir College 化学専攻（バングラデシュ）", en: "Government Titumir College, Chemistry (Bangladesh)" },
  },
];

export const work: { year: string; text: Text }[] = [
  {
    year: "2026 –",
    text: { ja: "楽天モバイル 店舗スタッフ（派遣）― 料金プランの説明、店舗事務", en: "Rakuten Mobile, store staff (agency) - explaining plans, store office work" },
  },
  {
    year: "2023 – 2026",
    text: { ja: "ファミリーマート アルバイト ― 接客、店舗運営", en: "FamilyMart, part-time - customer service, store operations" },
  },
  {
    year: "2022 – 2023",
    text: { ja: "はま寿司 アルバイト ― ホール業務", en: "Hama Sushi, part-time - restaurant service" },
  },
  {
    year: "2020 – 2022",
    text: { ja: "ACI Logistics Limited ― カスタマー対応マネージャー（バングラデシュ）", en: "ACI Logistics Limited, Customer Response Manager (Bangladesh)" },
  },
];

// Words used in headings and buttons
export const ui = {
  nav: {
    about: { ja: "自己紹介", en: "About" },
    projects: { ja: "制作物", en: "Projects" },
    learning: { ja: "学習状況", en: "Learning" },
    skills: { ja: "スキル", en: "Skills" },
    history: { ja: "経歴", en: "History" },
    contact: { ja: "連絡先", en: "Contact" },
  },
  furigana: { ja: "ふりがな", en: "Reading" },
  name: { ja: "氏名", en: "Name" },
  role: { ja: "希望職種", en: "Position" },
  location: { ja: "所在地", en: "Location" },
  japanese: { ja: "日本語", en: "Japanese" },
  english: { ja: "英語", en: "English" },
  photo: { ja: "写真", en: "Photo" },
  seeProjects: { ja: "制作物を見る", en: "See my projects" },
  contactMe: { ja: "連絡する", en: "Contact me" },
  strengths: { ja: "強み", en: "Strengths" },
  featured: { ja: "メインの制作物", en: "Main project" },
  points: { ja: "工夫した点", en: "What I worked on" },
  others: { ja: "その他の制作物", en: "Other projects" },
  live: { ja: "サイトを見る", en: "Live site" },
  code: { ja: "コード", en: "Code" },
  status: {
    done: { ja: "完了", en: "Done" },
    now: { ja: "学習中", en: "Learning now" },
    next: { ja: "これから", en: "Next" },
  },
  education: { ja: "学歴・資格", en: "Education & certificates" },
  end: { ja: "以上", en: "End" },
  lineName: { ja: "フルスタック線", en: "Full-stack Line" },
  here: { ja: "現在地", en: "You are here" },
  snippet: { ja: "「1日1回」を守る SQL", en: "The SQL that keeps it once a day" },
  work: { ja: "職歴", en: "Work" },
  contactText: {
    ja: "ご連絡はメールでお願いします。面接のご相談もお気軽にどうぞ。",
    en: "Please contact me by email. I'm happy to talk about interviews.",
  },
};
