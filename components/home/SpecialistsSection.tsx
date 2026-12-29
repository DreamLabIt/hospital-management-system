import { FiChevronRight } from "react-icons/fi";
import { specialists } from "@/app/data";

const Tag = ({ children }: { children: string }) => (
  <span className="inline-block border border-[#0d8a5f] text-[#0f6b45] bg-white rounded-full px-3 py-0.5 text-xs font-medium">
    {children}
  </span>
);

export default function SpecialistsSection() {
  return (
    <section
      id="specialists"
      className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20 bg-gray-50"
    >
      <Tag>Expert Care Starts Here</Tag>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold my-2.5">
        Find Your Specialist
      </h2>
      <p className="text-gray-600 leading-relaxed text-sm md:text-base">
        Explore a wide range of medical specialties and connect with the right
        <br className="hidden md:inline" />
        department for your treatment.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-7 md:mt-10">
        {specialists.map((col, i) => (
          <ul key={i} className="bg-white rounded-lg p-4 shadow-sm">
            {col.map((specialist) => (
              <li key={specialist}>
                <a
                  className="flex justify-between items-center gap-2 min-h-16 py-2 px-2.5 border-b border-[#dceae4] text-[#0f6b45] font-semibold text-xs md:text-sm hover:text-[#0d8a5f] hover:bg-green-50 transition-colors last:border-b-0"
                  href="#"
                >
                  <span className="leading-tight">{specialist}</span>
                  <FiChevronRight className="shrink-0 text-base" />
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
