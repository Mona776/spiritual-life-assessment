import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutContactForm } from "@/components/about/AboutContactForm";
import { MaterialIcon } from "@/components/MaterialIcon";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ASSESSMENT_NAME, ASSESSMENT_TAGLINE, SITE_NAME } from "@/lib/brand";
import { ABOUT_HERO_URL } from "@/lib/layerIcons";

export const metadata: Metadata = {
  title: "关于我们",
};

export default function AboutUsPage() {
  return (
    <ThemeProvider>
      <SiteHeader showCta={false} activeNav="about-us" />
      <main className="max-w-[800px] mx-auto px-5 md:px-6 pb-20">
        <section className="mt-12 md:mt-16 text-center">
          <h1 className="font-display text-4xl md:text-5xl text-primary mb-3 tracking-tight">
            审视的生活
          </h1>
          <p className="font-label-caps text-on-surface-variant tracking-[0.2em] mb-10 normal-case">
            {SITE_NAME} · 自我理解的空间
          </p>
          <div className="w-full aspect-[16/7] overflow-hidden rounded-sm border border-outline-variant/30 mb-14 relative bg-surface-container-low">
            <Image
              src={ABOUT_HERO_URL}
              alt="东西方哲学对话：古典学者围坐于迷宫圆桌前"
              width={800}
              height={350}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.01]"
              priority
            />
          </div>
        </section>

        <section className="grid md:grid-cols-12 gap-6 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="font-label-caps text-primary border-l-2 border-primary pl-4 py-1 normal-case tracking-widest">
              我们的使命
            </h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            <p className="font-display text-2xl text-primary leading-relaxed italic">
              「{SITE_NAME}」致力于通过{ASSESSMENT_NAME}，帮助人们看见自己在价值、认知、生命与社会关系中的当前结构——不替代专业诊疗，而是提供一次诚实的自我理解。
            </p>
            <p className="text-lg text-on-surface-variant leading-loose">
              {ASSESSMENT_TAGLINE}。我们希望测评成为一面镜子：不打分、不贴标签，而是呈现倾向光谱、核心张力与精神资源，并给出可实践的行动线索。完成更多层面后，画像会从局部走向更完整的结构理解。
            </p>
          </div>
        </section>

        <div className="w-full h-px bg-outline-variant my-14 md:my-16" />

        <section className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <h3 className="font-display text-3xl text-primary mb-6">联络我们</h3>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              欢迎就合作意向或产品反馈留言。我们会在工作日内尽快回复。
            </p>
            <div className="flex items-center gap-4 text-on-surface-variant">
              <MaterialIcon name="mail" className="text-outline shrink-0" />
              <span className="text-sm">通过右侧表单发送留言</span>
            </div>
          </div>
          <div className="md:col-span-7 bg-surface-container-low p-6 md:p-8 border border-outline-variant">
            <AboutContactForm />
          </div>
        </section>

        <section className="mt-14 p-6 border border-outline-variant/50 bg-surface-container-low rounded">
          <h3 className="font-display text-xl text-primary mb-3">免责声明</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            本测试用于自我反思和个人成长，不构成医学、心理诊断或治疗建议。如你正在经历严重心理困扰、持续绝望感或自伤风险，请及时联系专业人士或当地紧急援助渠道。
          </p>
        </section>

        <div className="mt-12 text-center">
          <Link
            href="/start"
            className="inline-block bg-primary text-on-primary px-10 py-4 font-label-caps normal-case tracking-widest hover:bg-primary-container transition-colors"
          >
            开始{ASSESSMENT_NAME}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </ThemeProvider>
  );
}
