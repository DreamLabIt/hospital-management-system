import { FiFileText } from "react-icons/fi";
import type { AboutItem } from "@/types";

const Tag = ({ children }: { children: string }) => (
  <span className="inline-block border border-[#0d8a5f] text-[#0f6b45] bg-white rounded-full px-3 py-0.5 text-xs font-medium">
    {children}
  </span>
);

const aboutItems: AboutItem[] = [
  {
    title: "About DreamLab Hospital",
    description: "DreamLab Hospital has all the characteristics of a world-class hospital with wide range of services.",
  },
  {
    title: "Our Mission",
    description: "We are dedicated to meeting the needs of patient, staff and our nation.",
  },
  {
    title: "Our Vision",
    description:
      "To be a renowned organization at the leading edge of Medicine, providing quality healthcare to meet our nation's aspirations.",
  },
];

export default function WelcomeSection() {
  return (
    <section className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20 bg-[#0f6b45] text-white">
      <div className="animate-fade-in">
        <Tag>Trusted Healthcare Since 1999</Tag>
      </div>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold my-2.5 animate-slide-up">Welcome to DreamLab Hospital</h2>
      <p className="text-green-100 leading-relaxed text-sm md:text-base animate-slide-up delay-100">
        Discover comprehensive healthcare services, advanced diagnostics, and
        <br className="hidden md:inline" />
        specialists dedicated to keeping your family healthy.
      </p>
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mt-7 md:mt-10">
        <img src="/about.webp" alt="Surgery at DreamLab Hospital" className="w-full rounded-lg shadow-lg animate-slide-right hover-lift" />
        <div className="animate-slide-left">
          {aboutItems.map((item, idx) => (
            <div className={`flex gap-3.5 mb-6 md:mb-7 animate-slide-up delay-${(idx + 1) * 100}`} key={item.title}>
              <div className="inline-grid place-items-center w-9 h-9 rounded-lg bg-white text-[#0f6b45] flex-shrink-0 hover-scale">
                <FiFileText />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold mb-1">{item.title}</h3>
                <p className="text-green-100 leading-relaxed text-sm md:text-base">{item.description}</p>
              </div>
            </div>
          ))}
          <a
            className="inline-flex items-center gap-2 px-4 py-2.5 text-[#0f6b45] border border-white bg-white rounded-lg font-semibold text-sm hover:bg-green-50 transition-all duration-300 mt-2 hover-scale"
            href="#"
          >
            Learn more about DreamLab Hospital
          </a>
        </div>
      </div>
    </section>
  );
}
