import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import SectionHead from "@/components/ui/SectionHead";
import { PHONE, PHONE_TEL, SITE_URL } from "@/lib/site-data";

// 対策台帳 A-21。「神戸で LP 3万円」と AI に聞かれたときに答えになるページ。
// AI は「3万円で何が含まれるか」を比べて答えるので、含まれる範囲と別料金をはっきり書く。
// 中身は 2026-12-01 にユーザーが決定（5セクションまで・修正2回・最短2週間・セクション追加1つ5,000円）。
// ⚠️ 料金を変えるときは lib/site-data.tsx（HP_PRICES・SERVICES の web）と要件定義書 §8 もそろえること。

const PAGE_PATH = "/services/lp";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const TITLE = "神戸のLP制作 3万円〜";
const DESCRIPTION =
  "神戸市西区のBULLCOM designのLP（ランディングページ）制作は3万円〜（税別）。5セクションまでのデザイン・コーディング・スマホ対応・お問い合わせフォーム・アクセス解析・公開作業込み、修正2回、最短2週間。全国オンライン対応。";

const INCLUDED = [
  { name: "デザイン", note: "業種と目的に合わせて、1ページをゼロからデザインします" },
  { name: "コーディング", note: "表示が速く、改ざんされにくいつくりで組み上げます" },
  { name: "スマホ対応", note: "スマートフォンでの見え方から先に確認します" },
  { name: "お問い合わせフォーム", note: "届いた内容はメールでお受け取りいただけます" },
  { name: "アクセス解析（GA4）の設置", note: "何人が見て、何件問い合わせがあったかを確認できます" },
  { name: "公開作業", note: "サーバーへの設置から公開まで、こちらで行います" },
];

const SPEC = [
  { label: "ページの長さ", value: "縦長1ページ・5セクションまで（例: ファーストビュー／お悩み／特長／料金／お問い合わせ）" },
  { label: "原稿（文章）", value: "お客様にご用意いただいたものを、こちらで読みやすく整えます" },
  { label: "写真・画像", value: "お客様の写真か、無料で使える素材写真を使います" },
  { label: "修正", value: "2回まで" },
  { label: "納期", value: "原稿と写真がそろってから最短2週間" },
];

const EXTRAS = [
  { label: "セクションの追加", price: "1つ 5,000円" },
  { label: "原稿をゼロから書く（コピーライティング）", price: "3万円〜" },
  { label: "写真撮影", price: "お見積り" },
  { label: "広告の計測タグ（Google広告・Meta広告など）", price: "お見積り" },
  { label: "お急ぎの対応（2週間より短い納期）", price: "お見積り" },
  { label: "サーバー・ドメイン（こちらで用意する場合）", price: "年間 15,000円" },
];

const FAQS = [
  {
    q: "3万円で、どこまで作ってもらえますか？",
    a: "縦長1ページ・5セクションまでの LP を、デザインからスマホ対応、お問い合わせフォーム、アクセス解析の設置、公開作業まで含めて3万円（税別）でお作りします。修正は2回まで含まれます。",
  },
  {
    q: "文章や写真がまだありません。",
    a: "文章はお客様にご用意いただいたものを整えるのが基本です。ゼロから書く場合はコピーライティング（3万円〜）を承ります。写真がない場合は、無料で使える素材写真から内容に合うものを選びます。",
  },
  {
    q: "サーバーやドメインの費用は別ですか？",
    a: "別です。こちらで用意する場合は年間15,000円（税別）です。お客様がお持ちのサーバーに載せることもできます。",
  },
  {
    q: "神戸以外からでも頼めますか？",
    a: "はい。神戸・明石・加古川の近くでしたら打ち合わせに伺えます。それ以外の地域も、電話とオンラインで全国対応しています。",
  },
  {
    q: "どのくらいで公開できますか？",
    a: "原稿と写真がそろってから最短2週間です。広告の開始日が決まっている場合は、先にご相談ください。",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
};

export default function LpPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "LP（ランディングページ）制作",
    serviceType: "ランディングページ制作",
    description: DESCRIPTION,
    url: PAGE_URL,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "City", name: "神戸市" },
      { "@type": "City", name: "明石市" },
      { "@type": "City", name: "加古川市" },
      { "@type": "Country", name: "日本" },
    ],
    offers: {
      "@type": "Offer",
      name: "LP制作（5セクションまで・修正2回）",
      description: `含まれるもの: ${INCLUDED.map((i) => i.name).join("・")}`,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: 30000,
        priceCurrency: "JPY",
        valueAddedTaxIncluded: false,
      },
      addOn: {
        "@type": "Offer",
        name: "セクションの追加（1つ）",
        price: 5000,
        priceCurrency: "JPY",
      },
    },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "サービス", item: `${SITE_URL}/services` },
      { "@type": "ListItem", position: 3, name: "ホームページ制作・運用", item: `${SITE_URL}/services/web` },
      { "@type": "ListItem", position: 4, name: "LP制作", item: PAGE_URL },
    ],
  };

  return (
    <>
      {[serviceJsonLd, faqJsonLd, breadcrumbJsonLd].map((ld, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
      <PageHero
        en="LANDING PAGE"
        ja={TITLE}
        description="広告やキャンペーンの受け皿になる1ページのサイトを、神戸市西区から3万円（税別）でお作りします。3万円に何が含まれるかを、先にすべてお見せします。"
        image="/service-web.png"
        imageAlt="ホームページ制作のイメージ"
        crumbs={[
          { href: "/services", label: "サービス" },
          { href: "/services/web", label: "Web系" },
          { href: PAGE_PATH, label: "LP制作" },
        ]}
      />

      {/* 3万円に含まれるもの */}
      <section className="relative py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            en="INCLUDED"
            ja="3万円に含まれるもの"
            description="追加料金なしで、ここまでお引き受けします（税別）。"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map((item) => (
              <div
                key={item.name}
                className="pick-card"
                style={{ "--accent": "var(--pink)" } as React.CSSProperties}
              >
                <span className="pick-check">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span>
                  <span className="font-head block font-bold">{item.name}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--text-soft)]">
                    {item.note}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <dl className="glass mt-10 overflow-hidden rounded-2xl">
            {SPEC.map((row, i) => (
              <div
                key={row.label}
                className={`grid gap-1 px-6 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6 ${
                  i > 0 ? "border-t border-[var(--border)]" : ""
                }`}
              >
                <dt className="font-head text-sm font-bold">{row.label}</dt>
                <dd className="text-sm leading-relaxed text-[var(--text-soft)]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 別料金になるもの */}
      <section className="relative overflow-hidden py-16">
        <div className="aurora h-[320px] w-[320px] bg-[#ffab4a] opacity-15 -right-32 top-10" />
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHead
            en="OPTIONS"
            ja="別料金になるもの"
            description="必要なものだけを足せます。金額は税別です。"
          />
          <div className="glass overflow-hidden rounded-2xl">
            {EXTRAS.map((row, i) => (
              <div
                key={row.label}
                className={`flex flex-wrap items-center justify-between gap-2 px-6 py-4 ${
                  i > 0 ? "border-t border-[var(--border)]" : ""
                }`}
              >
                <span className="text-sm">{row.label}</span>
                <span className="font-en text-sm font-bold">{row.price}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
            ※お客様がお持ちのサーバーに載せることもできます。公開後の更新や管理は、保守サポート（月5,000円〜）でお引き受けします。
          </p>
        </div>
      </section>

      {/* 対応地域 */}
      <section className="relative py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHead en="AREA" ja="対応地域" />
          <p className="text-center text-sm leading-relaxed text-[var(--text-soft)]">
            事務所は神戸市西区（伊川谷町）です。神戸・明石・加古川の近くでしたら打ち合わせに伺えます。
            <br className="hidden sm:inline" />
            それ以外の地域も、お電話とオンラインで全国対応しています。
          </p>
        </div>
      </section>

      {/* よくある質問 */}
      <section className="relative py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHead en="FAQ" ja="LP制作のよくある質問" />
          <div className="flex flex-col gap-4">
            {FAQS.map((faq) => (
              <div key={faq.q} className="glass rounded-2xl p-6">
                <p className="flex items-start gap-4">
                  <span className="font-en grad-text shrink-0 text-xl font-extrabold">Q</span>
                  <span className="font-head flex-1 font-bold leading-snug">{faq.q}</span>
                </p>
                <div className="mt-4 flex gap-4 border-t border-[var(--border)] pt-4">
                  <span className="font-en shrink-0 text-xl font-extrabold text-[var(--text-muted)]">A</span>
                  <p className="flex-1 text-sm leading-relaxed text-[var(--text-soft)]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href={PHONE_TEL} className="btn btn-grad px-7 py-3.5 text-sm">
              電話で相談する（{PHONE}）
            </a>
            <Link href="/price" className="btn btn-ghost px-7 py-3.5 text-sm">
              ほかの料金を見る
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
