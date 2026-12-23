// All text and links on the site live in this file.
// To change something, edit it here. You don't need to touch the components.
// Every text has an English (en) and a Japanese (ja) version.

export type Lang = "en" | "ja";
export type Text = { en: string; ja: string };

// ---------------------------------------------------------------- Profile

export const profile = {
  nameEn: "Ahamed Shahid",
  nameKana: "アハメド シャヒド",
  photo: "/profile.jpg",
  role: { en: "Full-Stack Web Engineer", ja: "フルスタックWebエンジニア" },
  location: { en: "Japan (can relocate to Tokyo)", ja: "日本在住（東京への転居可）" },
  japanese: { en: "Business conversation (studying for JLPT N1)", ja: "ビジネス会話レベル（JLPT N1 勉強中）" },
  english: { en: "Professional working proficiency", ja: "ビジネスレベル" },
  intro: {
    en: "I build web apps from the screen to the database: React and TypeScript on the front, Node.js, Express and PostgreSQL on the back. I care about apps that are easy to use and data that stays correct.",
    ja: "React と TypeScript で画面を作り、Node.js・Express・PostgreSQL で API とデータベースまで作る、フルスタックの Web エンジニアです。使いやすい画面と、正しく守られるデータを大切にしています。",
  },
  resume: "/Shahid_Ahamed_Resume.pdf",
  email: "shahid.07ahamed@gmail.com",
  phone: "+81 70-1495-1995",
  phoneLink: "tel:+817014951995",
  whatsapp: "https://wa.me/817014951995",
  github: "https://github.com/Shahid-97-Ahamed",
  linkedin: "https://www.linkedin.com/in/shahid-ahamed-dev/",
};

// ---------------------------------------------------------------- About

export const about = {
  journey: {
    title: { en: "My journey", ja: "これまでの道のり" },
    text: {
      en: "I studied chemistry at college in Bangladesh, then worked in customer relations at a logistics company. In 2022 I moved to Japan, studied Japanese at a language school, and worked part-time at Hama Sushi and FamilyMart while I studied. From 2024 to 2026 I studied web engineering at Tokyo Multi AI College. Today I work at Rakuten Mobile and spend my free time on a full-stack course, where I finished TypeScript, Node.js and Express and am now learning PostgreSQL.",
      ja: "バングラデシュのカレッジで化学を学んだあと、物流会社で顧客対応の仕事をしました。2022年に来日し、日本語学校に通いながら、はま寿司やファミリーマートでアルバイトをしました。2024年から2026年まで Tokyo Multi AI College で Web エンジニアリングを学び、現在は楽天モバイルで働きながら、フルスタック開発のコースで学習を続けています。TypeScript・Node.js・Express を終え、今は PostgreSQL を勉強しています。",
    },
  },
  work: {
    title: { en: "Work I enjoy", ja: "好きな仕事" },
    text: {
      en: "I enjoy the part of an app that users never see but always feel: the API rules, the database design, and making sure two people can't book the last seat at the same time. I also like turning complicated things into simple screens, something I practise every day when I explain phone plans to customers.",
      ja: "ユーザーには見えないけれど、必ず影響する部分が好きです。API のルール、データベースの設計、そして「最後の1席を2人が同時に予約できない」ようにする仕組みなどです。また、複雑なことをシンプルな画面にすることも好きです。これは楽天モバイルで料金プランを説明するときに毎日練習しています。",
    },
  },
  hobbies: {
    title: { en: "Outside programming", ja: "プログラミング以外" },
    text: {
      en: "I love cricket and sports. Playing with friends on weekends is how I recharge, and team sports taught me that a good team shares the work and supports each other when things go wrong.",
      ja: "クリケットやスポーツが大好きです。週末に友達とプレーすると元気になります。チームスポーツから、良いチームは役割を分担し、うまくいかないときこそ助け合うものだと学びました。",
    },
  },
  personality: [
    { en: "Patient with bugs", ja: "バグに粘り強い" },
    { en: "Explains things simply", ja: "分かりやすく説明する" },
    { en: "Learns every day", ja: "毎日学ぶ" },
    { en: "Team player", ja: "チームで動ける" },
  ],
};

// ---------------------------------------------------------------- Skills
// icon = the name of a Simple Icons logo (see components/SkillIcon.tsx).
// level: "use" = I have used it in projects, "learning" = I'm learning it now

export type Skill = { name: string; icon?: string; level: "use" | "learning" };

export const skills: { group: Text; items: Skill[] }[] = [
  {
    group: { en: "Frontend", ja: "フロントエンド" },
    items: [
      { name: "React", icon: "react", level: "use" },
      { name: "TypeScript", icon: "typescript", level: "use" },
      { name: "JavaScript", icon: "javascript", level: "use" },
      { name: "Next.js", icon: "nextdotjs", level: "learning" },
      { name: "React Router", icon: "reactrouter", level: "use" },
      { name: "HTML5", icon: "html5", level: "use" },
      { name: "CSS", icon: "css", level: "use" },
      { name: "Tailwind CSS", icon: "tailwindcss", level: "use" },
      { name: "daisyUI", icon: "daisyui", level: "use" },
    ],
  },
  {
    group: { en: "Backend", ja: "バックエンド" },
    items: [
      { name: "Node.js", icon: "nodedotjs", level: "use" },
      { name: "Express", icon: "express", level: "use" },
      { name: "REST API", level: "use" },
      { name: "JWT", icon: "jsonwebtokens", level: "use" },
      { name: "Zod", icon: "zod", level: "use" },
      { name: "NestJS", icon: "nestjs", level: "learning" },
    ],
  },
  {
    group: { en: "Database", ja: "データベース" },
    items: [
      { name: "PostgreSQL", icon: "postgresql", level: "use" },
      { name: "MySQL", icon: "mysql", level: "use" },
      { name: "Neon", icon: "neon", level: "use" },
      { name: "Drizzle ORM", icon: "drizzle", level: "learning" },
    ],
  },
  {
    group: { en: "Tools", ja: "ツール" },
    items: [
      { name: "Git", icon: "git", level: "use" },
      { name: "GitHub", icon: "github", level: "use" },
      { name: "Vite", icon: "vite", level: "use" },
      { name: "Postman", icon: "postman", level: "use" },
      { name: "Vercel", icon: "vercel", level: "use" },
      { name: "Linux", icon: "linux", level: "use" },
      { name: "Docker", icon: "docker", level: "learning" },
    ],
  },
];

// ---------------------------------------------------------------- Learning line
// When you finish a topic, change ONLY this line to the next topic name.

export const currentTopic = "Drizzle ORM";

export const learning: { topic: string; detail: Text }[] = [
  { topic: "TypeScript", detail: { en: "Types, generics, OOP", ja: "型、ジェネリクス、OOP" } },
  { topic: "Node.js", detail: { en: "Event loop, async code", ja: "イベントループ、非同期処理" } },
  { topic: "Express", detail: { en: "REST APIs, middleware, Zod", ja: "REST API、ミドルウェア、Zod" } },
  { topic: "PostgreSQL", detail: { en: "SQL, JOINs, indexes", ja: "SQL、JOIN、インデックス" } },
    { topic: "Drizzle ORM", detail: { en: "Schema, migrations, type-safe queries", ja: "スキーマ、マイグレーション、型安全なクエリ" } },
  { topic: "Next.js", detail: { en: "App Router, server components", ja: "App Router、サーバーコンポーネント" } },
  { topic: "Docker", detail: { en: "Containers, CI/CD", ja: "コンテナ、CI/CD" } },
];

// ---------------------------------------------------------------- Education

export const education: { period: string; school: string; course: Text; detail: Text }[] = [
  {
    period: "2024.4 – 2026.3",
    school: "Tokyo Multi AI College",
    course: { en: "Web Engineering (graduated)", ja: "Webエンジニアリング科 卒業" },
    detail: {
      en: "Two years of web development: HTML, CSS, JavaScript, React, Node.js, databases and team projects. Passed the Web Creator Certification (Expert) in 2025.",
      ja: "HTML・CSS・JavaScript・React・Node.js・データベース、チーム開発などを2年間学びました。2025年にWebクリエイター能力認定試験（エキスパート）に合格。",
    },
  },
  {
    period: "2022.10 – 2024.3",
    school: "Oji International Language Institute",
    course: { en: "Japanese course (completed)", ja: "日本語コース 修了" },
    detail: {
      en: "Full-time Japanese study in Tokyo. Today I hold JLPT N2 and I'm studying for N1.",
      ja: "東京で日本語を学びました。現在は JLPT N2 を取得し、N1 を勉強中です。",
    },
  },
  {
    period: "2015.1 – 2020.11",
    school: "Government Titumir College (Bangladesh)",
    course: { en: "Chemistry (left without a degree)", ja: "化学専攻（学位未取得で退学）" },
    detail: {
      en: "Studied chemistry, which taught me to test one thing at a time, a habit I now use when debugging.",
      ja: "化学を学び、一つずつ条件を変えて確かめる習慣が身につきました。今はデバッグに活かしています。",
    },
  },
  {
    period: "2012.8 – 2014.6",
    school: "Milestone College (Bangladesh)",
    course: { en: "Higher Secondary Certificate (HSC)", ja: "後期中等教育課程 卒業（HSC取得）" },
    detail: { en: "Science group.", ja: "理系コース。" },
  },
];

// ---------------------------------------------------------------- Experience

export const work: { period: string; company: string; role: Text; points: Text[] }[] = [
  {
    period: "2026.7 – now",
    company: "Rakuten Mobile",
    role: { en: "Shop staff (R-Crew)", ja: "ショップスタッフ（R-Crew）" },
    points: [
      { en: "Explain phone plans and services to customers in Japanese", ja: "料金プランやサービスを日本語で分かりやすく説明" },
      { en: "SIM/eSIM activation and number transfer (MNP) procedures", ja: "SIM・eSIMの開通、MNPの手続き" },
    ],
  },
  {
    period: "2024.7 – 2026.2",
    company: "FamilyMart",
    role: { en: "Store staff (part-time)", ja: "店舗スタッフ（アルバイト）" },
    points: [{ en: "Customer service, register and store care, while studying full-time", ja: "専門学校と両立しながら、接客・レジ・店舗管理" }],
  },
  {
    period: "2022.11 – 2024.6",
    company: "Hama Sushi",
    role: { en: "Floor staff (part-time)", ja: "ホールスタッフ（アルバイト）" },
    points: [{ en: "Customer service and daily teamwork in a busy restaurant", ja: "忙しい店舗での接客とチームでの運営" }],
  },
  {
    period: "2020.9 – 2022.8",
    company: "ACI Logistics Limited (Bangladesh)",
    role: { en: "Customer Relationship Management", ja: "顧客関係管理（CRM）担当" },
    points: [{ en: "Handled customer questions and passed their needs to the right team", ja: "お客様の問い合わせ対応と、社内の担当部署への連携" }],
  },
];

// ---------------------------------------------------------------- Projects

export type Project = {
  slug: string;
  name: string;
  image: string;
  extraImage?: string;
  tagline: Text;
  description: Text;
  tech: string[];
  live: string;
  clientRepo: string;
  challenges: { title: Text; text: Text }[];
  future: Text[];
};

export const projects: Project[] = [
  {
    slug: "eventhive",
    name: "EventHive",
    image: "/projects/eventhive.jpg",
    extraImage: "/projects/eventhive-detail.jpg",
    tagline: { en: "Event booking app with two user roles", ja: "2つの権限を持つイベント予約アプリ" },
    description: {
      en: "A full-stack event booking app. Attendees search events, book tickets and cancel them. Organizers create, edit and delete their own events and see how many seats are sold. The API uses a layered structure (route, controller, service, repository), JWT login, Zod validation and PostgreSQL transactions.",
      ja: "イベントを検索して予約できるフルスタックアプリです。参加者はチケットの予約・キャンセル、主催者は自分のイベントの作成・編集・削除と販売数の確認ができます。API はレイヤー構成（route・controller・service・repository）で、JWT 認証、Zod による入力チェック、PostgreSQL のトランザクションを使っています。",
    },
    tech: ["React", "TypeScript", "React Router", "Tailwind CSS", "Express", "PostgreSQL", "JWT", "Zod", "Vercel", "Neon"],
    live: "https://event-managements-seven.vercel.app",
    clientRepo: "https://github.com/Shahid-97-Ahamed/Event-Managements/tree/main/eventhive-client",
    challenges: [
      {
        title: { en: "Two people booking the last seat", ja: "最後の1席を2人が同時に予約" },
        text: {
          en: "Checking seats with a SELECT and then updating is not safe when two requests come at once. I put the booking in a transaction and update seats only WHERE available_seats >= tickets, so the database itself stops overselling.",
          ja: "SELECT で確認してから更新するだけでは、同時のリクエストに対応できません。予約をトランザクションにまとめ、「available_seats >= 予約数」の条件付きで座席を更新することで、DB 自身が売り過ぎを防ぐようにしました。",
        },
      },
      {
        title: { en: "Every booking returned \"Route not found\"", ja: "予約APIがすべて「Route not found」" },
        text: {
          en: "The bookings router was registered after the 404 handler. Express runs middleware in order, so the 404 handler caught every request first. Moving the route above it fixed the bug.",
          ja: "bookings のルートが 404 ハンドラーの後に登録されていました。Express は登録順に実行するため、404 が先にすべてを受け取っていました。ルートを前に移して解決しました。",
        },
      },
      {
        title: { en: "Deploying two apps from one repo", ja: "1つのリポジトリから2つのアプリを公開" },
        text: {
          en: "The API and the client live in one repo, so I deployed them as two Vercel projects with different root folders and connected them with environment variables.",
          ja: "API とクライアントが同じリポジトリにあるため、Vercel で別々のプロジェクトとして公開し、環境変数でつなぎました。",
        },
      },
    ],
    future: [
      { en: "Allow only attendees to book through the API (authorize middleware)", ja: "予約APIを参加者だけに制限する" },
      { en: "Automated tests for the booking rules with Vitest and Supertest", ja: "Vitest と Supertest で予約ルールのテスト" },
      { en: "Pagination and indexes for many events", ja: "イベントが増えたときのページネーションとインデックス" },
      { en: "Email confirmation and a waiting list for sold-out events", ja: "予約確認メールと満席時のキャンセル待ち" },
    ],
  },
  {
    slug: "uranai-daily",
    name: "Uranai Daily (占いデイリー)",
    image: "/projects/uranai.jpg",
    extraImage: "/projects/uranai-omikuji.jpg",
    tagline: { en: "Daily horoscope ranking and omikuji", ja: "毎日の星座ランキングとおみくじ" },
    description: {
      en: "A Japanese-style web app with a daily ranking of the 12 zodiac signs, a sign lookup from your birthday, and an omikuji (fortune slip) you can draw once a day. No login is needed.",
      ja: "12星座の毎日のランキング、誕生日から星座を調べる機能、1日1回引けるおみくじがある Web アプリです。ログインは不要です。",
    },
    tech: ["React", "TypeScript", "React Router", "Tailwind CSS", "daisyUI", "Express", "PostgreSQL", "Vercel", "Neon"],
    live: "https://uranai-daily-vyqo.vercel.app",
    clientRepo: "https://github.com/Shahid-97-Ahamed/uranai-daily/tree/main/client",
    challenges: [
      {
        title: { en: "The same ranking for everyone, without a database", ja: "DBなしで全員に同じランキング" },
        text: {
          en: "I used a random generator seeded with the date, so every visitor sees the same ranking on the same day and a new one tomorrow.",
          ja: "日付をシードにした乱数を使い、同じ日は誰が見ても同じランキング、次の日は新しいランキングになるようにしました。",
        },
      },
      {
        title: { en: "Only one omikuji per day", ja: "おみくじは1日1回だけ" },
        text: {
          en: "A UNIQUE constraint on (visitor, date) with INSERT ... ON CONFLICT DO NOTHING means only one draw is saved, even if a user clicks many times at once.",
          ja: "（訪問者, 日付）に UNIQUE 制約をつけ、INSERT ... ON CONFLICT DO NOTHING を使うことで、同時に何度押しても1件だけ保存されます。",
        },
      },
      {
        title: { en: "TypeScript build error on Vercel", ja: "Vercel での TypeScript ビルドエラー" },
        text: {
          en: "The build worked locally but failed on Vercel with TypeScript 7. I moved to the stable 5.9 version and the deploy passed.",
          ja: "ローカルでは動くのに、Vercel では TypeScript 7 でビルドが失敗しました。安定版の 5.9 に戻して解決しました。",
        },
      },
    ],
    future: [
      { en: "History of past omikuji results for each visitor", ja: "過去のおみくじ結果の履歴" },
      { en: "Share card images for social media", ja: "SNS用のシェア画像" },
      { en: "English version of the content", ja: "英語版のコンテンツ" },
    ],
  },
  {
    slug: "digitools",
    name: "DigiTools Premium",
    image: "/projects/digitools.jpg",
    tagline: { en: "Digital tools marketplace with a working cart", ja: "カート機能付きのデジタルツールストア" },
    description: {
      en: "A single-page store where users browse premium digital tools, add them to a cart, see the total update live and check out. Products load from a JSON file, and every action shows a toast message.",
      ja: "デジタルツールを選んでカートに入れ、合計金額をリアルタイムで確認し、購入まで進めるシングルページのストアです。商品は JSON から読み込み、操作ごとにトースト通知を表示します。",
    },
    tech: ["React", "Vite", "Tailwind CSS", "daisyUI", "React-Toastify", "JSON"],
    live: "https://digitools-premium-f33e87.netlify.app/",
    clientRepo: "https://github.com/Shahid-97-Ahamed/DigiTools",
    challenges: [
      {
        title: { en: "Sharing cart data between components", ja: "コンポーネント間でカートを共有" },
        text: {
          en: "The navbar count, the product list and the cart all need the same data, so I lifted the cart state up to the App component and passed it down.",
          ja: "ナビの件数、商品一覧、カートが同じデータを使うため、カートの state を App に持ち上げて props で渡しました。",
        },
      },
      {
        title: { en: "Stopping duplicate items", ja: "同じ商品の重複を防ぐ" },
        text: {
          en: "I check the cart before adding, so the same tool can't be added twice, and show a toast to explain why.",
          ja: "追加する前にカートを確認して同じ商品を2回入れられないようにし、トーストで理由を表示しました。",
        },
      },
    ],
    future: [
      { en: "Save the cart in localStorage", ja: "カートを localStorage に保存" },
      { en: "Real checkout with a backend and payments", ja: "バックエンドと決済を使った本物の購入処理" },
    ],
  },
];

// ---------------------------------------------------------------- Blog

export type Post = {
  slug: string;
  date: string;
  minutes: number;
  title: Text;
  summary: Text;
  body: Text[];
};

export const posts: Post[] = [
  {
    slug: "chemistry-to-code",
    date: "2026-12-10",
    minutes: 4,
    title: { en: "From a chemistry class to writing code in Japan", ja: "化学の教室から、日本でコードを書くまで" },
    summary: {
      en: "How I moved from chemistry in Bangladesh to web development in Japan, one step at a time.",
      ja: "バングラデシュの化学から日本のWeb開発へ、一歩ずつ進んできた話。",
    },
    body: [
      {
        en: "I started college in Bangladesh studying chemistry. I liked experiments: change one thing, watch what happens, write it down. I didn't finish the degree, and in 2020 I started working in customer relations at a logistics company.",
        ja: "バングラデシュのカレッジで化学を学び始めました。実験が好きでした。条件を一つ変えて、結果を見て、記録する。学位は取らずに、2020年から物流会社で顧客対応の仕事を始めました。",
      },
      {
        en: "In 2022 I came to Japan. The first year was Japanese school in the morning and part-time work at Hama Sushi in the evening. I learned more Japanese from customers than from textbooks, and I learned how a busy team works together.",
        ja: "2022年に来日しました。最初の1年は、朝は日本語学校、夜ははま寿司でアルバイト。教科書よりお客様から日本語を学び、忙しいチームがどう協力するかを学びました。",
      },
      {
        en: "In 2024 I entered a web engineering school while working at FamilyMart. The first time a page I wrote showed up in the browser, it felt like a chemistry experiment that finally worked. Debugging felt familiar too: change one thing, check the result.",
        ja: "2024年、ファミリーマートで働きながら Web エンジニアリングの専門学校に入学しました。自分で書いたページが初めてブラウザに表示されたとき、実験がやっと成功したような気持ちになりました。デバッグも、条件を一つ変えて結果を確かめる、化学と同じでした。",
      },
      {
        en: "Today I work at Rakuten Mobile and study a full-stack course after work. I have two full-stack apps online, and my next stop on the line is Next.js. The path was not straight, but every stop taught me something I still use.",
        ja: "今は楽天モバイルで働きながら、仕事の後にフルスタックのコースで勉強しています。公開中のフルスタックアプリは2つ。次の駅は Next.js です。まっすぐな道ではありませんでしたが、どの駅でも今役に立つことを学びました。",
      },
    ],
  },
  {
    slug: "bug-behind-404",
    date: "2026-12-02",
    minutes: 3,
    title: { en: "The bug that hid behind a 404", ja: "404 の後ろに隠れていたバグ" },
    summary: {
      en: "Every booking request in my app said \"Route not found\". The cause was one line in the wrong place.",
      ja: "予約のリクエストがすべて「Route not found」。原因は、場所を間違えた1行でした。",
    },
    body: [
      {
        en: "While connecting the EventHive frontend to my API, the \"My bookings\" page kept showing an error: Route not found. The route file looked correct, the controller looked correct, and Postman gave the same 404.",
        ja: "EventHive のフロントと API をつないでいたとき、「My bookings」ページに「Route not found」というエラーが出続けました。ルートのファイルも controller も正しく見え、Postman でも同じ 404 でした。",
      },
      {
        en: "I checked one thing at a time. The events routes worked. Only bookings failed. Then I opened app.ts and saw it: the bookings router was registered after the 404 handler.",
        ja: "一つずつ確認しました。events のルートは動く。bookings だけが失敗する。そして app.ts を開いて気づきました。bookings のルートが 404 ハンドラーの後に登録されていたのです。",
      },
      {
        en: "Express runs middleware in the order you register it. A 404 handler without a path catches every request that reaches it, so the bookings router never had a chance. I moved it above the 404 handler and every request worked.",
        ja: "Express はミドルウェアを登録した順に実行します。パスのない 404 ハンドラーは届いたリクエストをすべて受け取るので、bookings のルートには一度も届いていませんでした。404 の前に移すと、すべて動きました。",
      },
      {
        en: "Now I always keep this order in app.ts: middleware, routes, 404, error handler. It was a small bug, but it taught me to read the order of code, not only the code itself.",
        ja: "今は app.ts で必ず「ミドルウェア → ルート → 404 → エラーハンドラー」の順にしています。小さなバグでしたが、コードの中身だけでなく、順番も読むことを学びました。",
      },
    ],
  },
  {
    slug: "three-deploy-errors",
    date: "2026-12-01",
    minutes: 3,
    title: { en: "One evening, three deploy errors", ja: "一晩で3つのデプロイエラー" },
    summary: {
      en: "My first full-stack deploy on Vercel broke three different ways. Here is what each error meant.",
      ja: "初めてのフルスタックデプロイは、3つの違う形で失敗しました。それぞれのエラーの意味。",
    },
    body: [
      {
        en: "Error one: the API build failed on Vercel with \"Cannot find type definition file for node\". It worked on my computer, so I guessed the problem was the environment, not my code. Vercel was using TypeScript 7. I moved to 5.9 and the build passed.",
        ja: "1つ目：API のビルドが Vercel で「Cannot find type definition file for node」で失敗。手元では動いたので、コードではなく環境の問題だと考えました。Vercel は TypeScript 7 を使っていたので、5.9 に戻すと成功しました。",
      },
      {
        en: "Error two: the site opened, but showed \"Failed to fetch\". I opened the API URL directly in the browser and got DEPLOYMENT_NOT_FOUND. The URL in my environment variable pointed to a project that didn't exist. The real URL was different.",
        ja: "2つ目：サイトは開くのに「Failed to fetch」。API の URL をブラウザで直接開くと DEPLOYMENT_NOT_FOUND。環境変数の URL が存在しないプロジェクトを指していて、本当の URL は別でした。",
      },
      {
        en: "Error three: Vercel would not save VITE_API_URL as a secret. Variables that start with VITE_ are built into the browser code, so anyone can read them. An API address is not a secret, so I saved it as a normal config value and redeployed.",
        ja: "3つ目：VITE_API_URL を Secret として保存できませんでした。VITE_ で始まる変数はブラウザのコードに入るので、誰でも読めます。API の URL は秘密ではないので、通常の設定値として保存し、再デプロイしました。",
      },
      {
        en: "Three errors, one lesson: read the message, then test the smallest thing you can. Opening a URL directly in the browser solved more than any guess.",
        ja: "3つのエラーから学んだことは1つ。メッセージを読み、一番小さなことから確かめる。URL をブラウザで直接開くことが、どんな推測よりも役に立ちました。",
      },
    ],
  },
];

// ---------------------------------------------------------------- Video resume
// Upload your video to YouTube, then paste only the ID here.
// Example: https://www.youtube.com/watch?v=AbCdEf12345  ->  "AbCdEf12345"

export const video = {
  youtubeId: "",
};

// ---------------------------------------------------------------- Words used in the UI

export const ui = {
  nav: {
    about: { en: "About", ja: "自己紹介" },
    skills: { en: "Skills", ja: "スキル" },
    projects: { en: "Projects", ja: "制作物" },
    learning: { en: "Learning", ja: "学習" },
    education: { en: "Education", ja: "学歴" },
    experience: { en: "Experience", ja: "職歴" },
    blog: { en: "Blog", ja: "ブログ" },
    video: { en: "Video", ja: "動画" },
    contact: { en: "Contact", ja: "連絡先" },
  },
  reading: { en: "Reading", ja: "ふりがな" },
  name: { en: "Name", ja: "氏名" },
  role: { en: "Position", ja: "職種" },
  location: { en: "Location", ja: "所在地" },
  japanese: { en: "Japanese", ja: "日本語" },
  english: { en: "English", ja: "英語" },
  viewResume: { en: "View resume", ja: "履歴書を見る" },
  downloadResume: { en: "Download resume", ja: "履歴書をダウンロード" },
  personality: { en: "In four words", ja: "4つのキーワード" },
  used: { en: "Used in projects", ja: "使用経験あり" },
  learningNow: { en: "Learning", ja: "学習中" },
  lineName: { en: "Full-stack Line", ja: "フルスタック線" },
  here: { en: "You are here", ja: "現在地" },
  done: { en: "Done", ja: "完了" },
  next: { en: "Next", ja: "これから" },
  learningText: {
    en: "My learning path drawn as a Tokyo train line. Each technology is a station.",
    ja: "学習の道のりを東京の路線図のように描きました。技術ひとつが一つの駅です。",
  },
  details: { en: "View details", ja: "詳細を見る" },
  live: { en: "Live site", ja: "サイトを見る" },
  code: { en: "Client code", ja: "クライアントのコード" },
  techStack: { en: "Tech stack", ja: "使用技術" },
  overview: { en: "Overview", ja: "概要" },
  challenges: { en: "Challenges I faced", ja: "苦労した点と解決方法" },
  future: { en: "Improvements and future plans", ja: "今後の改善と計画" },
  backProjects: { en: "Back to projects", ja: "制作物に戻る" },
  backBlog: { en: "Back to blog", ja: "ブログに戻る" },
  read: { en: "Read story", ja: "読む" },
  minRead: { en: "min read", ja: "分で読めます" },
  blogText: { en: "Real stories from my journey and my projects.", ja: "これまでの道のりと開発の中の、本当にあった話。" },
  videoText: {
    en: "A two-minute introduction: who I am, my journey, what I learned and what I will learn next.",
    ja: "2分の自己紹介動画：私について、これまでの道のり、学んだこと、これから学ぶこと。",
  },
  videoSoon: { en: "Video resume coming soon", ja: "動画は準備中です" },
  contactText: {
    en: "The fastest way to reach me is email or WhatsApp. I usually reply within a day.",
    ja: "メールか WhatsApp が一番早く届きます。通常1日以内に返信します。",
  },
  email: { en: "Email", ja: "メール" },
  phone: { en: "Phone", ja: "電話" },
  formName: { en: "Your name", ja: "お名前" },
  formMessage: { en: "Message", ja: "メッセージ" },
  formSend: { en: "Send by email", ja: "メールで送る" },
  formNote: { en: "This opens your email app with the message filled in.", ja: "メールアプリが開き、内容が入力された状態になります。" },
  notFound: { en: "Page not found", ja: "ページが見つかりません" },
  home: { en: "Back to home", ja: "トップに戻る" },
  menu: { en: "Menu", ja: "メニュー" },
};
