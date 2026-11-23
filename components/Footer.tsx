import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { projects, projectHref } from "@/lib/projects";
import { site } from "@/lib/site";
import { CallLink, PrivacyButton, WaLink } from "./client";

export default function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-16 text-white/70 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="text-xl font-extrabold tracking-[0.28em] text-white" style={{ fontFamily: "var(--font-head)" }}>
              DUBAI MISR
            </p>
            <p className="latin mt-2 text-[10px] text-gold">New Administrative Capital</p>
            <p className="mt-4 max-w-sm text-sm leading-7">
              مشروعات {site.developerAr} في العاصمة الإدارية الجديدة — الأسعار وأنظمة السداد والمتاح.
            </p>
          </div>
          <div>
            <p className="font-semibold text-white">المشروعات</p>
            <ul className="mt-4 space-y-2 text-sm">
              {projects.map((p) => (
                <li key={p.nameEn}>
                  <Link href={projectHref(p)} className="hover:text-gold">
                    {p.nameAr} <span className="text-white/40">— {p.district}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">تواصل معنا</p>
            <div className="mt-4 space-y-3 text-sm">
              <CallLink className="flex items-center gap-2 hover:text-gold">
                <Phone className="h-4 w-4" /> <span dir="ltr">{site.phone}</span>
              </CallLink>
              <WaLink className="flex items-center gap-2 hover:text-gold">
                <MessageCircle className="h-4 w-4" /> <span dir="ltr">{site.whatsappDisplay}</span>
              </WaLink>
              <PrivacyButton className="hover:text-gold" />
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-3 border-t border-white/10 pt-8 text-xs leading-6 text-white/50">
          <p>
            <strong className="text-white/70">إفصاح:</strong> ده موقع تسويقي مستقل يديره فريق مبيعات عقاري مستقل، وليس الموقع الرسمي لشركة {site.developerAr} ({site.developerEn}). كل العلامات التجارية وأسماء المشروعات ملك أصحابها.
          </p>
          <p>
            <strong className="text-white/70">أسعار استرشادية:</strong> الأسعار والمساحات وأنظمة السداد تقريبية وقابلة للتغيير بدون إشعار مسبق، والصور توضيحية. التعاقد النهائي بيتم مباشرة مع الشركة المطورة.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} جميع الحقوق محفوظة</p>
          {site.agency.url ? (
            <a href={site.agency.url} target="_blank" rel="nofollow noopener" className="hover:text-gold">
              Designed &amp; Managed by {site.agency.name}
            </a>
          ) : (
            <span>Designed &amp; Managed by {site.agency.name}</span>
          )}
        </div>
      </div>
    </footer>
  );
}
