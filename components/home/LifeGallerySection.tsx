import Image from "next/image";
import Slider from "../Slider";

const galleryImages = [0, 1, 2, 3, 4, 5, 6, 7];

export default function LifeGallerySection() {
  return (
    <Slider
      className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20 bg-[#0f6b45] text-white"
      tag="Moments of Care"
      title="Life at City Hospital"
      text="Explore moments from our hospital, showcasing our facilities, medical services, and commitment to patient care."
    >
      {galleryImages.map((i) => (
        <Image
          key={i}
          src={`/life${i}.webp`}
          alt="Life at City Hospital"
          width={400}
          height={500}
          className="w-56 md:w-64 h-80 md:h-96 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform"
        />
      ))}
    </Slider>
  );
}
