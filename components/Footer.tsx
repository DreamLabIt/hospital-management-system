import { FaYoutube, FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const footerLinks = {
  column1: ["Home", "About Us", "Features", "Doctors", "Asthar Thikana"],
  column2: ["News & Events", "Contact Us", "Blog", "Gallery"],
  column3: ["Endrocrinology", "DreamLab Aesthetic Surgery", "DreamLab Blood Bank", "Kidney Urology Centre"],
};

const socialIcons = [FaYoutube, FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp];

export default function Footer() {
  return (
    <footer className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 bg-gray-50">
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 text-sm">
        {/* Company Info */}
        <div className="sm:col-span-2 lg:col-span-1 animate-slide-up">
          <img src="/logo.webp" alt="DreamLab Hospital" width={150} className="rounded-none mb-4 hover-scale" />
          <p className="my-2 text-gray-600 leading-relaxed">
            DreamLab Hospital is recognized for its comprehensive range of medical specialties, catering to various
            healthcare needs.
          </p>
          <p className="my-2 text-gray-600 leading-relaxed">
            1/8, Block-E, Lalmatia, Satmosjid Road, Mohammadpur, Dhaka-1207
          </p>
          <a
            className="text-[#0f6b45] hover:underline inline-block mt-2 hover-scale"
            href="https://www.google.com/maps/search/DreamLab+Hospital+Lalmatia+Dhaka"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Google map
          </a>
          <div className="flex gap-3 mt-4 text-[#0d8a5f] text-lg">
            {socialIcons.map((Icon, i) => (
              <a href="#" key={i} className="hover:text-[#0f6b45] transition-all duration-300 hover-scale" aria-label={`Social ${i}`}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Links Columns */}
        {Object.values(footerLinks).map((links, idx) => (
          <ul key={idx} className={`animate-slide-up delay-${(idx + 1) * 100}`}>
            {links.map((link) => (
              <li key={link} className="mb-2">
                <a href="#" className="text-gray-600 hover:text-[#0d8a5f] transition-all duration-200 text-sm hover-scale inline-block">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        ))}

        {/* Contact Info */}
        <div className="text-sm animate-slide-up delay-400">
          <b className="block mb-2 text-gray-800">Telephone:</b>
          <p className="mb-3 text-gray-600">
            48112810
            <br />
            222248615-17
          </p>
          <b className="block mb-2 text-gray-800">Mobile (Hotline):</b>
          <p className="mb-3 text-gray-600">
            01558 220134
            <br />
            01815 484600
          </p>
          <b className="block mb-2 text-gray-800">Email</b>
          <p className="text-gray-600">
            cityhosp.bd@gmail.com
            <br />
            info@cityhospitalbd.com
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 mt-8 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs md:text-sm text-gray-600 animate-fade-in">
        <span>© 2026 DreamLab Hospital. All rights reserved.</span>
        <span>Privacy Policy | Cookie Policy</span>
      </div>
    </footer>
  );
}
