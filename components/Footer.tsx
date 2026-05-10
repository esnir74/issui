import Link from "next/link";
import { navItems, siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-soot text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <p className="text-2xl font-black">{siteConfig.name}</p>
          <p className="mt-3 text-sm font-bold text-white/70">
            防水工事は東京都板橋区の株式会社ツーエスケーへ
          </p>
          <dl className="mt-8 grid gap-3 text-sm text-white/75">
            <div className="grid gap-1 sm:grid-cols-[7rem_1fr]">
              <dt className="font-bold text-white">TEL</dt>
              <dd>{siteConfig.tel}</dd>
            </div>
            <div className="grid gap-1 sm:grid-cols-[7rem_1fr]">
              <dt className="font-bold text-white">住所</dt>
              <dd>{siteConfig.address}</dd>
            </div>
          </dl>
        </div>
        <nav className="grid grid-cols-2 gap-3 text-sm font-bold sm:grid-cols-3">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-white/75 hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        Copyright&copy; 総合防水工事業 株式会社ツーエスケー, 2026 All Rights Reserved.
      </div>
    </footer>
  );
}
