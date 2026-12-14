import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import PrintButton from "./PrintButton";

export const metadata: Metadata = {
  title: "Cardian 卡典｜工程師初試產品提案",
  description:
    "Cardian 卡典：數位邀請函設計與賓客管理平台產品提案，涵蓋市場需求、MVP、驗證計畫與工程實作。",
};

const navigation = [
  ["產品概述", "#overview"],
  ["市場需求", "#q1"],
  ["產品差異", "#q2"],
  ["MVP", "#q3"],
  ["市場策略", "#q4"],
  ["驗證計畫", "#q5"],
  ["工程與資安", "#engineering"],
  ["AI 協作", "#ai"],
] as const;

const cardClass =
  "min-w-0 rounded-[22px] border border-soft-beige bg-white p-6 shadow-[0_8px_28px_rgba(67,53,39,0.045)]";
const mutedClass = "text-text-secondary";

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-5">
      <p className="text-[11px] font-extrabold tracking-[0.16em] text-warm-brown">
        {kicker}
      </p>
      <h2 className="mt-1 text-2xl font-bold leading-tight tracking-tight text-text-primary sm:text-[34px]">
        {title}
      </h2>
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="mb-2 inline-flex rounded-full bg-soft-beige px-3 py-1 text-[11px] font-extrabold text-deep-brown">
      {children}
    </span>
  );
}

function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <article className={`${cardClass} ${className}`}>{children}</article>;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="my-2 list-disc space-y-1.5 pl-5 text-sm leading-7 text-text-primary">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ExternalLink({
  href,
  children,
  tone = "default",
}: {
  href: string;
  children: ReactNode;
  tone?: "default" | "inverse";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`font-medium underline underline-offset-2 ${
        tone === "inverse"
          ? "text-warm-cream decoration-white/40 hover:text-white"
          : "text-deep-brown decoration-soft-beige hover:text-warm-brown"
      }`}
    >
      {children}
    </a>
  );
}

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="min-w-0 max-w-full overflow-x-auto rounded-2xl border border-soft-beige">
      <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
        <thead className="bg-warm-cream text-xs text-text-secondary">
          <tr>
            {headers.map((header) => (
              <th className="px-3 py-3 font-semibold" key={header}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr className="border-t border-soft-beige" key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td
                  className="px-3 py-3 align-top leading-6"
                  key={`${rowIndex}-${cellIndex}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CristyLoveStudioCaseDeckPage() {
  return (
    <div className="min-h-screen bg-warm-cream text-text-primary">
      <header className="sticky top-0 z-40 border-b border-soft-beige bg-warm-cream/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            className="flex items-center gap-2 whitespace-nowrap font-extrabold"
            href="#overview"
          >
            <Image
              src="/logo-icon.svg"
              alt="Cardian 標誌"
              width={32}
              height={32}
              className="h-8 w-8"
            />
            <span>
              <span className="text-warm-brown">Cardian</span> 卡典
            </span>
          </a>
          <nav aria-label="提案頁面導覽" className="flex flex-wrap gap-1">
            {navigation.map(([label, href]) => (
              <a
                className="rounded-full px-2.5 py-1.5 text-xs text-text-secondary transition hover:bg-soft-beige hover:text-deep-brown"
                href={href}
                key={href}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[1040px] px-4 pb-16 pt-6 sm:px-6 sm:pt-9">
        <section
          className="scroll-mt-36 rounded-[30px] border border-white/80 bg-gradient-to-br from-soft-beige via-warm-cream to-warm-cream px-6 py-10 shadow-[0_18px_55px_rgba(67,53,39,0.10)] sm:px-14 sm:py-16"
          id="overview"
        >
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-deep-brown">
            彩虹小馬工作室 CHRISTY LOVE STUDIO｜第一階段初試
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-6xl">
            Cardian 卡典
            <span className="mt-3 block text-xl font-semibold tracking-normal text-deep-brown sm:text-2xl">
              數位邀請函設計與賓客管理平台
            </span>
          </h1>
          <p className="my-6 max-w-2xl text-base leading-8 text-text-primary sm:text-[17px]">
            讓沒有設計背景的使用者，也能建立具有個人風格的數位邀請函，並在同一個流程中完成分享、收集
            RSVP 與管理賓客回覆。
          </p>
          <div className="flex flex-wrap gap-2.5 print:hidden">
            <ExternalLink href="https://next-card-builder.vercel.app">
              ↗ 開啟線上作品
            </ExternalLink>
            <ExternalLink href="https://github.com/nju6g0/next-card-builder">
              ⌘ 查看 GitHub
            </ExternalLink>
            <PrintButton />
          </div>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-xs text-text-secondary">
            <p>
              <strong className="block text-sm text-text-primary">
                應徵職務
              </strong>
              前端工程師
            </p>
            <p>
              <strong className="block text-sm text-text-primary">
                應徵者姓名
              </strong>
              蘇怡姍
            </p>
            <p>
              <strong className="block text-sm text-text-primary">
                核心技術棧
              </strong>
              Next.js, TypeScript, Tailwind CSS, dnd-kit, Zustand, Motion
            </p>
          </div>
        </section>

        <section className="mt-12">
          <SectionHeading kicker="AT A GLANCE" title="產品與初試重點" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "01",
                "拖拉式編輯",
                "透過元件操作與屬性調整，製作個人化邀請函。",
              ],
              ["02", "預設範本", "提供 Wedding、Party 等範本，降低設計門檻。"],
              ["03", "RSVP 回覆", "讓賓客透過邀請函填寫出席意願。"],
              ["04", "回覆管理", "透過儀表板查看邀請函與回覆統計。"],
            ].map(([number, title, description]) => (
              <Card key={number}>
                <span className="mb-3 inline-grid h-8 w-8 place-items-center rounded-xl bg-soft-beige font-extrabold text-deep-brown">
                  {number}
                </span>
                <h3 className="font-bold">{title}</h3>
                <p className={`mt-1 text-sm leading-6 ${mutedClass}`}>
                  {description}
                </p>
              </Card>
            ))}
          </div>
          <div className="mt-4 rounded-r-2xl border-l-4 border-warm-brown bg-soft-beige px-5 py-4 text-sm leading-7">
            <strong className="text-deep-brown">提案定位：</strong>
            本次以已完成並部署的 next-card-builder 作為 MVP
            展示，已具備拖拉式編輯器、5 種元件、Wedding / Party 受限範本、RSVP
            與儀表板，資料以 localStorage 模擬後端。
          </div>
        </section>

        <section className="mt-12 scroll-mt-36" id="q1">
          <SectionHeading
            kicker="Q1 · USER & PROBLEM"
            title="誰需要它？發現什麼問題？"
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <Tag>目標使用者</Tag>
              <h3 className="font-bold">有活動邀請與賓客管理需求的人</h3>
              <BulletList
                items={[
                  "正在籌備婚禮的新人。",
                  "派對及私人活動主辦人。",
                  "小型活動企劃工作室。",
                  "希望提供線上邀請服務的個人工作者。",
                ]}
              />
            </Card>
            <Card>
              <Tag>使用情境</Tag>
              <h3 className="font-bold">邀請函設計與 RSVP 資料分散</h3>
              <p className="mt-2 text-sm leading-7">
                以婚禮籌備為例，主辦人除了要設計邀請函，也需要收集賓客出席意願及聯絡資料。目前可能使用不同工具處理設計、訊息傳送與表單回覆，後續還要自行整理資料。
              </p>
              <p className={`text-xs leading-6 ${mutedClass}`}>
                這種分散式流程可能增加操作成本，也容易造成資料整理上的不便。
              </p>
            </Card>
          </div>
          <Card className="mt-4">
            <h3 className="font-bold">需求判斷：事實與假設分開</h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div>
                <p className="font-bold text-[#667a56]">可觀察的現況</p>
                <p className="text-sm leading-7">
                  市場上存在設計工具、表單工具與即時通訊工具，可分別完成邀請函設計、資料收集及訊息傳送。
                </p>
              </div>
              <div>
                <p className="font-bold text-[#8c6b3f]">待驗證的假設</p>
                <p className="text-sm leading-7">
                  使用者希望減少工具切換，並願意使用整合邀請函設計與 RSVP
                  管理的平台。
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section className="mt-12 scroll-mt-36" id="q2">
          <SectionHeading
            kicker="Q2 · VALUE & DIFFERENTIATION"
            title="產品創意與競品差異"
          />
          <div className="mb-4 rounded-r-2xl border-l-4 border-warm-brown bg-soft-beige px-5 py-4 text-sm leading-7">
            <strong className="text-deep-brown">一句話價值：</strong>
            Cardian 將邀請函設計、分享與賓客 RSVP
            回覆整合在同一個使用流程中，降低使用者自行組合多種工具的負擔。
          </div>
          <DataTable
            headers={["替代方案", "主要用途", "Cardian 的差異"]}
            rows={[
              [
                <ExternalLink href="https://www.canva.com/" key="canva">
                  Canva
                </ExternalLink>,
                "平面設計及邀請函製作",
                "聚焦邀請函互動與 RSVP 整合。",
              ],
              [
                <ExternalLink href="https://forms.google.com/" key="forms">
                  Google Forms
                </ExternalLink>,
                "表單及資料收集",
                "將 RSVP 表單整合至邀請函體驗。",
              ],
            ]}
          />
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              [
                "自由編輯",
                "使用者可拖拉、定位及調整文字、圖片與其他邀請函元件。",
              ],
              [
                "快速套用",
                "提供 Wedding、Party 範本，讓使用者從既有設計開始修改。",
              ],
              ["流程整合", "訪客可提交 RSVP，主辦人可在管理介面查看回覆。"],
            ].map(([title, description]) => (
              <Card key={title}>
                <h3 className="font-bold">{title}</h3>
                <p className={`mt-2 text-sm leading-6 ${mutedClass}`}>
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-12 scroll-mt-36" id="q3">
          <SectionHeading kicker="Q3 · MVP SCOPE" title="如何縮小 MVP 範圍？" />
          <p className="mb-4 text-sm leading-7">
            本專案已有可操作的核心流程，因此本次以既有作品作為 MVP
            展示，不另外開發尚未完成的功能。
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ["01", "建立邀請函", "登入並進入建立頁"],
              ["02", "選擇編輯方式", "空白編輯器或範本"],
              ["03", "編輯與預覽", "調整文字、圖片及元件"],
              ["04", "分享連結", "提供訪客開啟邀請函"],
              ["05", "填寫 RSVP", "提交出席回覆"],
              ["06", "管理回覆", "查看及統計資料"],
            ].map(([number, title, detail]) => (
              <div
                className="rounded-2xl border border-soft-beige bg-white p-3 text-center text-xs font-bold"
                key={number}
              >
                <b className="mb-1 block text-xl text-warm-brown">{number}</b>
                {title}
                <small className={`mt-1 block font-normal ${mutedClass}`}>
                  {detail}
                </small>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Card>
              <Tag>核心功能</Tag>
              <BulletList
                items={[
                  "邀請函建立與編輯。",
                  "預設範本及動畫效果。",
                  "RSVP 回覆與管理。",
                ]}
              />
            </Card>
            <Card>
              <Tag>刻意不做</Tag>
              <BulletList
                items={[
                  "金流及付款。",
                  "Email／LINE 自動通知。",
                  "複雜賓客座位安排。",
                  "完整會員訂閱系統。",
                ]}
              />
              <p className={`text-xs leading-6 ${mutedClass}`}>
                先聚焦驗證邀請函設計與 RSVP
                整合的核心價值，再依使用者回饋決定後續方向。
              </p>
            </Card>
          </div>
        </section>

        <section className="mt-12 scroll-mt-36" id="q4">
          <SectionHeading kicker="Q4 · GO TO MARKET" title="如何進入市場？" />
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <h3 className="font-bold">初期目標客群</h3>
              <p className="mt-2 text-sm leading-7">
                優先鎖定婚禮及小型派對市場，因為這些活動具有明確的邀請與賓客回覆情境。
              </p>
              <h3 className="mt-5 font-bold">初期推廣方式</h3>
              <BulletList
                items={[
                  "在 Facebook 婚禮及活動社群分享作品。",
                  "透過 Instagram 展示不同風格的邀請函。",
                  "邀請正在籌備婚禮或派對的使用者試用。",
                  "接觸小型婚禮企劃工作室，了解合作可能性。",
                ]}
              />
            </Card>
            <Card>
              <h3 className="font-bold">商業模式假設</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-soft-beige p-4">
                  <Tag>Free</Tag>
                  <h3 className="font-bold">免費體驗</h3>
                  <p className={`mt-1 text-xs leading-6 ${mutedClass}`}>
                    基本邀請函與 RSVP 功能，降低使用門檻。
                  </p>
                </div>
                <div className="rounded-2xl bg-warm-cream p-4">
                  <Tag>Paid</Tag>
                  <h3 className="font-bold">付費方案</h3>
                  <p className={`mt-1 text-xs leading-6 ${mutedClass}`}>
                    進階範本、更多客製化選項及進階管理功能。
                  </p>
                </div>
              </div>
              <p className={`mt-3 text-xs leading-6 ${mutedClass}`}>
                初期先以免費體驗及進階付費功能驗證需求，未來再評估單次活動付費或訂閱模式。目前尚未進行正式價格驗證。
              </p>
            </Card>
          </div>

          <Card className="mt-4 bg-gradient-to-br from-warm-cream to-white">
            <Tag>長期發展方向 · Design Marketplace</Tag>
            <h3 className="mt-1 text-lg font-bold">建立邀請函設計素材市集</h3>
            <p className="mt-2 text-sm leading-7">
              參考 LINE
              貼圖創作者生態系的概念，讓使用者不只是設計的採用者，也能成為內容創作者，逐步形成設計素材的供需平台。
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div>
                <h4 className="font-bold">① 創作者上架</h4>
                <p className={`text-xs leading-6 ${mutedClass}`}>
                  使用者可將自行設計的邀請函模板、插圖、裝飾元件及動態素材上架，並設定販售價格。
                </p>
              </div>
              <div>
                <h4 className="font-bold">② 使用者付費採用</h4>
                <p className={`text-xs leading-6 ${mutedClass}`}>
                  其他使用者可瀏覽素材市集，付費購買喜歡的模板或元件，再套用至自己的邀請函。
                </p>
              </div>
              <div>
                <h4 className="font-bold">③ 交易分潤</h4>
                <p className={`text-xs leading-6 ${mutedClass}`}>
                  素材成功交易後，由創作者與平台依約定比例分潤；平台透過交易服務費或抽成取得收入。
                </p>
              </div>
            </div>
            <p className={`mt-3 text-xs leading-6 ${mutedClass}`}>
              <strong>發展策略：</strong>
              初期不急著收取創作者上架費，先降低加入門檻，累積素材數量與品質；未來再評估付費曝光或進階商店服務。此市集屬於中長期規劃，並非目前
              MVP 已實作功能。
            </p>
            <p className={`mt-2 text-xs leading-6 ${mutedClass}`}>
              <strong>需進一步規劃：</strong>
              素材著作權與授權範圍、內容審核、付款退款、創作者收益結算，以及購買後的使用權管理。
            </p>
          </Card>

          <h3 className="mb-3 mt-6 text-lg font-bold">首月推進里程碑</h3>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              [
                "WEEK 01",
                "需求訪談",
                "訪談 5 位潛在使用者，了解目前邀請函製作方式。",
              ],
              ["WEEK 02", "邀請試用", "邀請 3 位使用者實際操作現有平台。"],
              ["WEEK 03", "整理回饋", "彙整使用問題與改善建議。"],
              ["WEEK 04", "測試意願", "確認持續使用需求及初步付費意願。"],
            ].map(([week, title, description]) => (
              <Card key={week}>
                <p className="text-[11px] font-extrabold tracking-wider text-warm-brown">
                  {week}
                </p>
                <h3 className="mt-1 font-bold">{title}</h3>
                <p className={`mt-1 text-xs leading-6 ${mutedClass}`}>
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-12 scroll-mt-36" id="q5">
          <SectionHeading kicker="Q5 · VALIDATION" title="如何驗證有人需要？" />
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <h3 className="mb-2 font-bold">14 天驗證安排</h3>
              <DataTable
                headers={["時程", "安排"]}
                rows={[
                  ["Day 1–3", "訪談 5 位婚禮或活動主辦人。"],
                  ["Day 4–7", "邀請 3 位使用者試用平台。"],
                  ["Day 8–10", "收集操作問題與改善建議。"],
                  ["Day 11–14", "再次確認使用意願及付費意願。"],
                ]}
              />
            </Card>
            <Card>
              <h3 className="font-bold">預先設定的成功門檻</h3>
              <BulletList
                items={[
                  "完成至少 5 位目標使用者訪談。",
                  "至少 3 位使用者願意試用。",
                  "使用者能獨立完成邀請函建立。",
                  "使用者能完成 RSVP 回覆流程。",
                  "至少 1 位使用者表達付費意願。",
                ]}
              />
            </Card>
          </div>
          <p className="mt-4 rounded-2xl border border-soft-beige bg-white px-4 py-3 text-xs leading-6 text-text-secondary">
            以上數字皆為事前設定的驗證目標，並非已執行的市場成果。若試用意願不如預期，將重新檢視目標客群、使用情境及產品價值，而不是直接增加更多功能。
          </p>
        </section>

        <section className="mt-12 scroll-mt-36" id="engineering">
          <SectionHeading
            kicker="ENGINEERING & SECURITY"
            title="技術架構與資訊安全"
          />
          <Card>
            <h3 className="font-bold">技術選型</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "Next.js 16 App Router",
                "TypeScript",
                "Tailwind CSS v4",
                "Zustand",
                "dnd-kit",
                "Motion",
                "Axios",
                "localStorage",
              ].map((technology) => (
                <span
                  className="rounded-full border border-soft-beige bg-white px-3 py-1.5 text-xs text-text-secondary"
                  key={technology}
                >
                  {technology}
                </span>
              ))}
            </div>
            <h3 className="mb-2 mt-6 font-bold">工程設計考量</h3>
            <BulletList
              items={[
                "以元件化方式拆分編輯器、畫布、工具列、屬性面板及圖層管理。",
                "使用 Zustand 集中管理編輯器及邀請函狀態。",
                "使用 TypeScript 定義邀請函元件與 RSVP 資料結構。",
                "提供自由編輯器及受限式範本兩種模式，兼顧彈性與易用性。",
              ]}
            />
          </Card>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Card>
              <Tag>目前限制</Tag>
              <h3 className="font-bold">純前端 MVP</h3>
              <p className="mt-2 text-sm leading-7">
                目前以 localStorage 模擬資料持久化，登入採簡化 Email
                方式，尚不具備正式商用所需的伺服器端身分驗證、資料庫持久化及完整權限控管。
              </p>
              <p className={`mt-2 text-xs leading-6 ${mutedClass}`}>
                正式商用前，需補足後端 API、資料庫、身分驗證及資源擁有權檢查。
              </p>
            </Card>
            <Card>
              <Tag>後續方向</Tag>
              <h3 className="font-bold">逐步補足正式服務能力</h3>
              <p className="mt-2 text-sm leading-7">
                依照使用者驗證結果，再評估導入後端 API、資料庫與完整身分驗證。
                <br />
                目前專案為純前端展示 MVP，尚未實作外部連結 Protocol
                白名單驗證與表單輸入格式防呆；若未來正式上線，前端將補齊網址協議檢查（限制
                http/https）與必填欄位驗證，後端則負責資料淨化（Sanitize）與權限驗證。
              </p>
            </Card>
          </div>
          <h3 className="mb-3 mt-6 text-lg font-bold">資安風險與防護方向</h3>
          <DataTable
            headers={["風險", "可能影響", "防護方向", "驗證方式"]}
            rows={[
              [
                "XSS 跨站腳本",
                "惡意輸入可能執行非預期腳本。",
                "使用 React 安全渲染，避免未消毒 HTML 注入。",
                "輸入惡意 HTML 測試字串，確認不會執行 JavaScript。",
              ],
              [
                "輸入未驗證",
                "異常資料影響系統操作。",
                "驗證必填欄位、Email 格式及輸入長度。",
                "測試空白姓名、錯誤 Email 與超長文字。",
              ],
              [
                "敏感資料暴露",
                "瀏覽器端資料可能被其他程式讀取。",
                "不儲存密碼與金鑰，避免存放不必要個資。",
                "檢查 localStorage 與前端程式碼。",
              ],
              [
                "未授權資料存取",
                "使用者可能取得他人資料。",
                "正式後端實作身分驗證及資源擁有權檢查。",
                "正式後端完成後，再執行跨使用者存取測試。",
              ],
            ]}
          />
        </section>

        <section className="mt-12 scroll-mt-36" id="ai">
          <SectionHeading
            kicker="AI COLLABORATION"
            title="AI 協作過程與關鍵工程判斷"
          />
          <div className="space-y-4 rounded-2xl border border-soft-beige bg-white p-5 shadow-sm sm:p-6">
            <div className="grid min-w-0 gap-4 md:grid-cols-2">
              <article className="min-w-0 space-y-1.5 rounded-xl border border-soft-beige bg-warm-cream p-3.5 text-xs">
                <h3 className="font-bold text-deep-brown">
                  代表性提示詞 1｜狀態管理與拖曳排序架構（Kiro Requirements /
                  Design 階段）
                </h3>
                <p className="leading-relaxed text-text-primary">
                  <strong>規格與提示方向</strong>：
                  「請先依據卡片編輯與即時預覽的雙欄需求，在 Design
                  階段定義狀態架構，明確區分核心卡片內容資料與 UI
                  暫存狀態，並規劃支援區塊增刪改與拖曳排序（arrayMove）的
                  Zustand Store 設計。」
                </p>
                <p className="leading-relaxed text-text-primary">
                  <strong>判斷與修正（審閱規格後定案）</strong>： 在審閱 Design
                  文件時，先確認將 cardData 與 uiState
                  拆分為兩層，避免切換預覽視角觸發整頁畫布重渲染；確認設計符合效能預期後才進入
                  Tasks 實作，因此實作階段一次到位，無需事後大幅重構。
                </p>
              </article>

              <article className="min-w-0 space-y-1.5 rounded-xl border border-soft-beige bg-warm-cream p-3.5 text-xs">
                <h3 className="font-bold text-deep-brown">
                  代表性提示詞 2｜預設範本與編輯限制架構（Kiro Requirements /
                  Tasks 階段）
                </h3>
                <p className="leading-relaxed text-text-primary">
                  <strong>規格與提示方向</strong>： 「請依據邀請函編輯器需求，在
                  Requirements 中定義預設範本載入與受限編輯（Restricted
                  Editing）的狀態規則，區分一般賓客預覽與編輯模式的可操作權限，並拆解為可驗證的實作
                  Task。」
                </p>
                <p className="leading-relaxed text-text-primary">
                  <strong>判斷與修正（前置對齊狀態邊界））</strong>：
                  在規格階段先明確界定「預設範本結構」與「受限編輯欄位的唯讀保護」，確保不同元件類型（文字、圖片、RSVP
                  區塊）在切換範本與預覽模式時狀態一致，避免進入實作後才修改資料結構。
                </p>
              </article>
            </div>

            <div className="grid min-w-0 gap-3 pt-1 md:grid-cols-3">
              <article className="min-w-0 rounded-xl border border-soft-beige p-3.5 text-xs">
                <h3 className="mb-1 font-bold text-text-primary">
                  01｜AI 哪一次幫你省下最多時間？
                </h3>
                <p className="leading-relaxed text-text-secondary">
                  在設計多組邀請函視覺主題（配色系統、字體層級與 Tailwind
                  響應式卡片外框）時，透過 AI 快速生成一致的設計 Token
                  與動畫參數，省下重複切版微調時間。
                </p>
              </article>
              <article className="min-w-0 rounded-xl border border-soft-beige p-3.5 text-xs">
                <h3 className="mb-1 font-bold text-text-primary">
                  02｜哪一次產生錯誤或不適合的內容？
                </h3>
                <p className="leading-relaxed text-text-secondary">
                  使用 Kiro 輔助開發時，透過
                  <code className="break-all rounded bg-soft-beige px-1">
                    Requirements → Design → Tasks
                  </code>
                  三階段產出，先在規格與設計階段對齊目標與邊界，再依可驗證的任務逐步實作，避免單靠自由對話改扣造成的方向偏移，因此過程中沒有出現明顯的重大錯誤或不安全程式碼。
                </p>
              </article>
              <article className="min-w-0 rounded-xl border border-soft-beige p-3.5 text-xs">
                <h3 className="mb-1 font-bold text-text-primary">
                  03｜你如何發現並修正？
                </h3>
                <p className="leading-relaxed text-text-secondary">
                  因為沒有放任 AI
                  直接改扣，而是把關卡往前移到規格審閱與階段性驗證。在 Design /
                  Tasks
                  階段若發現需求描述模糊或範圍過大，會直接在規格層級修正並重新對齊任務，再進行實作；最終檢查結果為核心流程與異常防呆皆可正常運作，無明顯錯誤或資安違規。
                </p>
              </article>
            </div>
          </div>
        </section>
        <footer className="mt-12 rounded-[22px] bg-deep-brown px-6 py-8 text-center text-warm-cream">
          <p className="text-2xl font-extrabold">Cardian 卡典</p>
          <p className="my-2 text-sm text-text-light">
            從邀請函設計到賓客回覆，讓活動邀請更簡單。
          </p>
          <p className="text-xs">
            <ExternalLink
              href="https://github.com/nju6g0/next-card-builder"
              tone="inverse"
            >
              GitHub
            </ExternalLink>
            {"　·　"}
            <ExternalLink
              href="https://next-card-builder.vercel.app"
              tone="inverse"
            >
              Live Demo
            </ExternalLink>
          </p>
          <p className="mt-4 text-xs text-text-light">
            感謝您撥冗閱讀這份提案，也感謝您給予我分享作品與想法的機會。
          </p>
        </footer>
      </div>
    </div>
  );
}
