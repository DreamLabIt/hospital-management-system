"use client";

import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
import { testimonials } from "@/app/data";

const Tag = ({ children }: { children: string }) => (
  <span className="inline-block border border-[#0d8a5f] text-[#0f6b45] bg-white rounded-full px-3 py-0.5 text-xs font-medium">
    {children}
  </span>
);

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20 bg-[#0f6b45] text-white">
      <div className="text-center mb-10">
        <div className="inline-block animate-fade-in">
          <Tag>Patient Voices</Tag>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold my-2.5 animate-slide-up">
          What Our Patients Say
        </h2>
        <p className="text-green-100 leading-relaxed text-sm md:text-base animate-slide-up delay-100 max-w-2xl mx-auto">
          Real experiences from real patients. Your health and satisfaction are
          our top priorities.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Main Testimonial Card */}
        <div className="bg-white text-gray-800 rounded-2xl p-8 md:p-10 shadow-2xl animate-scale-in relative">
          {/* Quote Icon */}
          <div className="absolute top-6 left-6 text-6xl text-[#0f6b45]/10 font-serif">
            "
          </div>

          {/* Rating Stars */}
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(currentTestimonial.rating)].map((_, i) => (
              <FiStar
                key={i}
                className="fill-amber-400 text-amber-400"
                size={20}
              />
            ))}
          </div>

          {/* Testimonial Text */}
          <p className="text-center text-base md:text-lg leading-relaxed mb-6 relative z-10 italic">
            {currentTestimonial.text}
          </p>

          {/* Patient Info */}
          <div className="flex flex-col items-center gap-3">
            <img
              src={currentTestimonial.image}
              alt={currentTestimonial.name}
              className="w-16 h-16 rounded-full object-cover border-4 border-[#0f6b45]"
            />
            <div className="text-center">
              <h4 className="font-semibold text-lg text-[#0f6b45]">
                {currentTestimonial.name}
              </h4>
              <p className="text-sm text-gray-600">
                {currentTestimonial.treatment}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Age: {currentTestimonial.age}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full bg-[#0f6b45] text-white flex items-center justify-center hover:bg-[#0d8a5f] transition-all duration-300 hover-scale"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft size={20} />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full bg-[#0f6b45] text-white flex items-center justify-center hover:bg-[#0d8a5f] transition-all duration-300 hover-scale"
              aria-label="Next testimonial"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "bg-white w-8"
                  : "bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 text-center animate-slide-up">
          <div>
            <div className="text-3xl md:text-4xl font-bold mb-1">10,000+</div>
            <div className="text-sm md:text-base text-green-100">
              Happy Patients
            </div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold mb-1">4.9/5</div>
            <div className="text-sm md:text-base text-green-100">
              Average Rating
            </div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold mb-1">98%</div>
            <div className="text-sm md:text-base text-green-100">
              Satisfaction Rate
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
