import type { Metadata } from "next";
import Link from "next/link";
import { ASSESSMENT_NAME, SITE_NAME } from "@/lib/brand";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "使用说明",
};

export default function GuidePage() {
  return (
    <ThemeProvider>
      <SiteHeader showCta={false} activeNav="about" />
      <main className="max-w-[800px] mx-auto px-5 py-12 md:py-16 space-y-10">
        <div>
          <h1 className="font-display text-4xl text-primary">关于 {ASSESSMENT_NAME}</h1>
          <p className="mt-2 text-sm text-on-surface-variant">{SITE_NAME}</p>
        </div>

        <section className="space-y-4 text-on-surface-variant leading-relaxed">
          <h2 className="font-display text-2xl text-primary">产品定位</h2>
          <p>
            本产品是一个模块化的哲学倾向自我理解系统。用户可以选择单独完成某一个层面的测试，也可以选择多个层面组合测试；完成全部四个层面后，系统会生成一份完整的哲学倾向结构画像。
          </p>
          <p>
            产品不定位为医学诊断、心理疾病筛查或心理治疗工具。它的核心价值是帮助用户看见自己当前在价值判断、认知方式、生命感受与社会关系中的哲学倾向——不打分，不评级，只呈现结构。
          </p>
        </section>

        <section className="space-y-4 text-on-surface-variant leading-relaxed">
          <h2 className="font-display text-2xl text-primary">四个层面</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-on-surface">价值层面</strong>：道德直觉、财富观念、审美价值
            </li>
            <li>
              <strong className="text-on-surface">认知层面</strong>：认知整合、学习意愿、知识结构
            </li>
            <li>
              <strong className="text-on-surface">生命层面</strong>：创造力、意义感、自我认同
            </li>
            <li>
              <strong className="text-on-surface">社会层面</strong>：关系建构、责任意识、爱的能力
            </li>
          </ul>
          <p>每个层面 15 题，完整测试共 60 题。作答采用 5 点量表，请根据最近半年的真实状态回答。</p>
        </section>

        <section className="space-y-4 text-on-surface-variant leading-relaxed border-t border-outline-variant/30 pt-8">
          <h2 className="font-display text-2xl text-primary">免责声明</h2>
          <p className="text-sm">
            本测试用于自我反思和个人成长，不构成医学、心理诊断或治疗建议。如你正在经历严重心理困扰、持续绝望感或自伤风险，请及时联系专业人士或当地紧急援助渠道。
          </p>
        </section>

        <Link
          href="/start"
          className="inline-block bg-primary text-on-primary px-10 py-4 font-label-caps tracking-widest hover:opacity-90 transition-opacity normal-case"
        >
          开始测试
        </Link>
      </main>
      <SiteFooter />
    </ThemeProvider>
  );
}
