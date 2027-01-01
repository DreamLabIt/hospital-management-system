import type {
  MenuItem,
  Department,
  NewsItem,
  TrustFactor,
  Stat,
  AboutItem,
  GalleryImage,
  Testimonial,
} from "@/types";

export const menuItems: MenuItem[] = [
  {
    label: "About Us",
    href: "/about",
    subItems: [
      { label: "About DreamLab Hospital", href: "/about/dreamlab-hospital" },
      { label: "Mission & Vision", href: "/about/mission-vision" },
      { label: "Our History", href: "/about/history" },
      { label: "Accreditations", href: "/about/accreditations" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    subItems: [
      { label: "Emergency", href: "/services/emergency" },
      { label: "Diagnostics", href: "/services/diagnostics" },
      { label: "Pharmacy", href: "/services/pharmacy" },
      { label: "Ambulance", href: "/services/ambulance" },
      { label: "Home Care", href: "/services/home-care" },
    ],
  },
  {
    label: "Departments",
    href: "/departments",
    subItems: [
      { label: "Medicine", href: "/departments/medicine" },
      { label: "Surgery", href: "/departments/surgery" },
      { label: "Gynae & Obstetrics", href: "/departments/gynae-obstetrics" },
      { label: "Pediatrics", href: "/departments/pediatrics" },
      { label: "Orthopedics", href: "/departments/orthopedics" },
      { label: "Cardiology", href: "/departments/cardiology" },
    ],
  },
  {
    label: "Patients",
    href: "/patients",
    subItems: [
      { label: "Book Appointment", href: "/patients/book-appointment" },
      { label: "Patient Portal", href: "/patients/patient-portal" },
      { label: "Medical Records", href: "/patients/medical-records" },
      { label: "Billing", href: "/patients/billing" },
    ],
  },
  { label: "Asthar Thikana", href: "/asthar-thikana", subItems: [] },
  { label: "Blogs", href: "/blogs", subItems: [] },
  { label: "Contact Us", href: "/contact", subItems: [] },
];

export const trustFactors: TrustFactor[] = [
  {
    title: "Excellent Services",
    description:
      "Clinical excellence must be the priority for any health care service provider. DreamLab Hospital ensures the best healthcare service comprise of professional (clinical) service excellence with outstanding personal service.",
  },
  {
    title: "Qualified Doctors",
    description:
      "DreamLab Hospital aims to provide the highest possible level of care by the qualified consultants from India, Singapore, USA, UK & quality hospitals in the Middle East.",
  },
  {
    title: "ICU & NICU",
    description:
      "Nowadays, there are a lot of critical patients. People are worried and anxious about the care of critical patients. We are happy to have one of the best ICU departments.",
  },
  {
    title: "24/7 Emergency",
    description:
      "Our emergency department is open round the clock with fully equipped trauma center and experienced emergency physicians ready to handle any medical emergency.",
  },
  {
    title: "Modern Equipment",
    description:
      "State-of-the-art medical technology and equipment including advanced diagnostic tools, surgical instruments, and monitoring systems for accurate diagnosis and effective treatment.",
  },
  {
    title: "Patient Care",
    description:
      "We prioritize patient comfort and satisfaction with personalized care plans, dedicated nursing staff, and comprehensive support services throughout your healthcare journey.",
  },
];

export const departments: Department[] = [
  {
    title: "Emergency and Primary Care Unit",
    description:
      "DreamLab Hospital has a well establish and fully equipped emergency department. This department is providing 24 hours emergency care to the patients. All type of emergencies are dealt with care.",
  },
  {
    title: "Burn, Plastic and Cosmetic Surgery",
    description:
      "The Plastic Surgery Department at DreamLab Hospital is a leader in reconstructive surgery in Bangladesh, meeting the diverse needs of patients with dedication and expertise.",
  },
  {
    title: "Medicine and Diabetes Unit",
    description:
      "Diseases are growing day by day. People are worried about the emergency medical care. DreamLab Hospital glad to inform you to provide unparallel, quality medical service to the people of Bangladesh.",
  },
  {
    title: "Gynae and Obstetrics Unit",
    description:
      "DreamLab Hospital is a multi-disciplinary well equipped hospital. We have a modernized well equipped gynaecology and obstetrics unit. We provide full time consultant of gynae and obstetrics.",
  },
  {
    title: "Newborn and Pediatric Care Unit",
    description:
      "DreamLab Hospital has a well established & highly equipped pediatric & Neonatal Intensive Care unit. This unit is providing best service to the pediatric patients round the clock.",
  },
  {
    title: "General and Laparoscopic Surgery",
    description:
      "DreamLab Hospital has well established and highly equipped general and laparoscopic surgery unit. This unit is providing a quality service to patients. Surgeries are done here as follows.",
  },
  {
    title: "Cardiology and Heart Care",
    description:
      "Advanced cardiac care unit with experienced cardiologists, state-of-the-art cardiac catheterization lab, and comprehensive heart disease management from diagnosis to treatment and rehabilitation.",
  },
  {
    title: "Orthopedics and Traumatology",
    description:
      "Specialized orthopedic care including joint replacement, sports medicine, spine surgery, and trauma management with modern surgical techniques and comprehensive rehabilitation programs.",
  },
  {
    title: "Neurology and Neurosurgery",
    description:
      "Comprehensive neurological care with advanced imaging, expert neurologists and neurosurgeons handling stroke, brain tumors, spinal disorders, and other neurological conditions.",
  },
];

export const specialists: string[][] = [
  "Arthroscopy & Joint Replacement Center|Burn, Plastic & Cosmetic Surgery|Cardiology Unit|Cardiac Surgery Unit|Chest Medicine Unit|Chest Surgery Unit|DreamLab Diabetic Centre|Corona Isolation Unit|Dental Maxillofacial Surgery & Implant Unit|Dermatology & Skin Care".split(
    "|",
  ),
  "Emergency & Primary Care Unit|Endocrinology Unit|ENT Unit|Executive Package for Investigation|Eye Care & Ophthalmology|Gastroenterology & Hepatobiliary Systems|General & Laparoscopic Surgery|Gynae & Obstetrics Unit|Haemato-oncology unit|Health Checkup Packages".split(
    "|",
  ),
  "High Dependency Unit (HDU)|Intensive Care Unit (ICU)|Kidney & Dialysis Unit|Medicine & Diabetes unit|Mental Health & Psychiatry|Neonatal Intensive Care Unit (NICU)|Nephrology|Neuro- Surgery Unit|Newborn & Paediatric care Unit|Neurology Unit".split(
    "|",
  ),
  "Nutrition & Dieting Counseling Unit|Oncology (Cancer) unit|Orthopedic & Traumatology Center|Pain management Centre|Physical Therapy & Rehabilitation|Pulmonology Unit|Rheumatology Unit|Skin & Dermatology Unit|Speech Therapy Centre|Stroke & Neuro-Medicine unit".split(
    "|",
  ),
];

export const newsItems: NewsItem[] = [
  {
    category: "News",
    title: "Ashthar Thikana",
    description:
      "DreamLab Hospital is proud to announce the grand opening of a new department, Ashthar Thikana, dedicated to providing comprehensive healthcare services to the community...",
  },
  {
    category: "Blog",
    title: "Child Health Awareness",
    description:
      "Ensuring the proper growth and development of a child is a top priority for every parent. Proper nutrition, vaccination, and regular health checkups are essential...",
  },
  {
    category: "News",
    title: "Free Medical Camp",
    description:
      "DreamLab Hospital will hold a Free Medical Camp on October 20, 2024, from 9:00 AM to 4:00 PM. The event is open to all community members with free consultations...",
  },
  {
    category: "Blog",
    title: "Plastic Surgery Advances",
    description:
      "Burn injuries can have a lasting physical and emotional impact. Modern plastic surgery techniques offer hope and healing for burn victims with advanced reconstruction...",
  },
  {
    category: "News",
    title: "New Cardiac Center Opens",
    description:
      "DreamLab Hospital inaugurates state-of-the-art Cardiac Care Center with latest technology, experienced cardiologists, and 24/7 emergency cardiac services...",
  },
  {
    category: "Blog",
    title: "Diabetes Management Tips",
    description:
      "Living with diabetes requires proper management and lifestyle changes. Learn about blood sugar monitoring, diet control, exercise, and medication management...",
  },
  {
    category: "Event",
    title: "Health Awareness Seminar",
    description:
      "Join our monthly health awareness seminar covering topics like heart health, diabetes prevention, women's health, and mental wellness. Free registration...",
  },
  {
    category: "Blog",
    title: "Importance of Regular Checkups",
    description:
      "Regular health checkups can detect diseases early and prevent serious complications. Learn why annual health screenings are crucial for maintaining good health...",
  },
];

export const stats: Stat[] = [
  { value: "25+", label: "Years Experience" },
  { value: "500+", label: "Expert Doctors" },
  { value: "50,000+", label: "Happy Patients" },
  { value: "100+", label: "Awards Won" },
];

export const aboutItems: AboutItem[] = [
  {
    title: "About Us",
    content:
      "DreamLab Hospital is a 500-bed multispecialty tertiary care hospital located in the heart of the city. Established in 1999, we have been providing world-class healthcare services for over 25 years. Our mission is to deliver compassionate, high-quality, affordable healthcare in a patient-centered environment.",
  },
  {
    title: "Our Mission",
    content:
      "To provide comprehensive healthcare services that meet international standards while remaining accessible and affordable to all segments of society. We strive to combine clinical excellence with compassionate care, ensuring every patient receives personalized attention and the best possible treatment outcomes.",
  },
  {
    title: "Our Vision",
    content:
      "To become the leading healthcare institution in the region, recognized for excellence in patient care, medical education, research, and community service. We envision a future where advanced medical technology and human compassion work together to create a healthier society.",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    alt: "Modern Hospital Building Exterior - DreamLab Hospital",
    caption: "DreamLab Hospital - Modern Healthcare Facility",
  },
  {
    src: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&h=600&fit=crop",
    alt: "State-of-the-art Operating Theater",
    caption: "Advanced Surgical Facilities",
  },
  {
    src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop",
    alt: "Comfortable Patient Room with Modern Amenities",
    caption: "Comfortable Patient Rooms",
  },
  {
    src: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=800&h=600&fit=crop",
    alt: "Medical Team Discussion in Conference Room",
    caption: "Expert Medical Team",
  },
  {
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop",
    alt: "Advanced MRI and Diagnostic Equipment",
    caption: "Modern Diagnostic Technology",
  },
  {
    src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=600&fit=crop",
    alt: "Intensive Care Unit with Advanced Monitoring",
    caption: "24/7 ICU & Critical Care",
  },
  {
    src: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&h=600&fit=crop",
    alt: "Outpatient Department Reception Area",
    caption: "Modern OPD Facilities",
  },
  {
    src: "https://images.unsplash.com/photo-1519494140681-8b17d830a3ec?w=800&h=600&fit=crop",
    alt: "Hospital Emergency Department Entrance",
    caption: "24/7 Emergency Services",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Mrs. Fatima Rahman",
    age: 45,
    treatment: "Cardiac Surgery",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text: "I had my heart surgery at DreamLab Hospital and the care I received was exceptional. The cardiac team was professional, compassionate, and always available to answer my questions. The facility is world-class and the post-operative care was outstanding. I'm forever grateful to Dr. Ahmed and his team.",
  },
  {
    name: "Mr. Kamal Hossain",
    age: 58,
    treatment: "Orthopedic Surgery - Knee Replacement",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    text: "After suffering from severe knee pain for years, I finally got my knee replacement done at DreamLab Hospital. The orthopedic department is excellent. Dr. Rahman explained everything clearly and the surgery was successful. I can walk without pain now. Highly recommend this hospital!",
  },
  {
    name: "Mrs. Nasrin Akhter",
    age: 32,
    treatment: "Maternity Care & Delivery",
    image: "https://i.pravatar.cc/150?img=9",
    rating: 5,
    text: "I gave birth to my daughter at DreamLab Hospital and it was a wonderful experience. The gynecology team, especially Dr. Sultana, was incredibly supportive throughout my pregnancy and delivery. The maternity ward is clean, comfortable, and equipped with modern facilities. Thank you DreamLab!",
  },
  {
    name: "Mr. Abdul Jabbar",
    age: 65,
    treatment: "Diabetes Management",
    image: "https://i.pravatar.cc/150?img=14",
    rating: 5,
    text: "I've been managing my diabetes at DreamLab Hospital's Diabetes Center for 3 years now. The endocrinology team is knowledgeable and caring. They helped me understand my condition better and develop a comprehensive treatment plan. My blood sugar levels are now under control thanks to their guidance.",
  },
  {
    name: "Mrs. Shahnaz Begum",
    age: 50,
    treatment: "Cancer Treatment - Oncology",
    image: "https://i.pravatar.cc/150?img=10",
    rating: 5,
    text: "Being diagnosed with cancer was terrifying, but the oncology team at DreamLab Hospital gave me hope and strength. Dr. Khan and the nursing staff were compassionate throughout my chemotherapy. The cancer center has excellent facilities and I'm now in remission. Forever grateful to DreamLab Hospital.",
  },
];
