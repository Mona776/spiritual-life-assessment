import Image from "next/image";
import Link from "next/link";
import { ASSESSMENT_NAME, SITE_NAME } from "@/lib/brand";
import { LOGO_URL } from "@/lib/layerIcons";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-outline-variant/30 bg-surface-container">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6 md:px-10 py-10 md:flex-row md:items-center md:justify-between">
        <Link
          href="/"
          className="flex items-start gap-4 group text-left max-w-2xl"
        >
          <Image
            src={LOGO_URL}
            alt={SITE_NAME}
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-full object-cover ring-1 ring-outline-variant/40 group-hover:opacity-90 transition-opacity"
            unoptimized
          />
          <div className="flex flex-col gap-2 pt-0.5">
            <span className="font-display text-xl text-primary group-hover:opacity-90 transition-opacity">
              {SITE_NAME}
            </span>
            <p className="text-sm text-on-surface-variant">{ASSESSMENT_NAME}</p>
            <p className="text-[10px] text-on-surface-variant/70 leading-relaxed">
              本测试用于自我反思和个人成长，不构成医学、心理诊断或治疗建议。
            </p>
          </div>
        </Link>
        <p className="font-label-caps text-[10px] text-on-surface-variant/50 normal-case shrink-0 md:text-right">
          © {new Date().getFullYear()} {SITE_NAME}
        </p>
      </div>
    </footer>
  );
}
