import type { Metadata } from "next";
import type { ReactNode } from "react";
import PrintButton from "./PrintButton";

export const metadata: Metadata = {
  title: "蘇怡姍 Nicole｜前端工程師履歷",
  description:
    "蘇怡姍 Nicole Su 的前端工程師履歷，具 React、TypeScript、Next.js 與產品 MVP 開發經驗。",
};

const skillTags = [
  "React.js",
  "TypeScript",
  "Next.js",
  "JavaScript",
  "Responsive UI",
  "RESTful API",
  "GraphQL",
  "Redux toolkit",
  "Git / GitHub",
  "CI/CD",
];

const jobs = [
  {
    title: "前端工程師｜遊戲橘子數位科技股份有限公司",
    company: "企業內部系統與平台改造",
    date: "2025.10 – 至今",
    stack:
      "React · TypeScript · RESTful API · Vite · CI/CD · GitHub Copilot · Kiro",
    achievements: [
      "開發並維護支援人力資源、行政及營運流程的企業表單管理系統，與 SA 合作將業務需求轉化為可擴展的前端功能。",
      "整合 RESTful API，設計可重複使用的 UI 元件，持續改善內部應用操作體驗與維護效率。",
      "擔任內部社群平台改造專案負責人：完成既有功能盤點、技術選型、架構規劃、元件結構設計與開發里程碑安排。",
      "建立 CI/CD 流程與開發規範，協調各階段實作與交付；導入 GitHub Copilot、Kiro 輔助程式生成、重構及文件整理，並保留人工審查。",
      "透過元件重用、流程標準化與 AI 輔助工程實務，將剩餘交付期由原估 4 個月縮短至約 2 個月，並較原計畫提前約 2 個月交付。",
    ],
  },
  {
    title: "前端工程師｜碩誠國際股份有限公司",
    company: "派駐大型遊戲公司｜內部表單系統",
    date: "2025.01 – 2025.09",
    stack: "React · JavaScript",
    achievements: [
      "使用 React 開發與維護企業內部表單系統，依需求調整前端功能並協助處理既有問題。",
    ],
  },
  {
    title: "軟體工程師｜英屬維京群島商幫你優股份有限公司台灣分公司",
    company: "社群共學平台",
    date: "2021.10 – 2024.06",
    stack: "React · React Native · Next.js · Ant Design · GraphQL",
    achievements: [
      "使用 React 與 styled-components 開發及維護社群平台網頁功能，並以 React Native 維護行動 App。",
      "使用 Next.js 與 Ant Design 開發後台管理介面，與後端協作制定及串接 GraphQL API。",
      "參與需求可行性評估，與團隊釐清使用情境及實作範圍。",
    ],
  },
  {
    title: "網頁前端工程師｜和泰聯網股份有限公司",
    company: "企業簽單後台管理系統",
    date: "2021.03 – 2021.07",
    stack: "React · API · 權限介面",
    achievements: [
      "負責前端任務拆分與時程規劃，設計平台介面及操作流程，依登入者身分呈現對應權限介面。",
      "與後端團隊共同制定 API 規格並完成串接。",
    ],
  },
  {
    title: "網頁前端工程師｜緯創軟體股份有限公司",
    company: "電競社群平台",
    date: "2020.03 – 2021.03",
    stack: "React · UI/UX 協作 · REST API",
    achievements: [
      "與 UI/UX 設計師及後端工程師合作開發 Blog、Explore、Team、Club 與 Player 等模組。",
      "實作文章分類搜尋、留言互動、收藏、玩家／隊伍探索、追蹤及社群成員管理等功能，並串接後端 API。",
    ],
  },
  {
    title: "前端工程師｜精誠資訊股份有限公司",
    company: "臺灣銀行端末系統翻新",
    date: "2019.07 – 2020.03",
    stack: "Angular",
    achievements: ["使用 Angular 開發銀行端末系統前端頁面，參與既有系統翻新。"],
  },
];

const experienceFit = [
  [
    "可操作 MVP",
    "具備從需求拆解、互動介面、狀態管理到核心流程交付的實作經驗。",
  ],
  ["工程品質", "有元件化、API 串接、CI/CD、程式審查與跨團隊協作經驗。"],
  [
    "AI 協作",
    "實際使用 GitHub Copilot 與 Kiro 輔助開發，透過提示模板與規範化流程提升一致性；產出仍需人工檢查與驗證。",
  ],
  [
    "安全意識",
    "理解 XSS、輸入驗證、敏感資料保存及前後端權限邊界等風險，會依 MVP 架構界定前端可處理與必須由後端落實的防護。",
  ],
];

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mb-7 print:mb-[18px]">
      <div className="mb-3 flex items-center gap-2.5">
        <h2 className="shrink-0 text-[13px] font-extrabold tracking-[0.16em] text-[#414a36]">
          {title}
        </h2>
        <span className="h-px flex-1 bg-soft-beige" />
      </div>
      {children}
    </section>
  );
}

function SkillGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-3">
      <h3 className="mb-0.5 text-[11px] font-bold text-warm-brown">{title}</h3>
      <p className="text-[11px] leading-5 text-text-secondary">{children}</p>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 list-disc space-y-0.5 pl-[17px] text-[11.5px] leading-[1.65] text-text-primary">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Job({
  title,
  company,
  date,
  stack,
  achievements,
}: (typeof jobs)[number]) {
  return (
    <article className="relative mb-1 ml-1 border-l-2 border-soft-beige pb-[17px] pl-4 last:pb-0 print:pb-[11px]">
      <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-warm-brown" />
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-2">
        <div>
          <h3 className="text-[14px] font-bold leading-6 text-text-primary">
            {title}
          </h3>
          <p className="text-[11px] font-bold text-[#626b4f]">{company}</p>
        </div>
        <p className="shrink-0 text-[10px] text-text-secondary">{date}</p>
      </div>
      <p className="mt-1 text-[10px] font-bold leading-5 text-warm-brown">
        {stack}
      </p>
      <BulletList items={achievements} />
    </article>
  );
}

export default function CristyLoveStudioResumePage() {
  return (
    <div className="min-h-screen bg-warm-cream px-0 py-0 text-text-primary sm:px-5 sm:py-7 print:bg-white print:p-0">
      <div className="mx-auto max-w-[1060px] pb-10 print:max-w-none print:pb-0">
        <div className="mb-3 flex justify-end px-4 print:hidden sm:px-0">
          <PrintButton />
        </div>

        <article className="border border-soft-beige bg-warm-cream shadow-[0_16px_48px_rgba(67,59,42,0.09)] print:border-0 print:shadow-none">
          <header className="relative overflow-hidden bg-gradient-to-br from-soft-beige via-warm-cream to-[#e5e8dc] px-6 py-8 sm:px-[54px] sm:pb-[34px] sm:pt-11 print:px-[30px] print:py-6">
            <div className="pointer-events-none absolute -right-[70px] -top-[110px] h-[250px] w-[250px] rounded-full border border-[#626b4f]/20 shadow-[0_0_0_28px_rgba(98,107,79,0.035),0_0_0_58px_rgba(98,107,79,0.03)]" />
            <p className="relative text-[11px] font-bold tracking-[0.2em] text-[#626b4f]">
              FRONTEND ENGINEER · REACT / NEXT.JS
            </p>
            <h1 className="relative mt-2 text-[30px] font-bold tracking-[0.08em] sm:text-[38px]">
              蘇怡姍
              <span className="ml-2 text-base font-normal tracking-[0.12em] text-warm-brown">
                NICOLE SU
              </span>
            </h1>
            <p className="relative mb-3 text-lg font-bold text-[#414a36]">
              前端工程師｜React・TypeScript・Next.js
            </p>
            <p className="relative max-w-[780px] text-[13px] leading-7 text-text-primary">
              具 5 年以上前端開發經驗，熟悉 React
              生態系、元件化開發、RESTful／GraphQL API
              串接與跨職能協作。曾負責內部平台改造專案，從需求盤點、技術選型、架構規劃到
              CI/CD 與交付；亦具備獨立完成互動式產品 MVP
              的經驗。重視使用者流程、程式可維護性，以及 AI
              輔助開發中的人工驗證。
            </p>
            <div className="relative mt-4 flex flex-wrap gap-x-[18px] gap-y-1 text-xs text-text-secondary">
              <a
                className="hover:text-[#414a36]"
                href="mailto:nju6g0@gmail.com"
              >
                ✉ nju6g0@gmail.com
              </a>
              <a className="hover:text-[#414a36]" href="tel:+886987064169">
                ☎ 0987-064-169
              </a>
              <span>台北市｜農曆年後可到職，實際日期可配合錄取時間協調</span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-[265px_minmax(0,1fr)] print:grid-cols-[225px_minmax(0,1fr)]">
            <aside className="border-b border-soft-beige bg-warm-cream px-6 py-6 md:border-b-0 md:border-r md:px-[25px] md:py-[30px] print:border-r print:px-[17px] print:py-5">
              <ResumeSection title="核心能力">
                <div className="flex flex-wrap gap-1.5">
                  {skillTags.map((tag) => (
                    <span
                      className="rounded border border-[#d8dfcf] bg-[#e7eadf] px-2 py-1 text-[10px] text-[#4c5841]"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </ResumeSection>

              <ResumeSection title="技術工具">
                <SkillGroup title="前端開發">
                  React、Next.js、React
                  Native、TypeScript、JavaScript、HTML、CSS／SCSS
                </SkillGroup>
                <SkillGroup title="UI 與狀態">
                  Ant Design、styled-components、Bootstrap、Redux
                  toolkit、dnd-kit
                </SkillGroup>
                <SkillGroup title="資料與協作">
                  RESTful API、GraphQL／Apollo、Axios、Git、GitHub
                </SkillGroup>
                <SkillGroup title="AI 輔助工程">
                  GitHub Copilot、Kiro、Claude
                  Code；提示模板、規範驅動開發、程式生成與重構輔助
                </SkillGroup>
              </ResumeSection>

              <ResumeSection title="工程實踐">
                <ul className="list-none space-y-1.5 p-0 text-[11px] leading-5 text-text-primary">
                  <li>
                    <b className="text-text-primary">產品流程：</b>
                    將需求拆解為可交付的使用者流程
                  </li>
                  <li>
                    <b className="text-text-primary">元件設計：</b>
                    建立可重用 UI 與一致實作模式
                  </li>
                  <li>
                    <b className="text-text-primary">協作溝通：</b>與
                    PM、SA、UI/UX、後端釐清需求及 API 規格
                  </li>
                  <li>
                    <b className="text-text-primary">品質意識：</b>
                    重視錯誤情境、資料驗證與可維護性
                  </li>
                </ul>
              </ResumeSection>

              <ResumeSection title="學歷">
                <p className="text-[11px] leading-5 text-text-secondary">
                  <b className="text-text-primary">國立臺北大學</b>
                  ｜企業管理學系 碩士
                </p>
                <p className="text-[11px] leading-5 text-text-secondary">
                  <b className="text-text-primary">國立台北技術學院</b>
                  ｜財政稅務 五專
                </p>
              </ResumeSection>

              <ResumeSection title="證照與進修">
                <p className="text-[11px] leading-5 text-text-secondary">
                  JLPT 日語能力試驗 N3
                </p>
                <p className="text-[11px] leading-5 text-text-secondary">
                  六角學院｜2024 Vue 前端新手營挑戰者
                </p>
                <p className="text-[11px] leading-5 text-text-secondary">
                  資策會｜前端工程師就業養成班
                </p>
              </ResumeSection>

              <ResumeSection title="語言">
                <p className="text-[11px] leading-5 text-text-secondary">
                  中文｜精通　英文｜中等閱讀、聽力　日文｜N3
                </p>
              </ResumeSection>
            </aside>

            <div className="min-w-0 px-6 py-6 sm:px-[38px] sm:py-[30px] print:px-[25px] print:py-[21px]">
              <ResumeSection title="工作經歷">
                {jobs.map((job) => (
                  <Job key={job.title} {...job} />
                ))}
              </ResumeSection>

              <ResumeSection title="代表作品｜獨立產品 MVP">
                <article className="mb-3 break-inside-avoid rounded-lg border border-soft-beige bg-warm-cream p-4 sm:px-[17px] sm:py-[15px]">
                  <p className="text-[9px] font-bold tracking-[0.13em] text-warm-brown">
                    PERSONAL PROJECT · PRODUCT MVP
                  </p>
                  <h3 className="mt-1 text-[15px] font-bold">
                    Cardian 卡典｜數位邀請函設計與賓客管理平台
                  </h3>
                  <p className="mt-1 text-[10px] font-bold leading-5 text-warm-brown">
                    Next.js · TypeScript · Tailwind CSS · Zustand · dnd-kit ·
                    Motion · Axios · localStorage
                  </p>
                  <BulletList
                    items={[
                      "針對婚禮、派對等活動情境，製作可操作的邀請函編輯 MVP，整合設計、分享與 RSVP 回覆管理流程。",
                      "實作拖放式編輯器，支援文字、圖片、RSVP 與動態元素，並提供 Wedding／Party 範本。",
                      "建立邀請函管理儀表板與回覆檢視流程，運用 Zustand 管理編輯器狀態，並以元件拆分維持功能結構。",
                      "從使用者情境規劃核心流程並聚焦 MVP 範圍；目前資料保存以 localStorage 為主，登入為前端簡化流程。",
                    ]}
                  />
                  <p className="mt-2 text-[11px]">
                    <a
                      className="border-b border-[#aeb49e] text-[#414a36]"
                      href="https://github.com/nju6g0/next-card-builder"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      GitHub 原始碼
                    </a>
                    {"　·　"}
                    <a
                      className="border-b border-[#aeb49e] text-[#414a36]"
                      href="https://next-card-builder.vercel.app"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      線上 Demo
                    </a>
                  </p>
                  <p className="mt-2 border-t border-soft-beige pt-2 text-[10px] leading-5 text-text-secondary">
                    技術限制：此作品為前端
                    MVP，尚未具備正式資料庫、伺服器端身分驗證與跨裝置資料同步；展示時會明確區分已完成項目及後續規劃。
                  </p>
                </article>

                <article className="break-inside-avoid rounded-lg border border-soft-beige bg-warm-cream p-4 sm:px-[17px] sm:py-[15px]">
                  <p className="text-[9px] font-bold tracking-[0.13em] text-warm-brown">
                    PERSONAL PORTFOLIO
                  </p>
                  <h3 className="mt-1 text-[15px] font-bold">
                    React 個人練習與作品紀錄
                  </h3>
                  <BulletList
                    items={[
                      "利用個人時間以 React 製作網站，記錄學習成果，並實作感興趣的版型與互動效果，持續累積前端實作經驗。",
                    ]}
                  />
                  <p className="mt-2 text-[11px]">
                    <a
                      className="border-b border-[#aeb49e] text-[#414a36]"
                      href="https://d1eppc7439s28z.cloudfront.net/home"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      線上 Demo
                    </a>
                  </p>
                </article>
              </ResumeSection>

              <ResumeSection title="與職務挑戰的對應">
                <ul className="list-none space-y-2 p-0 text-[11px] leading-[1.65] text-text-primary">
                  {experienceFit.map(([label, description]) => (
                    <li key={label}>
                      <b className="text-text-primary">{label}：</b>
                      {description}
                    </li>
                  ))}
                </ul>
              </ResumeSection>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
