"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { LeadButton, CallLink } from "./client";
import { site } from "@/lib/site";

type NavProject = { href: string; nameAr: string; nameEn: string; kind: string };

const anchors = [
  { id: "units", label: "الوحدات والأسعار" },
  { id: "payment", label: "أنظمة السداد" },
  { id: "lifestyle", label: "المميزات" },
  { id: "location", label: "الموقع" },
  { id: "faq", label: "الأسئلة" },
];

export default function Header({ current, projects }: { current: { nameEn: string; href: string }; projects: NavProject[] }) {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const tone = solid || menu ? "bg-cream/95 text-ink shadow-sm backdrop-blur" : "bg-transparent text-white";

  return (
    <header className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-300 ${tone}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex flex-col leading-none" aria-label={site.developerAr}>
          <span className="text-[19px] font-extrabold tracking-[0.28em]" style={{ fontFamily: "var(--font-head)" }}>
            DUBAI MISR
          </span>
          <span className={`latin mt-1 text-[10px] ${solid || menu ? "text-accent" : "text-gold"}`}>{current.nameEn}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-[14px] font-medium lg:flex">
          <div className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
            <button className="flex items-center gap-1 py-6" onClick={() => setDrop((d) => !d)}>
              المشروعات <ChevronDown className="h-4 w-4" />
            </button>
            {drop && (
              <div className="absolute right-0 top-full w-72 rounded-2xl bg-cream p-2 text-ink shadow-xl ring-1 ring-ink/5">
                {projects.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className={`block rounded-xl px-4 py-3 hover:bg-tint ${p.href === current.href ? "bg-tint" : ""}`}
                    onClick={() => setDrop(false)}
                  >
                    <span className="block font-semibold">{p.nameAr}</span>
                    <span className="text-xs text-ink/55">{p.kind}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          {anchors.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="opacity-85 hover:opacity-100">
              {a.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CallLink className="hidden items-center gap-2 text-sm font-semibold sm:flex" label="اتصل">
            <Phone className="h-4 w-4" />
            <span dir="ltr">{site.phone}</span>
          </CallLink>
          <LeadButton source="header" className="hidden rounded-full bg-cta px-5 py-2.5 text-sm font-semibold text-white hover:bg-cta-2 sm:block">
            سجّل اهتمامك
          </LeadButton>
          <button className="grid h-10 w-10 place-items-center lg:hidden" onClick={() => setMenu((m) => !m)} aria-label="القائمة">
            {menu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-ink/10 bg-cream px-4 pb-6 text-ink lg:hidden">
          <p className="latin mt-4 text-[11px] text-accent">Projects</p>
          <div className="mt-2 grid gap-1">
            {projects.map((p) => (
              <Link key={p.href} href={p.href} onClick={() => setMenu(false)} className={`rounded-xl px-3 py-2.5 ${p.href === current.href ? "bg-tint" : ""}`}>
                <span className="font-semibold">{p.nameAr}</span>
                <span className="mr-2 text-xs text-ink/55">{p.kind}</span>
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-1 border-t border-ink/10 pt-4">
            {anchors.map((a) => (
              <a key={a.id} href={`#${a.id}`} onClick={() => setMenu(false)} className="rounded-lg px-3 py-2 text-sm">
                {a.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
