import Image from "next/image";
import Link from "next/link";
import { SITE_NAME } from "@/lib/brand";
import { LOGO_URL } from "@/lib/layerIcons";
import { MaterialIcon } from "./MaterialIcon";

export type SiteNavKey = "about" | "about-us";

type SiteHeaderProps = {
  showCta?: boolean;
  activeNav?: SiteNavKey;
};

const navLinkClass = (active: boolean) =>
  `font-label-caps normal-case tracking-wide transition-colors ${
    active
      ? "text-primary border-b-2 border-primary pb-0.5"
      : "text-on-surface-variant hover:text-primary"
  }`;

export function SiteHeader({ showCta = true, activeNav }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-outline-variant/30 bg-surface">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 md:px-10 h-20">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src={LOGO_URL}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover"
            unoptimized
          />
          <span className="font-display text-2xl text-primary tracking-tight group-hover:opacity-80 transition-opacity">
            {SITE_NAME}
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/about" className={navLinkClass(activeNav === "about")}>
            说明
          </Link>
          <Link href="/about-us" className={navLinkClass(activeNav === "about-us")}>
            关于我们
          </Link>
          {showCta && (
            <Link
              href="/start"
              className="bg-primary text-on-primary px-6 py-2.5 font-label-caps normal-case tracking-wide hover:bg-primary-container transition-all rounded"
            >
              开始测试
            </Link>
          )}
        </nav>
        <Link href="/start" className="md:hidden text-primary">
          <MaterialIcon name="menu" />
        </Link>
      </div>
    </header>
  );
}
