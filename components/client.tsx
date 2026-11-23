"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle, Phone, X, Send, Loader2, ShieldCheck, CalendarCheck } from "lucide-react";
import { site, telLink, waLink } from "@/lib/site";

/* ─────────────── tracking ─────────────── */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
export type ConvKind = "form" | "whatsapp" | "call";
export function trackConversion(kind: ConvKind) {
  const sendTo = site.conversions[kind];
  if (typeof window !== "undefined" && window.gtag && sendTo) {
    window.gtag("event", "conversion", { send_to: sendTo });
  }
}

function getAttribution() {
  try {
    return JSON.parse(sessionStorage.getItem("attr") || "{}") as Record<string, string>;
  } catch {
    return {};
  }
}

export function UtmCapture() {
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
      const prev = getAttribution();
      const next: Record<string, string> = { ...prev };
      keys.forEach((k) => {
        const v = p.get(k);
        if (v) next[k] = v;
      });
      if (!next.landing) next.landing = window.location.pathname;
      sessionStorage.setItem("attr", JSON.stringify(next));
    } catch {}
  }, []);
  return null;
}

/* ─────────────── lead context ─────────────── */
type LeadOpts = {
  source?: string;
  unit?: string;
  title?: string;
  sub?: string;
  cta?: string;
};
type Ctx = {
  project: { name: string; chips: string[] };
  setProject: (p: { name: string; chips: string[] }) => void;
  open: (o?: LeadOpts) => void;
  openPrivacy: () => void;
};
const LeadCtx = createContext<Ctx | null>(null);
export const useLead = () => {
  const c = useContext(LeadCtx);
  if (!c) throw new Error("LeadProvider missing");
  return c;
};

export function LeadProvider({ children }: { children: React.ReactNode }) {
  const [opts, setOpts] = useState<LeadOpts | null>(null);
  const [privacy, setPrivacy] = useState(false);
  const [project, setProject] = useState({ name: "Dubai Misr", chips: [] as string[] });
  const shown = useRef(false);

  const open = useCallback((o: LeadOpts = {}) => {
    shown.current = true;
    try {
      sessionStorage.setItem("popupShown", "1");
    } catch {}
    setOpts(o);
  }, []);

  // auto popup: after N seconds or X% scroll, once per session, never while typing
  useEffect(() => {
    try {
      if (sessionStorage.getItem("popupShown")) shown.current = true;
    } catch {}
    const fire = () => {
      if (shown.current) return;
      const el = document.activeElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      open({
        source: "auto-popup",
        title: "احصل على الأسعار والمتاح",
        sub: "سيب رقمك ونبعتلك الأسعار وأنظمة السداد على واتساب.",
      });
    };
    const t = setTimeout(fire, site.popupDelayMs);
    const onScroll = () => {
      const h = document.documentElement;
      if ((h.scrollTop + h.clientHeight) / h.scrollHeight >= site.popupScrollRatio) fire();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = opts || privacy ? "hidden" : "";
  }, [opts, privacy]);

  return (
    <LeadCtx.Provider value={{ project, setProject, open, openPrivacy: () => setPrivacy(true) }}>
      {children}
      {opts && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={() => setOpts(null)}>
          <div className="cut relative w-full max-w-md rounded-t-2xl bg-cream p-6 shadow-2xl sm:rounded-2xl sm:p-7" onClick={(e) => e.stopPropagation()}>
            <button aria-label="إغلاق" onClick={() => setOpts(null)} className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ink/5 text-ink hover:bg-ink/10">
              <X className="h-4 w-4" />
            </button>
            <p className="latin text-[11px] text-accent">{project.name}</p>
            <h3 className="mt-1 text-xl font-bold text-ink">{opts.title || "احجز وحدتك الآن"}</h3>
            <p className="mt-1.5 text-sm text-ink/70">{opts.sub || "سيب بياناتك ونتواصل معاك بالمتاح والأسعار."}</p>
            <div className="mt-5">
              <LeadForm source={opts.source || "modal"} defaultUnit={opts.unit} cta={opts.cta} compact />
            </div>
          </div>
        </div>
      )}
      {privacy && <PrivacyModal onClose={() => setPrivacy(false)} />}
    </LeadCtx.Provider>
  );
}

export function SetProject({ name, chips }: { name: string; chips: string[] }) {
  const { setProject } = useLead();
  useEffect(() => setProject({ name, chips }), [name, chips, setProject]);
  return null;
}

/* ─────────────── lead button ─────────────── */
export function LeadButton({
  children,
  className = "",
  source,
  unit,
  title,
  sub,
  cta,
}: LeadOpts & { children: React.ReactNode; className?: string }) {
  const { open } = useLead();
  return (
    <button type="button" className={className} onClick={() => open({ source, unit, title, sub, cta })}>
      {children}
    </button>
  );
}

/* ─────────────── tracked links ─────────────── */
export function WaLink({ text, className = "", children, label = "واتساب" }: { text?: string; className?: string; children?: React.ReactNode; label?: string }) {
  const { project } = useLead();
  const msg = text || `مرحبًا، عايز أعرف الأسعار والمتاح في ${project.name}`;
  return (
    <a href={waLink(msg)} target="_blank" rel="noopener" aria-label={label} className={className} onClick={() => trackConversion("whatsapp")}>
      {children ?? (
        <>
          <MessageCircle className="h-4 w-4" /> {label}
        </>
      )}
    </a>
  );
}

export function CallLink({ className = "", children, label = "اتصل بنا" }: { className?: string; children?: React.ReactNode; label?: string }) {
  return (
    <a href={telLink} aria-label={label} className={className} onClick={() => trackConversion("call")}>
      {children ?? (
        <>
          <Phone className="h-4 w-4" /> {label}
        </>
      )}
    </a>
  );
}

/* ─────────────── lead form ─────────────── */
export function LeadForm({
  source,
  defaultUnit,
  cta,
  compact = false,
  dark = false,
}: {
  source: string;
  defaultUnit?: string;
  cta?: string;
  compact?: boolean;
  dark?: boolean;
}) {
  const router = useRouter();
  const { project } = useLead();
  const chips = project.chips;
  const [unit, setUnit] = useState(defaultUnit || "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (defaultUnit) setUnit(defaultUnit);
  }, [defaultUnit]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("botcheck")) return;
    const clean = phone.replace(/[^\d+]/g, "");
    if (name.trim().length < 2) return setErr("من فضلك اكتب اسمك");
    if (clean.replace(/\D/g, "").length < 10) return setErr("من فضلك اكتب رقم موبايل صحيح");
    setErr("");
    setBusy(true);
    const attr = getAttribution();
    const payload = {
      name: name.trim(),
      phone: clean,
      project: project.name,
      unit: unit || "غير محدد",
      source,
      page: window.location.pathname,
      ...attr,
    };
    try {
      sessionStorage.setItem("popupShown", "1");
    } catch {}

    if (site.web3formsKey) {
      try {
        const r = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: site.web3formsKey,
            subject: `${site.leadEmailSubject} — ${project.name}`,
            from_name: "Dubai Misr Landing",
            ...payload,
          }),
        });
        const j = await r.json();
        if (!j.success) throw new Error(j.message);
        trackConversion("form");
        router.push("/thank-you");
        return;
      } catch {
        setBusy(false);
        setErr("حصلت مشكلة في الإرسال — كلمنا على واتساب مباشرة.");
        return;
      }
    }

    // fallback: WhatsApp
    trackConversion("form");
    const msg = `مرحبًا، أنا ${payload.name}\nرقمي: ${payload.phone}\nمهتم بـ: ${project.name} — ${payload.unit}`;
    window.open(waLink(msg), "_blank");
    router.push("/thank-you");
  }

  const input = dark
    ? "w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-gold"
    : "w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-ink placeholder:text-ink/40 outline-none focus:border-accent";

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      {chips.length > 0 && (
        <div>
          <p className={`mb-2 text-xs font-medium ${dark ? "text-white/70" : "text-ink/60"}`}>مهتم بـ</p>
          <div className="grid grid-cols-2 gap-2">
            {chips.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setUnit(c)}
                className={`rounded-lg border px-3 py-2 text-[13px] transition ${
                  unit === c
                    ? "border-cta bg-cta text-white"
                    : dark
                      ? "border-white/15 bg-white/5 text-white/85 hover:border-gold"
                      : "border-ink/10 bg-tint/60 text-ink hover:border-accent"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
      <input className={input} placeholder="الاسم" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-label="الاسم" />
      <input
        className={input}
        placeholder="رقم الموبايل"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        inputMode="tel"
        dir="ltr"
        style={{ textAlign: "right" }}
        autoComplete="tel"
        aria-label="رقم الموبايل"
      />
      {err && <p className="text-sm text-red-500">{err}</p>}
      <button
        disabled={busy}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-cta px-5 py-3.5 font-semibold text-white transition hover:bg-cta-2 disabled:opacity-70"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {cta || "ابعتلي الأسعار والمتاح"}
      </button>
      {!compact && (
        <p className={`flex items-center gap-1.5 text-[11px] ${dark ? "text-white/55" : "text-ink/50"}`}>
          <ShieldCheck className="h-3.5 w-3.5" /> بياناتك بتُستخدم للرد على طلبك بس.
        </p>
      )}
    </form>
  );
}

/* ─────────────── reveal ─────────────── */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ─────────────── floating + mobile bar ─────────────── */
export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 left-6 z-50 hidden flex-col gap-3 md:flex">
      <WaLink className="wa-pulse grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-lg" label="واتساب">
        <MessageCircle className="h-6 w-6" />
      </WaLink>
      <CallLink className="grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-lg" label="اتصل">
        <Phone className="h-5 w-5" />
      </CallLink>
    </div>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-ink/10 bg-cream/95 backdrop-blur md:hidden">
      <CallLink className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium text-ink">
        <Phone className="h-5 w-5" /> اتصال
      </CallLink>
      <WaLink className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium text-wa">
        <MessageCircle className="h-5 w-5" /> واتساب
      </WaLink>
      <LeadButton source="mobile-bar" className="flex flex-col items-center gap-0.5 bg-cta py-2.5 text-[11px] font-medium text-white">
        <CalendarCheck className="h-5 w-5" /> الأسعار
      </LeadButton>
    </div>
  );
}

/* ─────────────── cookies + privacy ─────────────── */
export function CookieConsent() {
  const [show, setShow] = useState(false);
  const { openPrivacy } = useLead();
  useEffect(() => {
    try {
      if (!localStorage.getItem("cookie-ok")) setShow(true);
    } catch {}
  }, []);
  if (!show) return null;
  const close = () => {
    try {
      localStorage.setItem("cookie-ok", "1");
    } catch {}
    setShow(false);
  };
  return (
    <div className="fixed inset-x-3 bottom-20 z-[60] mx-auto max-w-lg rounded-2xl bg-ink p-4 text-sm text-white shadow-2xl md:bottom-6">
      <p className="text-white/85">
        بنستخدم ملفات الكوكيز لتحسين تجربتك وقياس أداء الإعلانات.{" "}
        <button onClick={openPrivacy} className="text-gold underline">
          سياسة الخصوصية
        </button>
      </p>
      <div className="mt-3 flex gap-2">
        <button onClick={close} className="rounded-lg bg-cta px-4 py-2 font-medium">
          موافق
        </button>
        <button onClick={close} className="rounded-lg bg-white/10 px-4 py-2">
          إغلاق
        </button>
      </div>
    </div>
  );
}

export function PrivacyButton({ className = "" }: { className?: string }) {
  const { openPrivacy } = useLead();
  return (
    <button onClick={openPrivacy} className={className}>
      سياسة الخصوصية
    </button>
  );
}

function PrivacyModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-cream p-6 text-sm leading-7 text-ink/80 sm:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-ink">سياسة الخصوصية وإخلاء المسؤولية</h3>
          <button aria-label="إغلاق" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-ink/5">
            <X className="h-4 w-4" />
          </button>
        </div>
        <h4 className="mt-2 font-bold text-ink">البيانات اللي بنجمعها</h4>
        <p>الاسم ورقم الموبايل ونوع الوحدة اللي بتختارها، بالإضافة لبيانات مصدر الزيارة (زي الحملة الإعلانية) لقياس أداء الإعلانات.</p>
        <h4 className="mt-4 font-bold text-ink">استخدام البيانات</h4>
        <p>بنستخدم بياناتك علشان نتواصل معاك بخصوص طلبك فقط، ومش بنبيعها أو نشاركها مع أي طرف لأغراض تسويقية.</p>
        <h4 className="mt-4 font-bold text-ink">الكوكيز وأدوات القياس</h4>
        <p>الموقع ممكن يستخدم Google Ads وأدوات تحليل لقياس التحويلات. تقدر تمسح الكوكيز من إعدادات المتصفح في أي وقت.</p>
        <h4 className="mt-4 font-bold text-ink">إخلاء المسؤولية</h4>
        <p>
          ده موقع تسويقي مستقل يديره فريق مبيعات عقاري، وليس الموقع الرسمي لشركة {site.developerAr}. كل العلامات التجارية والأسماء ملك أصحابها. الأسعار والمساحات وأنظمة السداد استرشادية وقابلة للتغيير بدون إشعار، والصور توضيحية. التعاقد النهائي بيتم مباشرة مع الشركة المطورة.
        </p>
        <h4 className="mt-4 font-bold text-ink">التواصل</h4>
        <p>
          لأي استفسار أو طلب حذف بياناتك: اتصل على <span dir="ltr">{site.phone}</span> أو واتساب <span dir="ltr">{site.whatsappDisplay}</span>.
        </p>
      </div>
    </div>
  );
}
