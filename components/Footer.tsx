import Link from "next/link";
import {
  FaYoutube,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

const footerLinks = {
  column1: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Departments", href: "/departments" },
    { label: "Asthar Thikana", href: "/asthar-thikana" },
  ],
  column2: [
    { label: "News & Events", href: "/blogs" },
    { label: "Contact Us", href: "/contact" },
    { label: "Blog", href: "/blogs" },
    { label: "Patient Portal", href: "/patients/patient-portal" },
  ],
  column3: [
    { label: "Endocrinology", href: "/departments/medicine" },
    { label: "Cardiology", href: "/departments/cardiology" },
    { label: "Orthopedics", href: "/departments/orthopedics" },
    { label: "Pediatrics", href: "/departments/pediatrics" },
  ],
};

const socialIcons = [
  { Icon: FaYoutube, label: "YouTube", href: "https://www.youtube.com/" },
  { Icon: FaFacebook, label: "Facebook", href: "https://www.facebook.com/" },
  { Icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/" },
  { Icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/" },
  { Icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/8801558220134" },
];

export default function Footer() {
  return (
    <footer className="px-5 md:px-20 lg:px-32 xl:px-40 py-14 bg-gray-50">
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 text-sm">
        {/* Company Info */}
        <div className="sm:col-span-2 lg:col-span-1 animate-slide-up">
          <Link href="/" className="inline-block">
            <img
              src="/logo.webp"
              alt="DreamLab Hospital"
              width={150}
              className="rounded-none mb-4 hover-scale"
            />
          </Link>
          <p className="my-2 text-gray-600 leading-relaxed">
            DreamLab Hospital is recognized for its comprehensive range of
            medical specialties, catering to various healthcare needs.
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
            {socialIcons.map(({ Icon, label, href }) => (
              <a
                href={href}
                key={label}
                className="hover:text-[#0f6b45] transition-all duration-300 hover-scale"
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Links Columns */}
        {Object.values(footerLinks).map((links, idx) => (
          <ul key={idx} className={`animate-slide-up delay-${(idx + 1) * 100}`}>
            {links.map((link) => (
              <li key={`${link.href}-${link.label}`} className="mb-2">
                <Link
                  href={link.href}
                  className="text-gray-600 hover:text-[#0d8a5f] transition-all duration-200 text-sm hover-scale inline-block"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        ))}

        {/* Contact Info */}
        <div className="text-sm animate-slide-up delay-400">
          <b className="block mb-2 text-gray-800">Telephone:</b>
          <p className="mb-3 text-gray-600">
            <a
              href="tel:48112810"
              className="hover:text-[#0d8a5f] transition-colors"
            >
              48112810
            </a>
            <br />
            <a
              href="tel:222248615"
              className="hover:text-[#0d8a5f] transition-colors"
            >
              222248615-17
            </a>
          </p>
          <b className="block mb-2 text-gray-800">Mobile (Hotline):</b>
          <p className="mb-3 text-gray-600">
            <a
              href="tel:01558220134"
              className="hover:text-[#0d8a5f] transition-colors"
            >
              01558 220134
            </a>
            <br />
            <a
              href="tel:01815484600"
              className="hover:text-[#0d8a5f] transition-colors"
            >
              01815 484600
            </a>
          </p>
          <b className="block mb-2 text-gray-800">Email</b>
          <p className="text-gray-600">
            <a
              href="mailto:cityhosp.bd@gmail.com"
              className="hover:text-[#0d8a5f] transition-colors"
            >
              cityhosp.bd@gmail.com
            </a>
            <br />
            <a
              href="mailto:info@cityhospitalbd.com"
              className="hover:text-[#0d8a5f] transition-colors"
            >
              info@cityhospitalbd.com
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 mt-8 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs md:text-sm text-gray-600 animate-fade-in">
        <span>© 2026 DreamLab Hospital. All rights reserved.</span>
        <div className="flex gap-4">
          <Link
            href="/privacy"
            className="hover:text-[#0d8a5f] transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/cookie-policy"
            className="hover:text-[#0d8a5f] transition-colors"
          >
            Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
