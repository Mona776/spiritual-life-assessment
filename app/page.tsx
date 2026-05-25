import Image from "next/image";
import Link from "next/link";
import { LandingModulePicker } from "@/components/landing/LandingModulePicker";
import { MaterialIcon } from "@/components/MaterialIcon";
import { SiteFooter } from "@/components/SiteFooter";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  ASSESSMENT_NAME,
  ASSESSMENT_TAGLINE,
  SITE_NAME,
} from "@/lib/brand";
import { LANDING_HERO_URL, LOGO_URL } from "@/lib/layerIcons";

export default function LandingPage() {
  return (
    <ThemeProvider>
      <header className="sticky top-0 z-50 border-b border-outline-variant/30 bg-surface">
        <nav className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src={LOGO_URL}
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover hidden sm:block"
                unoptimized
              />
              <span className="font-display text-2xl text-primary tracking-tight">
                {SITE_NAME}
              </span>
            </Link>
            <div className="hidden md:flex gap-8">
              <Link
                href="/about"
                className="font-label-caps text-on-surface-variant hover:text-primary transition-colors normal-case tracking-wide"
              >
                说明
              </Link>
              <Link
                href="/about-us"
                className="font-label-caps text-on-surface-variant hover:text-primary transition-colors normal-case tracking-wide"
              >
                关于我们
              </Link>
            </div>
          </div>
          <Link
            href="#module-selection"
            className="bg-primary text-on-primary px-6 py-2.5 font-label-caps normal-case tracking-wide hover:bg-primary-container transition-all rounded"
          >
            开始探索
          </Link>
        </nav>
      </header>

      <main className="botanical-bg">
        <section className="mx-auto flex max-w-[1280px] flex-col items-center gap-16 px-6 pb-16 pt-12 md:flex-row md:px-10 md:pb-24 md:pt-16">
          <div className="flex-1 space-y-8 text-center md:text-left">
            <div className="inline-block rounded-full bg-primary/10 px-4 py-1 font-label-caps text-primary text-[11px] normal-case tracking-wide">
              {ASSESSMENT_NAME}
            </div>
            <h1 className="font-display text-4xl md:text-6xl text-primary leading-tight">
              探索你的
              <br />
              <span className="italic text-primary/80">精神生活结构</span>
            </h1>
            <p className="font-display text-xl md:text-2xl text-on-surface-variant max-w-xl leading-relaxed">
              {ASSESSMENT_TAGLINE}。不打分，不诊断，只帮你看见当前的倾向结构。
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-2 justify-center md:justify-start">
              <Link
                href="#module-selection"
                className="bg-primary text-on-primary px-10 py-4 font-semibold rounded flex items-center justify-center gap-3 transition-transform hover:-translate-y-0.5 hover:bg-primary-container"
              >
                开始探索
                <MaterialIcon name="arrow_downward" size={20} />
              </Link>
              <div className="flex items-center justify-center gap-3 text-on-surface-variant px-2">
                <MaterialIcon name="schedule" className="text-primary" />
                <span className="text-sm">单层约 8 分钟 · 完整约 30 分钟</span>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none relative">
            <div className="relative z-10 p-4 bg-white border border-outline-variant/30 shadow-sm rotate-1">
              <Image
                src={LANDING_HERO_URL}
                alt=""
                width={480}
                height={480}
                className="w-full aspect-square object-cover"
                unoptimized
                priority
              />
            </div>
            <div className="absolute -top-8 -right-8 w-32 h-32 opacity-10 pointer-events-none hidden md:block">
              <MaterialIcon name="eco" size={128} className="text-primary" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-full h-full border border-primary/10 -z-10 -rotate-3 hidden md:block" />
          </div>
        </section>

        <div className="meander-border w-full opacity-50 mb-12 max-w-[1280px] mx-auto" />

        <LandingModulePicker />

        <section className="bg-surface-container-low py-16 md:py-20 border-y border-outline-variant/30">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <h2 className="font-display text-3xl text-primary mb-8 underline decoration-primary/20 decoration-2 underline-offset-8">
                测试概况
              </h2>
              <div className="space-y-8">
                {[
                  {
                    n: "I",
                    title: "适合谁",
                    text: "想理解自己精神生活状态的人——不必有哲学背景，只需愿意诚实面对最近半年的真实感受。",
                  },
                  {
                    n: "II",
                    title: "测什么",
                    text: "四个可独立完成的层面：价值、认知、生命、社会。每层 15 题，可单层、组合或完整 60 题测试。",
                  },
                  {
                    n: "III",
                    title: "得到什么",
                    text: "倾向光谱、核心张力、精神资源与受阻区域，以及可实践的行动建议——不是分数，而是结构画像。",
                  },
                ].map((item) => (
                  <div key={item.n} className="flex gap-6">
                    <div className="shrink-0 w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary font-display text-xl">
                      {item.n}
                    </div>
                    <div>
                      <h4 className="font-display text-xl text-primary mb-2">
                        {item.title}
                      </h4>
                      <p className="text-on-surface-variant leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-surface-container-lowest p-8 md:p-10 border border-outline-variant/20 shadow-xl shadow-primary/5 relative rounded-lg">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center text-on-primary-fixed">
                <MaterialIcon name="auto_stories" />
              </div>
              <h3 className="font-display text-2xl text-primary text-center mb-8">
                四个层面，一种结构
              </h3>
              <ul className="space-y-4 text-on-surface-variant">
                <li className="flex gap-3">
                  <MaterialIcon name="balance" className="text-primary shrink-0" />
                  <span>
                    <strong className="text-on-surface">价值层面</strong> —
                    道德直觉、财富观念、审美价值
                  </span>
                </li>
                <li className="flex gap-3">
                  <MaterialIcon
                    name="psychology"
                    className="text-primary shrink-0"
                  />
                  <span>
                    <strong className="text-on-surface">认知层面</strong> —
                    认知整合、学习意愿、知识结构
                  </span>
                </li>
                <li className="flex gap-3">
                  <MaterialIcon
                    name="temple_buddhist"
                    className="text-primary shrink-0"
                  />
                  <span>
                    <strong className="text-on-surface">生命层面</strong> —
                    创造力、意义感、自我认同
                  </span>
                </li>
                <li className="flex gap-3">
                  <MaterialIcon name="groups" className="text-primary shrink-0" />
                  <span>
                    <strong className="text-on-surface">社会层面</strong> —
                    关系建构、责任意识、爱的能力
                  </span>
                </li>
              </ul>
              <div className="mt-10 p-4 bg-surface-container rounded italic text-center text-sm text-on-surface-variant font-display">
                「未经审视的人生是不值得过的。」 —— 苏格拉底
              </div>
              <Link
                href="/start"
                scroll
                className="mt-8 block w-full text-center bg-primary text-on-primary py-4 font-label-caps normal-case tracking-wide hover:bg-primary-container transition-colors rounded"
              >
                选择测试层面
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-6 py-16 text-center">
          <div className="p-8 border border-outline-variant bg-surface-container-low rounded">
            <div className="flex justify-center mb-4 text-primary/60">
              <MaterialIcon name="info" size={32} />
            </div>
            <h3 className="font-display text-2xl text-primary mb-3">免责声明</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              本测试用于自我反思和个人成长，不构成医学、心理诊断或治疗建议。如你正在经历严重心理困扰、持续绝望感或自伤风险，请及时联系专业人士或当地紧急援助渠道。
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </ThemeProvider>
  );
}
