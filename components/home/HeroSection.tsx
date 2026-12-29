import type { Stat } from "@/types";
import Image from "next/image";

const Tag = ({ children }: { children: string }) => (
  <span className="inline-block border border-[#0d8a5f] text-[#0f6b45] bg-white rounded-full px-3 py-0.5 text-xs font-medium">
    {children}
  </span>
);

const stats: Stat[] = [
  { value: "54", label: "Departments" },
  { value: "72+", label: "Specialist Doctors" },
  { value: "300+", label: "Trained Nurse" },
];

export default function HeroSection() {
  return (
    <section className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
      <div>
        <Tag>10,000+ Happy Patient</Tag>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold my-4 leading-tight">
          Complete Care for
          <br />
          Every Stage of Life
        </h1>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
          Discover comprehensive healthcare services, advanced diagnostics, and
          specialists dedicated to keeping your family healthy.
        </p>
        <div className="flex gap-3 flex-wrap mt-6">
          <a
            className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 md:py-3 bg-[#0d8a5f] text-white rounded-lg font-semibold text-sm hover:bg-[#0f6b45] transition-colors"
            href="#specialists"
          >
            Find a Doctor
          </a>
          <a
            className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 md:py-3 border border-[#0d8a5f] rounded-lg text-[#0d8a5f] font-semibold text-sm bg-white hover:bg-[#0d8a5f] hover:text-white transition-colors"
            href="tel:01558220134"
          >
            Book Appointment
          </a>
        </div>
        <div className="flex flex-wrap mt-8 gap-5 md:gap-7">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`${idx > 0 ? "pl-5 md:pl-7 border-l border-[#dceae4]" : ""}`}
            >
              <b className="block text-2xl md:text-3xl font-semibold text-[#0f6b45]">
                {stat.value}
              </b>
              <span className="text-xs md:text-sm text-gray-600">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="order-first md:order-last">
        <Image
          src="/hero.webp"
          alt="City Hospital building"
          height={400}
          width={500}
          className="w-full rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
}
