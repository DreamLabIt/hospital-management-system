import { FiChevronRight } from "react-icons/fi";
import Slider from "../Slider";
import { newsItems } from "@/app/data";
import Image from "next/image";

const Tag = ({ children }: { children: string }) => (
  <span className="inline-block border border-[#0d8a5f] text-[#0f6b45] bg-white rounded-full px-3 py-0.5 text-xs font-medium">
    {children}
  </span>
);

export default function NewsSection() {
  return (
    <Slider
      className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20"
      tag="Stay Informed"
      title="Hospital Updates & Health Insights"
      text="Stay informed with the latest hospital news, health tips, medical updates, and community initiatives."
    >
      {newsItems.map((item, i) => (
        <article
          key={item.title}
          className="min-w-65 md:min-w-70 rounded-xl overflow-hidden bg-[#0f6b45] text-white hover:bg-[#0d8a5f] transition-colors"
        >
          <Image
            src={`/news${i}.webp`}
            alt={item.title}
            width={400}
            height={300}
            className="w-full aspect-3/2 object-cover rounded-none"
          />
          <div className="p-4">
            <Tag>{item.category}</Tag>
            <h3 className="text-base md:text-lg font-semibold my-2">
              {item.title}
            </h3>
            <p className="text-green-100 mb-3.5 line-clamp-3 leading-relaxed text-sm">
              {item.description}
            </p>
            <a
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white text-white rounded-lg font-semibold text-sm hover:bg-white hover:text-[#0f6b45] transition-colors"
              href="#"
            >
              View Details <FiChevronRight />
            </a>
          </div>
        </article>
      ))}
    </Slider>
  );
}
