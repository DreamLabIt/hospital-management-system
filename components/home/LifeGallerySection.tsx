import Slider from "../Slider";

const galleryImages = [0, 1, 2, 3];

export default function LifeGallerySection() {
  return (
    <Slider
      className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20 bg-[#0f6b45] text-white"
      tag="Moments of Care"
      title="Life at DreamLab Hospital"
      text="Explore moments from our hospital, showcasing our facilities, medical services, and commitment to patient care."
    >
      {galleryImages.map((i) => (
        <img
          key={i}
          src={`/life${i}.webp`}
          alt="Life at DreamLab Hospital"
          className="w-56 md:w-64 h-80 md:h-96 object-cover rounded-lg shadow-lg hover-lift animate-scale-in"
        />
      ))}
    </Slider>
  );
}
