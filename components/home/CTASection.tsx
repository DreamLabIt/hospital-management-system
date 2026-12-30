import { FiPhone, FiActivity } from "react-icons/fi";

export default function CTASection() {
  return (
    <section className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20">
      <div className="bg-[#0f6b45] text-white rounded-2xl shadow-xl animate-scale-in hover-glow p-8 md:p-12 lg:p-16 text-center">
        <div className="max-w-3xl mx-auto animate-slide-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            Need Medical Help? <br></br> We&apos;re Here 24/7.
          </h2>
          <p className="text-green-100 mb-8 leading-relaxed text-sm md:text-base lg:text-lg">
            Whether it&apos;s an emergency or a routine consultation, our
            experienced medical team is ready to provide timely, compassionate
            care whenever you need it.
          </p>
          <div className="flex gap-3 md:gap-4 flex-wrap justify-center">
            <a
              className="inline-flex items-center gap-2 px-5 md:px-6 py-3 md:py-3.5 border-2 border-white text-white rounded-lg font-semibold text-sm md:text-base hover:bg-white hover:text-[#0f6b45] transition-all duration-300 hover-scale"
              href="tel:01558220134"
            >
              <FiPhone /> Book Appointment
            </a>
            <a
              className="inline-flex items-center gap-2 px-5 md:px-6 py-3 md:py-3.5 bg-amber-600 border-2 border-amber-600 rounded-lg text-white font-semibold text-sm md:text-base hover:bg-amber-700 hover:border-amber-700 transition-all duration-300 hover-scale animate-pulse-soft"
              href="tel:01558220134"
            >
              <FiActivity /> Emergency Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
