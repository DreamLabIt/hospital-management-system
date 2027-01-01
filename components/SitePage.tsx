import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

type SitePageProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  children?: React.ReactNode;
};

export default function SitePage({
  eyebrow = "DreamLab Hospital",
  title,
  description,
  primaryAction,
  secondaryAction,
  children,
}: SitePageProps) {
  return (
    <>
      <Header />
      <main className="text-gray-800">
        <section className="relative z-0 overflow-hidden bg-linear-to-br from-[#0f6b45] via-[#0d8a5f] to-[#0a5a3a] text-white">
          <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
            <div className="absolute -top-16 -left-10 h-72 w-72 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white blur-3xl" />
          </div>
          <div className="relative z-1 px-5 md:px-20 lg:px-32 xl:px-40 py-16 md:py-24">
            <p className="text-green-100 font-semibold tracking-wide uppercase text-sm mb-3 animate-slide-down">
              {eyebrow}
            </p>
            <h1 className="text-3xl md:text-5xl font-bold max-w-4xl leading-tight animate-slide-up">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-green-50/95 text-base md:text-lg leading-relaxed animate-slide-up delay-100">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-slide-up delay-200">
              {primaryAction && (
                <Link
                  href={primaryAction.href}
                  className="inline-flex items-center justify-center rounded-lg bg-white text-[#0f6b45] px-6 py-3 font-semibold hover:bg-green-50 transition-all duration-300 hover-lift"
                >
                  {primaryAction.label}
                </Link>
              )}
              {secondaryAction && (
                <Link
                  href={secondaryAction.href}
                  className="inline-flex items-center justify-center rounded-lg border border-white/70 text-white px-6 py-3 font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  {secondaryAction.label}
                </Link>
              )}
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 text-white/90 px-6 py-3 font-semibold hover:bg-white/10 transition-all duration-300"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>

        <section className="px-5 md:px-20 lg:px-32 xl:px-40 py-12 md:py-16 bg-[#f7fbf9]">
          <div className="max-w-5xl">
            {children ?? (
              <div className="bg-white border border-[#dceae4] rounded-2xl p-6 md:p-10 shadow-sm">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Page information coming soon
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  This page is part of the DreamLab Hospital website navigation.
                  Detailed content for this section will be added here. In the
                  meantime, you can contact us for assistance or book an
                  appointment.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#f2f8f5] border border-[#dceae4] p-5">
                    <h3 className="font-semibold text-[#0f6b45] mb-2">
                      Need help now?
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Our support team is available to guide you.
                    </p>
                    <a
                      href="tel:01558220134"
                      className="text-[#0d8a5f] font-semibold hover:underline"
                    >
                      01558 220134
                    </a>
                  </div>
                  <div className="rounded-xl bg-[#f2f8f5] border border-[#dceae4] p-5">
                    <h3 className="font-semibold text-[#0f6b45] mb-2">
                      Visit DreamLab Hospital
                    </h3>
                    <p className="text-sm text-gray-600">
                      1/8, Block-E, Lalmatia, Satmosjid Road, Mohammadpur,
                      Dhaka-1207
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
