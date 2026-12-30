import { FiPhone, FiActivity } from "react-icons/fi";

export default function CTASection() {
  return (
    <section className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20">
      <div className="grid md:grid-cols-[3fr,2fr] bg-[#0f6b45] text-white rounded-2xl overflow-hidden shadow-xl animate-scale-in hover-glow">
        <div className="p-8 md:p-10 lg:p-12 animate-slide-right">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
            Need Medical Help? We&apos;re Here 24/7.
          </h2>
          <p className="text-green-100 mb-6 leading-relaxed text-sm md:text-base">
            Whether it&apos;s an emergency or a routine consultation, our experienced medical team is ready to provide
            timely, compassionate care whenever you need it.
          </p>
          <div className="flex gap-3 flex-wrap">
            <a
              className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 md:py-3 border border-white text-white rounded-lg font-semibold text-sm hover:bg-white hover:text-[#0f6b45] transition-all duration-300 hover-scale"
              href="tel:01558220134"
            >
              <FiPhone /> Book Appointment
            </a>
            <a
              className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 md:py-3 bg-amber-600 border-amber-600 rounded-lg text-white font-semibold text-sm hover:bg-amber-700 transition-all duration-300 hover-scale animate-pulse-soft"
              href="tel:01558220134"
            >
              <FiActivity /> Emergency Call
            </a>
          </div>
        </div>
        <img
          src="/cta.webp"
          alt="DreamLab Hospital doctors"
          className="hidden md:block w-full h-full object-cover rounded-none animate-slide-left"
        />
      </div>
    </section>
  );
}
