import {
  FiHeart,
  FiUser,
  FiActivity,
  FiClock,
  FiTool,
  FiShield,
} from "react-icons/fi";
import Slider from "../Slider";
import { trustFactors } from "@/app/data";

const icons = [FiHeart, FiUser, FiActivity, FiClock, FiTool, FiShield];

export default function WhyTrustSection() {
  return (
    <Slider
      className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20"
      tag="Committed to Quality Care"
      title="Why Families Trust DreamLab Hospital"
      text="Experience compassionate care, advanced medical technology, and expert specialists—all under one roof."
    >
      {trustFactors.map((factor, i) => {
        const Icon = icons[i];
        return (
          <article
            key={factor.title}
            className="min-w-70 md:min-w-77.5 pr-5 border-r border-[#dceae4] hover-lift animate-slide-up"
          >
            <h3 className="flex gap-3 mb-5 md:mb-7 items-center text-lg md:text-xl font-semibold">
              <Icon className="text-[#0d8a5f] text-xl animate-pulse-soft" />{" "}
              {factor.title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {factor.description}
            </p>
          </article>
        );
      })}
    </Slider>
  );
}
