"use client";

import { useState } from "react";
import { FiX } from "react-icons/fi";
import { galleryImages } from "@/app/data";

const Tag = ({ children }: { children: string }) => (
  <span className="inline-block border border-[#0d8a5f] text-[#0f6b45] bg-white rounded-full px-3 py-0.5 text-xs font-medium">
    {children}
  </span>
);

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages)[0] | null
  >(null);

  return (
    <>
      <section className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20 bg-gray-50">
        <div className="text-center mb-10">
          <div className="inline-block animate-fade-in">
            <Tag>Visual Tour</Tag>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold my-2.5 animate-slide-up">
            Our Hospital Gallery
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base animate-slide-up delay-100 max-w-2xl mx-auto">
            Explore our state-of-the-art facilities, dedicated medical team, and
            patient-centered care environment.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {galleryImages.map((image, idx) => (
            <div
              key={idx}
              className={`relative group cursor-pointer overflow-hidden rounded-xl hover-lift animate-scale-in delay-${idx * 50}`}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-48 md:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm font-semibold">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-300 flex items-center justify-center bg-black/90 p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors p-2 hover-scale"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <FiX size={32} />
          </button>
          <div
            className="max-w-5xl w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            <div className="text-center mt-4 text-white">
              <p className="text-lg font-semibold">{selectedImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
