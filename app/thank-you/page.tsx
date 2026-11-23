import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { site, telLink, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "شكرًا لتسجيلك — Dubai Misr",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-cream px-4 py-28">
      <div className="cut w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-xl ring-1 ring-ink/5">
        <CheckCircle2 className="mx-auto h-14 w-14 text-cta" />
        <h1 className="mt-5 text-2xl font-bold text-ink">شكرًا — طلبك وصلنا</h1>
        <p className="mt-3 leading-7 text-ink/70">هنتواصل معاك في أقرب وقت بالأسعار والمتاح. لو مستعجل كلمنا مباشرة:</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={waLink("مرحبًا، سجلت بياناتي وعايز أعرف التفاصيل")} className="flex items-center justify-center gap-2 rounded-xl bg-wa py-3 font-semibold text-white">
            <MessageCircle className="h-4 w-4" /> واتساب
          </a>
          <a href={telLink} className="flex items-center justify-center gap-2 rounded-xl bg-ink py-3 font-semibold text-white">
            <Phone className="h-4 w-4" /> <span dir="ltr">{site.phone}</span>
          </a>
        </div>
        <Link href="/" className="mt-6 inline-block text-sm text-accent underline underline-offset-4">
          الرجوع للصفحة الرئيسية
        </Link>
      </div>
    </main>
  );
}
