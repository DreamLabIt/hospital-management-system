"use client";

import { useRef } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

export default function Slider({
  tag,
  title,
  text,
  className,
  children,
}: {
  tag: string;
  title: string;
  text: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) =>
    ref.current?.scrollBy({ left: d * 280, behavior: "smooth" });

  const isWhiteText =
    className?.includes("text-white") || className?.includes("bg-[#0f6b45]");

  return (
    <section className={className}>
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-5 mb-7">
        <div className="flex-1">
          <span
            className={`inline-block border rounded-full px-3 py-0.5 text-xs font-medium mb-2 ${
              isWhiteText
                ? "border-white text-white bg-[#0f6b45]"
                : "border-[#0d8a5f] text-[#0f6b45] bg-white"
            }`}
          >
            {tag}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold my-2.5 leading-tight">
            {title}
          </h2>
          <p
            className={`max-w-2xl leading-relaxed text-sm md:text-base ${isWhiteText ? "text-green-100" : "text-gray-600"}`}
          >
            {text}
          </p>
        </div>
        <div className="flex gap-2.5 shrink-0">
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className={`w-9 h-9 rounded-full border cursor-pointer grid place-items-center transition-colors ${
              isWhiteText
                ? "border-white bg-white/10 text-white hover:bg-white hover:text-[#0f6b45]"
                : "border-[#0d8a5f] bg-white text-[#0d8a5f] hover:bg-[#0d8a5f] hover:text-white"
            }`}
          >
            <FiArrowLeft />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next"
            className={`w-9 h-9 rounded-full cursor-pointer grid place-items-center transition-colors ${
              isWhiteText
                ? "bg-white text-[#0f6b45] hover:bg-white/90"
                : "bg-[#0d8a5f] text-white hover:bg-[#0f6b45]"
            }`}
          >
            <FiArrowRight />
          </button>
        </div>
      </div>
      <div
        className="flex gap-4 md:gap-5 overflow-x-auto pb-2"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        ref={ref}
      >
        {children}
      </div>
      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
