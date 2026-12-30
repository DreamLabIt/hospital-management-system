import { FiPlusSquare, FiChevronRight } from "react-icons/fi";
import { departments } from "@/app/data";

const Tag = ({ children }: { children: string }) => (
  <span className="inline-block border border-[#0d8a5f] text-[#0f6b45] bg-white rounded-full px-3 py-0.5 text-xs font-medium">
    {children}
  </span>
);

export default function DepartmentsSection() {
  return (
    <section className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20">
      <div className="animate-fade-in">
        <Tag>Specialized Medical Care</Tag>
      </div>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold my-2.5 animate-slide-up">Explore Our Medical Departments</h2>
      <p className="text-gray-600 leading-relaxed text-sm md:text-base animate-slide-up delay-100">
        Explore specialized departments staffed by experienced doctors and equipped
        <br className="hidden md:inline" />
        to provide exceptional care for every stage of your health journey.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mt-8">
        {departments.map((dept, idx) => (
          <article
            key={dept.title}
            className={`bg-[#0f6b45] text-white rounded-xl p-5 md:p-6 flex flex-col items-start gap-3 md:gap-4 hover:bg-[#0d8a5f] transition-all duration-300 hover-lift animate-scale-in delay-${idx * 100}`}
          >
            <div className="inline-grid place-items-center w-9 h-9 rounded-lg bg-white text-[#0f6b45] hover-scale">
              <FiPlusSquare />
            </div>
            <h3 className="text-lg md:text-xl font-semibold">{dept.title}</h3>
            <p className="text-green-100 flex-1 leading-relaxed text-sm md:text-base">{dept.description}</p>
            <a
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[#0f6b45] border border-white bg-white rounded-lg font-semibold text-sm hover:bg-green-50 transition-all duration-300 hover-scale"
              href="#specialists"
            >
              View Doctors <FiChevronRight />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
