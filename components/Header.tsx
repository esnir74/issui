"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navItems, siteConfig } from "@/lib/data";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-white/90 text-ink shadow-sm backdrop-blur-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-content mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="font-serif text-base font-bold tracking-wide">
            株式会社ツーエスケー
          </span>
          <span>
            <span className="font-display text-[10px] uppercase tracking-widest opacity-70">
              2SK Waterproofing
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.slice(0, -1).map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-accent">
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`px-5 py-2 text-sm font-medium transition-all ${
              scrolled
                ? "bg-water text-white hover:bg-accent"
                : "border border-white/40 bg-white/20 text-white hover:bg-white hover:text-water"
            }`}
          >
            お問い合わせ
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.tel}`}
            className="flex items-center gap-2 font-display text-sm font-semibold tracking-wide transition hover:text-accent"
          >
            <Phone size={16} />
            {siteConfig.tel}
          </a>
        </div>

        <button
          type="button"
          aria-label="メニュー"
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line bg-white px-6 py-4 text-ink md:hidden"
          >
            <div className="mx-auto grid max-w-content gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
