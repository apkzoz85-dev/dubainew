import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarCheck,
  Check,
  ClipboardList,
  FileText,
  KeyRound,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Sparkles,
} from "lucide-react";
import type { Project } from "@/lib/projects";
import { developer, projects, projectHref } from "@/lib/projects";
import { site } from "@/lib/site";
import Art from "./Art";
import { CallLink, LeadButton, LeadForm, Reveal, SetProject, WaLink } from "./client";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[13px] font-semibold ${dark ? "text-gold" : "text-accent"}`}>
      <span className={`h-px w-8 ${dark ? "bg-gold" : "bg-accent"}`} />
      {children}
    </p>
  );
}

function Img({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})} />;
}

export default function ProjectPage({ p }: { p: Project }) {
  const others = projects.filter((x) => x.slug !== p.slug);
  const calc = p.payment.calc;
  const calcDown = calc ? (calc.price * calc.downPct) / 100 : 0;
  const calcMonthly = calc ? (calc.price - calcDown) / (calc.years * 12) : 0;

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <SetProject name={p.nameAr} chips={p.unitChips} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* ───────── HERO ───────── */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        {p.hero.image ? (
          <Img src={p.hero.image} alt={`${p.nameAr} — ${p.district}`} eager className="absolute inset-0 -z-20 h-full w-full object-cover" />
        ) : (
          <Art variant={p.art} className="absolute inset-0 -z-20" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-ink/95 via-ink/75 to-ink/40" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

        {p.announcement && (
          <div className="relative z-10 mt-[72px] border-y border-white/10 bg-cta/90 text-center text-[13px]">
            <LeadButton source="announcement" className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-4 py-2.5">
              <span className="latin rounded-full bg-white/15 px-2.5 py-0.5 text-[10px]">{p.announcement.tag}</span>
              <span>{p.announcement.text}</span>
              <span className="font-semibold underline underline-offset-4">احجز الآن</span>
            </LeadButton>
          </div>
        )}

        <div className={`mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:pb-24 ${p.announcement ? "pt-12 lg:pt-16" : "pt-32 lg:pt-40"}`}>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13px] backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-gold" /> {p.hero.pill}
            </span>
            <p className="latin mt-6 text-sm text-gold">{p.nameEn}</p>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.2] sm:text-5xl lg:text-6xl">
              {p.hero.h1a}
              <span className="mt-2 block text-gold">{p.hero.h1b}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-8 text-white/80">{p.hero.lead}</p>

            <div className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-x-reverse divide-white/15 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
              {p.hero.stats.map((s) => (
                <div key={s.label} className="px-3 py-4 text-center sm:px-5">
                  <p className="text-2xl font-extrabold text-white sm:text-3xl" style={{ fontFamily: "var(--font-head)" }}>
                    {s.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-4 text-white/70 sm:text-xs">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <WaLink className="inline-flex items-center gap-2 rounded-full bg-wa px-6 py-3.5 font-semibold text-white shadow-lg" label="اسأل على واتساب" />
              <CallLink className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white hover:bg-white/10">
                <Phone className="h-4 w-4" /> <span dir="ltr">{site.phone}</span>
              </CallLink>
            </div>
          </div>

          <div className="cut rounded-2xl bg-cream p-6 text-ink shadow-2xl sm:p-7">
            <p className="latin text-[11px] text-accent">Register Interest</p>
            <h2 className="mt-1 text-xl font-bold">احصل على الأسعار والمتاح</h2>
            <p className="mb-5 mt-1.5 text-sm text-ink/65">سيب بياناتك ونبعتلك التفاصيل على واتساب في أسرع وقت.</p>
            <LeadForm source="hero-form" />
          </div>
        </div>
      </section>

      {/* ───────── ABOUT ───────── */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>{p.about.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-snug text-ink lg:text-4xl">{p.about.title}</h2>
            {p.about.body.map((b) => (
              <p key={b} className="mt-4 text-[16px] leading-8 text-ink/75">
                {b}
              </p>
            ))}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {p.about.tiles.map((t) => (
                <div key={t.label} className="rounded-2xl bg-white p-4 ring-1 ring-ink/5">
                  <p className="text-xl font-extrabold text-ink lg:text-2xl" style={{ fontFamily: "var(--font-head)" }}>
                    {t.value}
                  </p>
                  <p className="mt-1 text-xs text-ink/60">{t.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="relative">
            {p.about.image ? (
              <Img src={p.about.image} alt={p.about.title} className="cut-lg aspect-[4/3] w-full rounded-2xl object-cover" />
            ) : (
              <Art variant={p.art} label={p.nameEn} className="cut-lg aspect-[4/3] w-full rounded-2xl" />
            )}
            <span className="latin absolute -bottom-5 right-6 rounded-xl bg-ink px-5 py-3 text-xs text-gold shadow-xl">{p.about.badge}</span>
          </Reveal>
        </div>
      </section>

      {/* ───────── UNITS ───────── */}
      <section id="units" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <Eyebrow>الوحدات والأسعار</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-ink lg:text-4xl">{p.units.title}</h2>
            <p className="mt-3 text-ink/70">{p.units.intro}</p>
          </Reveal>
          <div className={`mt-12 grid gap-6 sm:grid-cols-2 ${p.units.items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {p.units.items.map((u, i) => (
              <Reveal key={u.name} delay={i * 80}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-cream ring-1 ring-ink/5">
                  <div className="relative">
                    {u.image ? (
                      <Img src={u.image} alt={`${u.name} — ${p.nameAr}`} className="aspect-[4/3] w-full object-cover" />
                    ) : (
                      <Art variant={p.art} className="aspect-[4/3] w-full" />
                    )}
                    <span className="latin absolute right-3 top-3 rounded-md bg-ink/80 px-2.5 py-1 text-[10px] text-gold backdrop-blur">{u.latin}</span>
                    {u.imageNote && <span className="absolute bottom-2 left-2 rounded bg-ink/70 px-2 py-0.5 text-[10px] text-white/85">{u.imageNote}</span>}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-ink">{u.name}</h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {u.chips.map((c) => (
                        <span key={c} className="rounded-md bg-tint px-2 py-1 text-[11px] text-ink/80">
                          {c}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 rounded-xl bg-white p-4 ring-1 ring-ink/5">
                      <p className="text-[11px] text-ink/55">{u.priceLabel}</p>
                      <p className="mt-0.5 text-xl font-extrabold text-ink" style={{ fontFamily: "var(--font-head)" }}>
                        {u.price}
                      </p>
                      {u.note && <p className="mt-1 text-[11px] text-ink/50">{u.note}</p>}
                    </div>
                    <div className="mt-auto pt-5">
                      <LeadButton
                        source={`unit-${u.latin}`}
                        unit={p.unitChips.find((c) => u.name.includes(c) || c.includes(u.name)) || u.name}
                        title={`${u.name} — ${p.nameAr}`}
                        sub="ابعت بياناتك ونرسلك المساحات المتاحة والأسعار الحالية."
                        className="w-full rounded-xl bg-cta py-3 text-sm font-semibold text-white hover:bg-cta-2"
                      >
                        اعرف المساحات والمتاح
                      </LeadButton>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <WaLink
                          text={`مرحبًا، عايز تفاصيل ${u.name} في ${p.nameAr}`}
                          className="flex items-center justify-center gap-1.5 rounded-xl bg-wa/10 py-2.5 text-[13px] font-semibold text-wa"
                        />
                        <CallLink className="flex items-center justify-center gap-1.5 rounded-xl bg-ink/5 py-2.5 text-[13px] font-semibold text-ink" label="اتصال" />
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink/50">* {p.units.footnote}</p>
        </div>
      </section>

      {/* ───────── PAYMENT ───────── */}
      <section id="payment" className="bg-deep py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <Eyebrow dark>أنظمة السداد</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold lg:text-4xl">{p.payment.title}</h2>
            <p className="mt-3 text-white/70">{p.payment.intro}</p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.payment.plans.map((pl, i) => (
              <Reveal key={pl.title + i} delay={i * 70}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <p className="text-3xl font-extrabold text-gold" style={{ fontFamily: "var(--font-head)" }}>
                    {pl.value}
                  </p>
                  <p className="mt-3 font-semibold">{pl.title}</p>
                  <p className="mt-1 text-sm text-white/60">{pl.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className={`mt-12 grid gap-8 ${calc ? "lg:grid-cols-2" : ""}`}>
            <Reveal>
              <h3 className="text-xl font-bold">خطوات الحجز</h3>
              <ol className="mt-6 space-y-4">
                {[
                  { icon: ClipboardList, t: "سجّل بياناتك", d: "اسمك ورقمك والنشاط أو نوع الوحدة." },
                  { icon: FileText, t: "استلم المتاح والأسعار", d: "نبعتلك الوحدات المتاحة وأنظمة السداد على واتساب." },
                  { icon: Building2, t: "اختار وحدتك", d: "نساعدك تقارن الأدوار والمساحات والإطلالات." },
                  { icon: KeyRound, t: "احجز ووقّع", d: "بدفع المقدم والتعاقد مباشرة مع المطور." },
                ].map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/15 font-bold text-gold">{i + 1}</span>
                    <div>
                      <p className="flex items-center gap-2 font-semibold">
                        <s.icon className="h-4 w-4 text-gold" /> {s.t}
                      </p>
                      <p className="mt-0.5 text-sm text-white/60">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {calc && (
              <Reveal delay={120}>
                <div className="cut rounded-2xl bg-cream p-6 text-ink sm:p-8">
                  <p className="latin text-[11px] text-accent">Payment Example</p>
                  <h3 className="mt-1 text-xl font-bold">مثال سداد — {calc.label}</h3>
                  <dl className="mt-6 divide-y divide-ink/10 text-sm">
                    {[
                      ["السعر المبدئي", `${fmt(calc.price)} ج.م`],
                      [`المقدم (${calc.downPct}%)`, `${fmt(calcDown)} ج.م`],
                      ["القسط الشهري تقريبًا", `${fmt(calcMonthly)} ج.م`],
                      ["القسط الربع سنوي تقريبًا", `${fmt(calcMonthly * 3)} ج.م`],
                      ["مدة التقسيط", `${calc.years} سنين`],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between py-3">
                        <dt className="text-ink/65">{k}</dt>
                        <dd className="font-bold" style={{ fontFamily: "var(--font-head)" }}>
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <LeadButton
                    source="calculator"
                    title="اطلب نظام السداد بالتفصيل"
                    sub="نبعتلك جدول الأقساط للوحدة اللي تختارها."
                    className="mt-6 w-full rounded-xl bg-cta py-3.5 font-semibold text-white hover:bg-cta-2"
                  >
                    اطلب النظام بالتفصيل
                  </LeadButton>
                  <p className="mt-3 text-[11px] text-ink/50">* {p.payment.footnote}</p>
                </div>
              </Reveal>
            )}
          </div>
          {!calc && <p className="mt-8 text-xs text-white/50">* {p.payment.footnote}</p>}
        </div>
      </section>

      {/* ───────── LIFESTYLE ───────── */}
      <section id="lifestyle" className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <Eyebrow>المميزات</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-ink lg:text-4xl">{p.lifestyle.title}</h2>
            <p className="mt-3 text-ink/70">{p.lifestyle.intro}</p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.lifestyle.tiles.map((t, i) => (
              <Reveal key={t.title} delay={i * 70}>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
                  {t.image ? (
                    <Img src={t.image} alt={t.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  ) : (
                    <Art variant={p.art} className="h-full w-full" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                  {t.imageNote && <span className="absolute left-3 top-3 rounded bg-ink/70 px-2 py-0.5 text-[10px] text-white/85">{t.imageNote}</span>}
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="latin text-[10px] text-gold">{t.latin}</p>
                    <h3 className="mt-1 text-lg font-bold">{t.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/75">{t.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {p.lifestyle.amenities.map((a) => (
              <div key={a} className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-sm text-ink ring-1 ring-ink/5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-tint text-accent">
                  <Check className="h-4 w-4" />
                </span>
                {a}
              </div>
            ))}
          </Reveal>
          {p.lifestyle.note && <p className="mt-6 text-xs leading-6 text-ink/50">* {p.lifestyle.note}</p>}
        </div>
      </section>

      {/* ───────── MID CTA ───────── */}
      <section className="relative isolate overflow-hidden py-20 text-white">
        {p.midCta.image ? (
          <Img src={p.midCta.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        ) : (
          <Art variant={p.art} className="absolute inset-0 -z-20" />
        )}
        <div className="absolute inset-0 -z-10 bg-ink/80" />
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center">
          <Sparkles className="h-7 w-7 text-gold" />
          <h2 className="mt-4 text-3xl font-bold lg:text-4xl">{p.midCta.title}</h2>
          <p className="mt-3 max-w-2xl text-white/75">{p.midCta.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LeadButton source="mid-cta" className="rounded-full bg-cta px-7 py-3.5 font-semibold hover:bg-cta-2">
              ابعتلي الأسعار
            </LeadButton>
            <WaLink className="inline-flex items-center gap-2 rounded-full bg-wa px-7 py-3.5 font-semibold" label="واتساب" />
          </div>
        </div>
      </section>

      {/* ───────── LOCATION ───────── */}
      <section id="location" className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>الموقع</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-ink lg:text-4xl">{p.location.title}</h2>
            <p className="mt-4 leading-8 text-ink/75">{p.location.text}</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {p.location.tiles.map((t) => (
                <div key={t.label} className="rounded-2xl bg-cream p-4 ring-1 ring-ink/5">
                  <p className="text-lg font-extrabold text-ink" style={{ fontFamily: "var(--font-head)" }}>
                    {t.value}
                  </p>
                  <p className="mt-1 text-xs text-ink/60">{t.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.location.nearby.map((n) => (
                <span key={n} className="flex items-center gap-1 rounded-full bg-tint px-3 py-1.5 text-xs text-ink/80">
                  <MapPin className="h-3 w-3 text-accent" /> {n}
                </span>
              ))}
            </div>
            <LeadButton
              source="location"
              title="احجز زيارة للموقع"
              sub="سيب بياناتك ونرتب معاك معاد زيارة."
              cta="احجز الزيارة"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" /> احجز زيارة
            </LeadButton>
          </Reveal>
          <Reveal delay={120}>
            <iframe
              title={`موقع ${p.nameAr}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(p.location.mapQuery)}&z=14&output=embed`}
              className="cut-lg h-[420px] w-full rounded-2xl border-0 lg:h-full lg:min-h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>

      {/* ───────── BROCHURE ───────── */}
      <section className="relative isolate overflow-hidden bg-deep py-20 text-white">
        {p.brochure.image ? (
          <Img src={p.brochure.image} alt="" className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover blur-md" />
        ) : (
          <Art variant={p.art} className="absolute inset-0 -z-20 blur-sm" />
        )}
        <div className="absolute inset-0 -z-10 bg-ink/75" />
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center">
          <FileText className="h-8 w-8 text-gold" />
          <p className="latin mt-4 text-xs text-gold">Brochure & Masterplan</p>
          <h2 className="mt-2 text-3xl font-bold">{p.brochure.title}</h2>
          <p className="mt-3 text-white/75">{p.brochure.text}</p>
          <LeadButton
            source="brochure"
            title={`ابعتلي بروشور ${p.nameAr}`}
            sub="نبعتلك البروشور والأسعار على واتساب."
            cta="ابعتلي البروشور"
            className="mt-8 rounded-full bg-gold px-8 py-3.5 font-semibold text-ink hover:bg-white"
          >
            ابعتلي البروشور
          </LeadButton>
        </Reveal>
      </section>

      {/* ───────── GALLERY ───────── */}
      {p.gallery.length >= 3 && (
        <section className="bg-cream py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>معرض الصور</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-ink lg:text-4xl">{p.galleryTitle || `من داخل ${p.nameAr}`}</h2>
              {p.galleryNote && <p className="mt-3 max-w-3xl text-sm text-ink/60">{p.galleryNote}</p>}
            </Reveal>
            <div className="mt-10 grid auto-rows-[200px] grid-cols-2 gap-3 lg:auto-rows-[240px] lg:grid-cols-4">
              {p.gallery.map((g, i) => (
                <Reveal
                  key={g.src}
                  delay={i * 50}
                  className={`group relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "lg:row-span-2" : ""}`}
                >
                  <Img src={g.src} alt={g.caption} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute bottom-3 right-3 rounded-lg bg-ink/70 px-3 py-1.5 text-xs text-white backdrop-blur">{g.caption}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────── OTHER PROJECTS (hub) ───────── */}
      <section id="projects" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <Eyebrow>مشروعات دبي مصر في العاصمة</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-ink lg:text-4xl">{p.slug ? "مشروعات تانية ممكن تهمك" : "كل مشروعات دبي مصر في العاصمة الإدارية"}</h2>
            <p className="mt-3 text-ink/70">سكني وتجاري وإداري — كل مشروع له صفحة بالأسعار وأنظمة السداد.</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o, i) => (
              <Reveal key={o.nameEn} delay={i * 60}>
                <Link href={projectHref(o)} className="group block overflow-hidden rounded-2xl bg-cream ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative">
                    {o.hero.image ? (
                      <Img src={o.hero.image} alt={o.nameAr} className="aspect-[16/10] w-full object-cover" />
                    ) : (
                      <Art variant={o.art} label={o.nameEn} className="aspect-[16/10] w-full" />
                    )}
                    <span className="absolute right-3 top-3 rounded-md bg-ink/80 px-2.5 py-1 text-[11px] text-white backdrop-blur">{o.district}</span>
                  </div>
                  <div className="flex items-end justify-between gap-3 p-5">
                    <div>
                      <p className="latin text-[10px] text-accent">{o.nameEn}</p>
                      <h3 className="mt-1 text-lg font-bold text-ink">{o.nameAr}</h3>
                      <p className="mt-1 text-sm text-ink/60">{o.kind}</p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white transition group-hover:bg-cta">
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── DEVELOPER ───────── */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="cut-lg flex aspect-[16/10] flex-col items-center justify-center rounded-2xl bg-ink text-white">
              <span className="text-3xl font-extrabold tracking-[0.3em] sm:text-4xl" style={{ fontFamily: "var(--font-head)" }}>
                DUBAI MISR
              </span>
              <span className="latin mt-3 text-xs text-gold">Urban Community Developments</span>
              <span className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5 text-[11px] text-white/70">
                <span className="latin text-[10px] text-gold">Strategic Partner</span>
                <span className="font-semibold tracking-wide text-white">China State Construction · CSCEC</span>
              </span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Eyebrow>المطور العقاري</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-ink">{developer.title}</h2>
            {developer.body.map((b) => (
              <p key={b} className="mt-4 leading-8 text-ink/75">
                {b}
              </p>
            ))}
            {p.developerNote && <p className="mt-4 text-sm leading-7 text-ink/60">{p.developerNote}</p>}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {developer.stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-white p-4 ring-1 ring-ink/5">
                  <p className="text-2xl font-extrabold text-ink" style={{ fontFamily: "var(--font-head)" }}>
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-ink/60">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p className="latin text-xs text-accent">FAQ</p>
            <h2 className="mt-2 text-3xl font-bold text-ink">أسئلة شائعة عن {p.nameAr}</h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {p.faq.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-cream px-5 ring-1 ring-ink/5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-semibold text-ink">
                  {f.q}
                  <Plus className="faq-icon h-5 w-5 shrink-0 text-accent transition" />
                </summary>
                <p className="pb-5 leading-8 text-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FINAL CTA ───────── */}
      <section id="register" className="relative isolate overflow-hidden bg-ink py-20 text-white lg:py-28">
        <Art variant={p.art} className="absolute inset-0 -z-10 opacity-60" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <Eyebrow dark>احجز وحدتك</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-snug lg:text-5xl">
              {p.nameAr}
              <span className="mt-2 block text-gold">{p.hero.h1b}</span>
            </h2>
            <p className="mt-4 max-w-xl text-white/75">{p.hero.stats.map((s) => `${s.label}: ${s.value}`).join(" · ")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WaLink className="inline-flex items-center gap-2 rounded-full bg-wa px-6 py-3.5 font-semibold" label="واتساب">
                <MessageCircle className="h-4 w-4" /> <span dir="ltr">{site.whatsappDisplay}</span>
              </WaLink>
              <CallLink className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold">
                <Phone className="h-4 w-4" /> <span dir="ltr">{site.phone}</span>
              </CallLink>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="cut rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
              <h3 className="text-xl font-bold">سجّل اهتمامك</h3>
              <p className="mb-5 mt-1 text-sm text-white/65">هنتواصل معاك بالمتاح والأسعار وأنظمة السداد.</p>
              <LeadForm source="final-form" dark />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
